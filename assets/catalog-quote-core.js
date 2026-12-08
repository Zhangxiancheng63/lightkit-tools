(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(require('zlib'));
  } else {
    root.CatalogQuoteCore = factory(null);
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function (nodeZlib) {
  'use strict';

  const FREE_MAX_PRODUCTS = 10;

  const ALIASES = {
    sku: ['sku', 'product code', 'item code', 'code', 'model', 'item #', 'sku #'],
    name: ['name', 'product name', 'title', 'item', 'item name', 'description short'],
    unit: ['unit', 'uom', 'pack', 'unit of measure'],
    price: ['price', 'unit price', 'wholesale price', 'sale price', 'rate', 'unit price ($)', 'price ($)'],
    description: ['description', 'specs', 'notes', 'highlights', 'selling points', 'details'],
    cost: ['cost', 'unit cost', 'internal cost', 'base cost', 'cogs', 'cost ($)']
  };

  const REQUIRED_FIELDS = ['sku', 'name', 'unit', 'price'];

  function key(s) {
    return String(s == null ? '' : s).trim().toLocaleLowerCase();
  }

  function clean(s) {
    return String(s == null ? '' : s).trim();
  }

  function stripCurrency(s) {
    let val = clean(s);
    if (val.startsWith('$')) val = val.slice(1).trim();
    if (/^(?:0|[1-9]\d{0,2}(?:,\d{3})+)(?:\.\d{1,2})?$/.test(val)) {
      val = val.replace(/,/g, '');
    }
    return val;
  }

  function round2(n) {
    return Math.round((Number(n) + Number.EPSILON) * 100) / 100;
  }

  function formatMoney(n) {
    return round2(n).toFixed(2);
  }

  function toUint8Array(input) {
    if (input instanceof Uint8Array) return input;
    if (input instanceof ArrayBuffer) return new Uint8Array(input);
    if (ArrayBuffer.isView(input)) return new Uint8Array(input.buffer, input.byteOffset, input.byteLength);
    throw new Error('Unsupported binary input type');
  }

  function decodeSpreadsheetText(input) {
    const bytes = toUint8Array(input);
    if (bytes.length >= 3 && bytes[0] === 0xEF && bytes[1] === 0xBB && bytes[2] === 0xBF) {
      return new TextDecoder('utf-8').decode(bytes.subarray(3));
    }
    try {
      return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
    } catch (_) {
      try {
        return new TextDecoder('windows-1252').decode(bytes);
      } catch (err) {
        throw new Error('Unable to decode CSV encoding. Please export as UTF-8 CSV: ' + err.message);
      }
    }
  }

  function parseCSV(text) {
    const rows = [];
    let row = [];
    let field = '';
    let quoted = false;
    let afterQuote = false;
    const src = String(text || '').replace(/^\uFEFF/, '');
    for (let i = 0; i < src.length; i++) {
      const c = src[i];
      if (quoted) {
        if (c === '"') {
          if (src[i + 1] === '"') {
            field += '"';
            i++;
          } else {
            quoted = false;
            afterQuote = true;
          }
        } else {
          field += c;
        }
        continue;
      }
      if (afterQuote && c !== ',' && c !== '\r' && c !== '\n') {
        throw new Error('Unexpected character after closing quote');
      }
      if (c === '"') {
        if (field) throw new Error('Invalid quote placement inside field');
        quoted = true;
      } else if (c === ',') {
        row.push(field);
        field = '';
        afterQuote = false;
      } else if (c === '\r' || c === '\n') {
        if (c === '\r' && src[i + 1] === '\n') i++;
        row.push(field);
        rows.push(row);
        row = [];
        field = '';
        afterQuote = false;
      } else {
        field += c;
      }
    }
    if (quoted) throw new Error('Unclosed quote in CSV');
    if (field || row.length || afterQuote) {
      row.push(field);
      rows.push(row);
    }
    return rows;
  }

  function mapHeaderColumns(headerRow) {
    const headers = headerRow.map(key);
    const columns = {};
    for (const [field, names] of Object.entries(ALIASES)) {
      const found = [];
      headers.forEach((h, i) => {
        if (h && names.some(n => key(n) === h)) found.push(i);
      });
      if (found.length > 1) {
        throw new Error('Duplicate or ambiguous header column for: ' + field);
      }
      columns[field] = found[0];
    }
    return { headers, columns };
  }

  function findHeaderRowIndex(rows) {
    const limit = Math.min(rows.length, 15);
    for (let i = 0; i < limit; i++) {
      try {
        const { columns } = mapHeaderColumns(rows[i]);
        if (REQUIRED_FIELDS.every(f => columns[f] !== undefined)) {
          return i;
        }
      } catch (_) {
        // Ignore non-header rows during header scan
      }
    }
    return 0;
  }

  function applyCatalogLimit(items, maxProducts) {
    const list = Array.isArray(items) ? items : [];
    const limit = typeof maxProducts === 'number' ? maxProducts : FREE_MAX_PRODUCTS;
    if (!limit || limit <= 0 || list.length <= limit) {
      return {
        items: list.slice(),
        truncated: false,
        totalCount: list.length,
        limit
      };
    }
    return {
      items: list.slice(0, limit),
      truncated: true,
      totalCount: list.length,
      limit
    };
  }

  function readCatalogRows(rowsInput, options) {
    const opts = options || {};
    const rows = rowsInput.map(r => (Array.isArray(r) ? r.slice() : []));
    if (!rows.length) throw new Error('File is empty');

    const headerIdx = opts.allowOffsetHeader ? findHeaderRowIndex(rows) : 0;
    const headerRow = rows[headerIdx];
    const dataRows = rows.slice(headerIdx + 1);
    const { headers, columns } = mapHeaderColumns(headerRow);

    for (const field of REQUIRED_FIELDS) {
      if (columns[field] === undefined) {
        throw new Error('Missing required column: ' + field.toUpperCase());
      }
    }

    const valid = [];
    const errors = [];
    const seen = new Set();

    dataRows.forEach((r, index) => {
      if (r.every(v => !clean(v))) return;
      const line = headerIdx + index + 2;
      if (!opts.allowShortRows && r.length !== headers.length) {
        errors.push('Row ' + line + ': column count mismatch');
        return;
      }
      const p = {};
      for (const f of Object.keys(ALIASES)) {
        p[f] = columns[f] === undefined ? '' : clean(r[columns[f]]);
      }
      p.price = stripCurrency(p.price);
      p.cost = stripCurrency(p.cost);
      if (!p.sku || !p.name || !p.unit || !p.price) {
        errors.push('Row ' + line + ': missing SKU, Name, Unit, or Price');
        return;
      }
      if (!/^\d+(?:\.\d{1,2})?$/.test(p.price)) {
        errors.push('Row ' + line + ': Price must be a non-negative number (max 2 decimals)');
        return;
      }
      if (p.cost && !/^\d+(?:\.\d{1,2})?$/.test(p.cost)) {
        errors.push('Row ' + line + ': Cost must be a non-negative number (max 2 decimals)');
        return;
      }
      if (p.sku.length > 60 || p.name.length > 80 || p.unit.length > 16 || p.description.length > 160) {
        errors.push('Row ' + line + ': field exceeds maximum length');
        return;
      }
      const k = key(p.sku);
      if (seen.has(k)) {
        errors.push('Row ' + line + ': duplicate SKU ' + p.sku);
        return;
      }
      seen.add(k);
      valid.push(p);
    });

    return { valid, errors };
  }

  function readCatalogCSV(text) {
    return readCatalogRows(parseCSV(text), { allowOffsetHeader: false, allowShortRows: false });
  }

  // --- Lightweight pure-JS ZIP reader (Stored + Deflate) ---

  function readUInt16LE(bytes, offset) {
    return bytes[offset] | (bytes[offset + 1] << 8);
  }

  function readUInt32LE(bytes, offset) {
    return (bytes[offset] | (bytes[offset + 1] << 8) | (bytes[offset + 2] << 16) | (bytes[offset + 3] << 24)) >>> 0;
  }

  async function inflateRaw(compressed) {
    if (nodeZlib && typeof nodeZlib.inflateRawSync === 'function') {
      return new Uint8Array(nodeZlib.inflateRawSync(compressed));
    }
    if (typeof DecompressionStream === 'function') {
      const ds = new DecompressionStream('deflate-raw');
      const stream = new Blob([compressed]).stream().pipeThrough(ds);
      const buf = await new Response(stream).arrayBuffer();
      return new Uint8Array(buf);
    }
    throw new Error('Deflate decompression is not supported in this runtime');
  }

  async function unzipEntries(input) {
    const bytes = toUint8Array(input);
    let eocdOffset = -1;
    const minOffset = Math.max(0, bytes.length - 65557);
    for (let i = bytes.length - 22; i >= minOffset; i--) {
      if (readUInt32LE(bytes, i) === 0x06054b50) {
        eocdOffset = i;
        break;
      }
    }
    if (eocdOffset < 0) throw new Error('Invalid ZIP / XLSX file');

    const totalEntries = readUInt16LE(bytes, eocdOffset + 10);
    const cdOffset = readUInt32LE(bytes, eocdOffset + 16);
    const utf8 = new TextDecoder('utf-8');
    const entries = new Map();

    let ptr = cdOffset;
    for (let idx = 0; idx < totalEntries; idx++) {
      if (readUInt32LE(bytes, ptr) !== 0x02014b50) {
        throw new Error('Corrupted ZIP central directory');
      }
      const method = readUInt16LE(bytes, ptr + 10);
      const compressedSize = readUInt32LE(bytes, ptr + 20);
      const nameLen = readUInt16LE(bytes, ptr + 28);
      const extraLen = readUInt16LE(bytes, ptr + 30);
      const commentLen = readUInt16LE(bytes, ptr + 32);
      const localOffset = readUInt32LE(bytes, ptr + 42);
      const name = utf8.decode(bytes.subarray(ptr + 46, ptr + 46 + nameLen));
      ptr += 46 + nameLen + extraLen + commentLen;

      if (readUInt32LE(bytes, localOffset) !== 0x04034b50) {
        throw new Error('Corrupted ZIP local header: ' + name);
      }
      const localNameLen = readUInt16LE(bytes, localOffset + 26);
      const localExtraLen = readUInt16LE(bytes, localOffset + 28);
      const dataStart = localOffset + 30 + localNameLen + localExtraLen;
      const payload = bytes.subarray(dataStart, dataStart + compressedSize);

      let content;
      if (method === 0) {
        content = payload.slice();
      } else if (method === 8) {
        content = await inflateRaw(payload);
      } else {
        throw new Error('Unsupported ZIP compression method (' + method + '): ' + name);
      }
      entries.set(name.replace(/^\/+/, ''), content);
    }
    return entries;
  }

  // --- Pure-JS minimal XML parser for OOXML ---

  function decodeXmlEntities(str) {
    return String(str || '').replace(/&(#x[0-9a-fA-F]+|#\d+|lt|gt|amp|quot|apos);/g, (_, entity) => {
      if (entity === 'lt') return '<';
      if (entity === 'gt') return '>';
      if (entity === 'amp') return '&';
      if (entity === 'quot') return '"';
      if (entity === 'apos') return "'";
      if (entity.startsWith('#x') || entity.startsWith('#X')) {
        return String.fromCodePoint(parseInt(entity.slice(2), 16));
      }
      if (entity.startsWith('#')) {
        return String.fromCodePoint(parseInt(entity.slice(1), 10));
      }
      return _;
    });
  }

  function parseXmlAttrs(attrText) {
    const attrs = {};
    const re = /([A-Za-z_][\w:.-]*)\s*=\s*(?:"([^"]*)"|'([^']*)')/g;
    let m;
    while ((m = re.exec(attrText)) !== null) {
      attrs[m[1]] = decodeXmlEntities(m[2] !== undefined ? m[2] : m[3]);
    }
    return attrs;
  }

  function stripNs(tag) {
    const idx = tag.indexOf(':');
    return idx >= 0 ? tag.slice(idx + 1) : tag;
  }

  function parseSharedStringsXml(xmlText) {
    const strings = [];
    const siRe = /<(?:\w+:)?si\b[^>]*>([\s\S]*?)<\/(?:\w+:)?si>/g;
    const tRe = /<(?:\w+:)?t\b[^>]*>([\s\S]*?)<\/(?:\w+:)?t>/g;
    let siMatch;
    while ((siMatch = siRe.exec(xmlText)) !== null) {
      let acc = '';
      let tMatch;
      tRe.lastIndex = 0;
      while ((tMatch = tRe.exec(siMatch[1])) !== null) {
        acc += decodeXmlEntities(tMatch[1]);
      }
      strings.push(acc);
    }
    return strings;
  }

  function colLettersToIndex(ref) {
    const m = /^([A-Za-z]+)\d+$/.exec(ref || '');
    if (!m) return -1;
    const letters = m[1].toUpperCase();
    let idx = 0;
    for (let i = 0; i < letters.length; i++) {
      idx = idx * 26 + (letters.charCodeAt(i) - 64);
    }
    return idx - 1;
  }

  function parseWorksheetXml(xmlText, sharedStrings) {
    const rows = [];
    const rowRe = /<(?:\w+:)?row\b([^>]*)>([\s\S]*?)<\/(?:\w+:)?row>/g;
    const cellRe = /<(?:\w+:)?c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/(?:\w+:)?c>)/g;
    let rMatch;
    while ((rMatch = rowRe.exec(xmlText)) !== null) {
      const rAttrs = parseXmlAttrs(rMatch[1]);
      const rowNum = parseInt(rAttrs.r || '0', 10) || (rows.length + 1);
      while (rows.length < rowNum - 1) rows.push([]);
      const rowValues = [];
      let cMatch;
      cellRe.lastIndex = 0;
      let fallbackCol = 0;
      while ((cMatch = cellRe.exec(rMatch[2])) !== null) {
        const cAttrs = parseXmlAttrs(cMatch[1]);
        const inner = cMatch[2] || '';
        const colIdx = cAttrs.r ? colLettersToIndex(cAttrs.r) : fallbackCol;
        fallbackCol = colIdx + 1;
        if (colIdx < 0) continue;
        while (rowValues.length <= colIdx) rowValues.push('');

        const cellType = cAttrs.t || 'n';
        let value = '';
        if (cellType === 'inlineStr') {
          const tRe = /<(?:\w+:)?t\b[^>]*>([\s\S]*?)<\/(?:\w+:)?t>/g;
          let tm;
          while ((tm = tRe.exec(inner)) !== null) {
            value += decodeXmlEntities(tm[1]);
          }
        } else {
          const vm = /<(?:\w+:)?v\b[^>]*>([\s\S]*?)<\/(?:\w+:)?v>/.exec(inner);
          const raw = vm ? decodeXmlEntities(vm[1]) : '';
          if (cellType === 's') {
            const sIdx = parseInt(raw, 10);
            value = Number.isFinite(sIdx) && sharedStrings[sIdx] !== undefined ? sharedStrings[sIdx] : '';
          } else if (cellType === 'b') {
            value = raw === '1' ? 'TRUE' : 'FALSE';
          } else if (cellType === 'n' && raw && /^-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(raw)) {
            const num = Number(raw);
            value = Number.isFinite(num) ? String(Number(num.toPrecision(12))) : raw;
          } else {
            value = raw;
          }
        }
        rowValues[colIdx] = value;
      }
      rows.push(rowValues);
    }
    return rows;
  }

  function resolveWorkbookSheets(entries) {
    const utf8 = new TextDecoder('utf-8');
    const wbBytes = entries.get('xl/workbook.xml');
    const relsBytes = entries.get('xl/_rels/workbook.xml.rels');
    const sheets = [];

    if (wbBytes && relsBytes) {
      const relsXml = utf8.decode(relsBytes);
      const relMap = new Map();
      const relRe = /<(?:\w+:)?Relationship\b([^>]*?)\/?\s*>/g;
      let rm;
      while ((rm = relRe.exec(relsXml)) !== null) {
        const attrs = parseXmlAttrs(rm[1]);
        if (attrs.Id && attrs.Target) {
          let target = attrs.Target.replace(/^\/+/, '');
          if (!target.startsWith('xl/')) target = 'xl/' + target.replace(/^\.\//, '');
          relMap.set(attrs.Id, target);
        }
      }
      const wbXml = utf8.decode(wbBytes);
      const sheetRe = /<(?:\w+:)?sheet\b([^>]*?)\/?\s*>/g;
      let sm;
      while ((sm = sheetRe.exec(wbXml)) !== null) {
        const attrs = parseXmlAttrs(sm[1]);
        const idEntry = Object.entries(attrs).find(([k]) => stripNs(k) === 'id');
        const rid = attrs['r:id'] || (idEntry ? idEntry[1] : undefined);
        const target = relMap.get(rid);
        if (target && entries.has(target)) {
          sheets.push({ name: attrs.name || target, path: target });
        }
      }
    }

    if (!sheets.length) {
      for (const path of entries.keys()) {
        if (/^xl\/worksheets\/sheet\d+\.xml$/i.test(path)) {
          sheets.push({ name: path, path });
        }
      }
      sheets.sort((a, b) => a.path.localeCompare(b.path));
    }
    return sheets;
  }

  async function readCatalogXlsx(input) {
    const entries = await unzipEntries(input);
    const utf8 = new TextDecoder('utf-8');
    const ssBytes = entries.get('xl/sharedStrings.xml');
    const sharedStrings = ssBytes ? parseSharedStringsXml(utf8.decode(ssBytes)) : [];
    const sheets = resolveWorkbookSheets(entries);
    if (!sheets.length) throw new Error('No worksheets found inside XLSX');

    const ordered = sheets.slice().sort((a, b) => {
      const aPref = /catalog|products|sku/i.test(a.name) ? 0 : 1;
      const bPref = /catalog|products|sku/i.test(b.name) ? 0 : 1;
      return aPref - bPref;
    });

    let lastErr = null;
    for (const sheet of ordered) {
      const rows = parseWorksheetXml(utf8.decode(entries.get(sheet.path)), sharedStrings);
      if (!rows.length) continue;
      try {
        const result = readCatalogRows(rows, { allowOffsetHeader: true, allowShortRows: true });
        if (result.valid.length || result.errors.length) {
          return { ...result, sheetName: sheet.name };
        }
      } catch (err) {
        lastErr = err;
      }
    }
    throw lastErr || new Error('No valid product catalog table found in XLSX');
  }

  async function readCatalogFromBytes(input, filename) {
    const bytes = toUint8Array(input);
    const isZipMagic = bytes.length >= 4 && bytes[0] === 0x50 && bytes[1] === 0x4B && bytes[2] === 0x03 && bytes[3] === 0x04;
    const isXlsxName = /\.xlsx$/i.test(String(filename || ''));
    if (isZipMagic || isXlsxName) {
      return readCatalogXlsx(bytes);
    }
    return readCatalogCSV(decodeSpreadsheetText(bytes));
  }

  // --- Quote engine ---

  function buildQuoteLines(catalog, rawItems, options) {
    const opts = options || {};
    const bySku = new Map();
    (catalog || []).forEach(p => {
      bySku.set(key(p.sku), p);
    });

    const lines = [];
    (rawItems || []).forEach((item, idx) => {
      const skuRaw = clean(item.sku);
      if (!skuRaw) return;
      const product = bySku.get(key(skuRaw));
      const qtyNum = Number(item.qty);
      const qty = Number.isFinite(qtyNum) && qtyNum > 0 ? round2(qtyNum) : 0;
      const customPrice = item.unitPrice !== undefined && item.unitPrice !== '' ? Number(item.unitPrice) : NaN;
      const unitPrice = Number.isFinite(customPrice) && customPrice >= 0
        ? round2(customPrice)
        : (product ? round2(product.price) : 0);
      const costNum = product && product.cost !== '' && product.cost !== undefined ? Number(product.cost) : NaN;
      const cost = Number.isFinite(costNum) && costNum >= 0 ? round2(costNum) : null;
      const subtotal = round2(qty * unitPrice);
      const costSubtotal = cost !== null ? round2(qty * cost) : null;

      lines.push({
        index: idx + 1,
        sku: product ? product.sku : skuRaw,
        name: product ? product.name : clean(item.name || 'Unmatched SKU'),
        unit: product ? product.unit : clean(item.unit || '-'),
        description: product ? clean(product.description) : '',
        qty,
        unitPrice,
        subtotal,
        cost: opts.hideCost ? null : cost,
        costSubtotal: opts.hideCost ? null : costSubtotal,
        remark: clean(item.remark),
        matched: Boolean(product),
        imageDataUrl: item.imageDataUrl || ''
      });
    });
    return lines;
  }

  function calculateQuoteSummary(lines) {
    let totalQty = 0;
    let totalAmount = 0;
    let totalCost = 0;
    let hasCost = false;
    let unmatchedCount = 0;
    for (const line of lines) {
      totalQty = round2(totalQty + (Number(line.qty) || 0));
      totalAmount = round2(totalAmount + (Number(line.subtotal) || 0));
      if (line.costSubtotal !== null && line.costSubtotal !== undefined) {
        hasCost = true;
        totalCost = round2(totalCost + Number(line.costSubtotal));
      }
      if (!line.matched) unmatchedCount++;
    }
    return {
      itemCount: lines.length,
      totalQty,
      totalAmount,
      hasCost,
      totalCost: hasCost ? totalCost : null,
      grossProfit: hasCost ? round2(totalAmount - totalCost) : null,
      unmatchedCount
    };
  }

  // --- Image parsing (PNG & JPEG) + CRC32 + Stored ZIP Writer + OOXML XLSX Exporter ---

  const CRC_TABLE = (() => {
    const table = new Uint32Array(256);
    for (let i = 0; i < 256; i++) {
      let c = i;
      for (let k = 0; k < 8; k++) {
        c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
      }
      table[i] = c >>> 0;
    }
    return table;
  })();

  function crc32(bytes) {
    let crc = 0xFFFFFFFF;
    for (let i = 0; i < bytes.length; i++) {
      crc = CRC_TABLE[(crc ^ bytes[i]) & 0xFF] ^ (crc >>> 8);
    }
    return (crc ^ 0xFFFFFFFF) >>> 0;
  }

  function base64ToUint8Array(b64) {
    if (typeof Buffer === 'function') {
      return new Uint8Array(Buffer.from(b64, 'base64'));
    }
    const bin = atob(b64);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  function readPngSize(bytes) {
    if (bytes.length < 24 || bytes[0] !== 0x89 || bytes[1] !== 0x50 || bytes[2] !== 0x4E || bytes[3] !== 0x47) {
      return null;
    }
    const width = ((bytes[16] << 24) | (bytes[17] << 16) | (bytes[18] << 8) | bytes[19]) >>> 0;
    const height = ((bytes[20] << 24) | (bytes[21] << 16) | (bytes[22] << 8) | bytes[23]) >>> 0;
    return { width, height };
  }

  function readJpegSize(bytes) {
    if (bytes.length < 4 || bytes[0] !== 0xFF || bytes[1] !== 0xD8) return null;
    let offset = 2;
    while (offset + 8 < bytes.length) {
      if (bytes[offset] !== 0xFF) {
        offset++;
        continue;
      }
      const marker = bytes[offset + 1];
      if (marker === 0xD9 || marker === 0xDA) break;
      if (marker === 0x00 || (marker >= 0xD0 && marker <= 0xD8)) {
        offset += 2;
        continue;
      }
      const segLen = (bytes[offset + 2] << 8) | bytes[offset + 3];
      if ((marker >= 0xC0 && marker <= 0xC3) || (marker >= 0xC5 && marker <= 0xC7) || (marker >= 0xC9 && marker <= 0xCB) || (marker >= 0xCD && marker <= 0xCF)) {
        if (offset + 8 < bytes.length) {
          const height = (bytes[offset + 5] << 8) | bytes[offset + 6];
          const width = (bytes[offset + 7] << 8) | bytes[offset + 8];
          return { width, height };
        }
      }
      if (segLen < 2) break;
      offset += 2 + segLen;
    }
    return null;
  }

  function parseDataUrlImage(dataUrl) {
    const m = /^data:image\/(png|jpeg|jpg);base64,(.+)$/i.exec(String(dataUrl || '').trim());
    if (!m) return null;
    const rawType = m[1].toLowerCase();
    const ext = rawType === 'png' ? 'png' : 'jpeg';
    const bytes = base64ToUint8Array(m[2]);
    const size = ext === 'png' ? readPngSize(bytes) : readJpegSize(bytes);
    return {
      ext,
      mime: ext === 'png' ? 'image/png' : 'image/jpeg',
      bytes,
      width: size && size.width > 0 ? size.width : 100,
      height: size && size.height > 0 ? size.height : 100
    };
  }

  function buildStoredZip(files) {
    const utf8 = new TextEncoder('utf-8');
    const localParts = [];
    const centralParts = [];
    let offset = 0;

    const dosTime = (12 << 11) | (0 << 5) | 0;
    const dosDate = ((2026 - 1980) << 9) | (12 << 5) | 7;

    for (const file of files) {
      const nameBytes = utf8.encode(file.name);
      const data = toUint8Array(file.data);
      const crc = crc32(data);

      const localHeader = new Uint8Array(30 + nameBytes.length);
      const lv = new DataView(localHeader.buffer);
      lv.setUint32(0, 0x04034b50, true);
      lv.setUint16(4, 20, true);
      lv.setUint16(6, 0x0800, true);
      lv.setUint16(8, 0, true);
      lv.setUint16(10, dosTime, true);
      lv.setUint16(12, dosDate, true);
      lv.setUint32(14, crc, true);
      lv.setUint32(18, data.length, true);
      lv.setUint32(22, data.length, true);
      lv.setUint16(26, nameBytes.length, true);
      lv.setUint16(28, 0, true);
      localHeader.set(nameBytes, 30);

      localParts.push(localHeader, data);

      const centralHeader = new Uint8Array(46 + nameBytes.length);
      const cv = new DataView(centralHeader.buffer);
      cv.setUint32(0, 0x02014b50, true);
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint16(8, 0x0800, true);
      cv.setUint16(10, 0, true);
      cv.setUint16(12, dosTime, true);
      cv.setUint16(14, dosDate, true);
      cv.setUint32(16, crc, true);
      cv.setUint32(20, data.length, true);
      cv.setUint32(24, data.length, true);
      cv.setUint16(28, nameBytes.length, true);
      cv.setUint16(30, 0, true);
      cv.setUint16(32, 0, true);
      cv.setUint16(34, 0, true);
      cv.setUint16(36, 0, true);
      cv.setUint32(38, 0, true);
      cv.setUint32(42, offset, true);
      centralHeader.set(nameBytes, 46);

      centralParts.push(centralHeader);
      offset += localHeader.length + data.length;
    }

    let centralSize = 0;
    for (const part of centralParts) centralSize += part.length;

    const eocd = new Uint8Array(22);
    const ev = new DataView(eocd.buffer);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(4, 0, true);
    ev.setUint16(6, 0, true);
    ev.setUint16(8, files.length, true);
    ev.setUint16(10, files.length, true);
    ev.setUint32(12, centralSize, true);
    ev.setUint32(16, offset, true);
    ev.setUint16(20, 0, true);

    const totalLen = offset + centralSize + eocd.length;
    const output = new Uint8Array(totalLen);
    let pos = 0;
    for (const p of localParts) { output.set(p, pos); pos += p.length; }
    for (const p of centralParts) { output.set(p, pos); pos += p.length; }
    output.set(eocd, pos);
    return output;
  }

  function escXml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');
  }

  function colIndexToLetters(idx) {
    let n = idx + 1;
    let s = '';
    while (n > 0) {
      const rem = (n - 1) % 26;
      s = String.fromCharCode(65 + rem) + s;
      n = Math.floor((n - 1) / 26);
    }
    return s;
  }

  function inlineStrCell(ref, text, styleIdx) {
    return `<c r="${ref}" t="inlineStr" s="${styleIdx}"><is><t>${escXml(text)}</t></is></c>`;
  }

  function numCell(ref, val, styleIdx) {
    return `<c r="${ref}" t="n" s="${styleIdx}"><v>${Number(val)}</v></c>`;
  }

  function formulaCell(ref, formula, cachedVal, styleIdx) {
    const valTag = cachedVal !== undefined && cachedVal !== null ? `<v>${Number(cachedVal)}</v>` : '';
    return `<c r="${ref}" s="${styleIdx}"><f>${escXml(formula)}</f>${valTag}</c>`;
  }

  function buildStylesXml() {
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <numFmts count="2">
    <numFmt numFmtId="164" formatCode="$#,##0.00"/>
    <numFmt numFmtId="165" formatCode="#,##0.##"/>
  </numFmts>
  <fonts count="5">
    <font><sz val="10"/><color rgb="FF141816"/><name val="Arial"/></font>
    <font><b/><sz val="18"/><color rgb="FF0F5C4D"/><name val="Arial"/></font>
    <font><b/><sz val="10"/><color rgb="FFFFFFFF"/><name val="Arial"/></font>
    <font><b/><sz val="10"/><color rgb="FF0F5C4D"/><name val="Arial"/></font>
    <font><i/><sz val="9"/><color rgb="FF525B56"/><name val="Arial"/></font>
  </fonts>
  <fills count="5">
    <fill><patternFill patternType="none"/></fill>
    <fill><patternFill patternType="gray125"/></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FF0F5C4D"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFEEEDE6"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFE5F1ED"/></patternFill></fill>
  </fills>
  <borders count="2">
    <border><left/><right/><top/><bottom/><diagonal/></border>
    <border>
      <left style="thin"><color rgb="FFD2D4CC"/></left>
      <right style="thin"><color rgb="FFD2D4CC"/></right>
      <top style="thin"><color rgb="FFD2D4CC"/></top>
      <bottom style="thin"><color rgb="FFD2D4CC"/></bottom>
      <diagonal/>
    </border>
  </borders>
  <cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>
  <cellXfs count="13">
    <xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>
    <xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment horizontal="left" vertical="center"/></xf>
    <xf numFmtId="0" fontId="3" fillId="3" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
    <xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="2" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="164" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>
    <xf numFmtId="165" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>
    <xf numFmtId="0" fontId="3" fillId="4" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>
    <xf numFmtId="165" fontId="3" fillId="4" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>
    <xf numFmtId="164" fontId="3" fillId="4" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>
    <xf numFmtId="0" fontId="4" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment horizontal="left" vertical="center"/></xf>
  </cellXfs>
  <cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>
</styleSheet>`;
  }

  function exportQuoteXlsx(quoteData) {
    const data = quoteData || {};
    const lines = Array.isArray(data.lines) ? data.lines : [];
    const hideCost = data.hideCost !== false;
    const includeCost = !hideCost && lines.some(l => l.cost !== null && l.cost !== undefined);

    const title = clean(data.title) || 'Wholesale Photo Quote';
    const customerName = clean(data.customerName) || '-';
    const quoteNo = clean(data.quoteNo) || '-';
    const quoteDate = clean(data.quoteDate) || new Date().toISOString().slice(0, 10);
    const validUntil = clean(data.validUntil) || '-';
    const merchant = clean(data.merchant) || '-';
    const notes = clean(data.notes) || '-';
    const demoNotice = clean(data.demoNotice);

    const headers = ['#', 'Photo', 'SKU', 'Product Name', 'Unit', 'Qty', 'Unit Price', 'Line Total'];
    const colWidths = [7, 16, 16, 28, 9, 11, 14, 16];
    if (includeCost) {
      headers.push('Unit Cost', 'Cost Subtotal', 'Notes');
      colWidths.push(14, 15, 22);
    } else {
      headers.push('Notes');
      colWidths.push(22);
    }
    const lastColLetter = colIndexToLetters(headers.length - 1);

    const rowsXml = [];
    const merges = [`A1:${lastColLetter}1`, `B2:D2`, `F2:${lastColLetter}2`, `B3:D3`, `F3:${lastColLetter}3`, `B4:D4`, `F4:${lastColLetter}4`];

    rowsXml.push(`<row r="1" ht="32" customHeight="1">${inlineStrCell('A1', title, 1)}</row>`);
    rowsXml.push(`<row r="2" ht="22" customHeight="1">${inlineStrCell('A2', 'Customer', 2)}${inlineStrCell('B2', customerName, 3)}${inlineStrCell('C2', '', 3)}${inlineStrCell('D2', '', 3)}${inlineStrCell('E2', 'Quote #', 2)}${inlineStrCell('F2', quoteNo, 3)}${inlineStrCell('G2', '', 3)}${inlineStrCell('H2', '', 3)}${inlineStrCell('I2', '', 3)}${includeCost ? inlineStrCell('J2', '', 3) + inlineStrCell('K2', '', 3) : ''}</row>`);
    rowsXml.push(`<row r="3" ht="22" customHeight="1">${inlineStrCell('A3', 'Quote Date', 2)}${inlineStrCell('B3', quoteDate, 3)}${inlineStrCell('C3', '', 3)}${inlineStrCell('D3', '', 3)}${inlineStrCell('E3', 'Valid Until', 2)}${inlineStrCell('F3', validUntil, 3)}${inlineStrCell('G3', '', 3)}${inlineStrCell('H3', '', 3)}${inlineStrCell('I3', '', 3)}${includeCost ? inlineStrCell('J3', '', 3) + inlineStrCell('K3', '', 3) : ''}</row>`);
    rowsXml.push(`<row r="4" ht="22" customHeight="1">${inlineStrCell('A4', 'Supplier', 2)}${inlineStrCell('B4', merchant, 3)}${inlineStrCell('C4', '', 3)}${inlineStrCell('D4', '', 3)}${inlineStrCell('E4', 'Terms / Notes', 2)}${inlineStrCell('F4', notes, 3)}${inlineStrCell('G4', '', 3)}${inlineStrCell('H4', '', 3)}${inlineStrCell('I4', '', 3)}${includeCost ? inlineStrCell('J4', '', 3) + inlineStrCell('K4', '', 3) : ''}</row>`);
    rowsXml.push(`<row r="5" ht="10" customHeight="1"></row>`);

    const headerCells = headers.map((h, idx) => inlineStrCell(colIndexToLetters(idx) + '6', h, 4)).join('');
    rowsXml.push(`<row r="6" ht="26" customHeight="1">${headerCells}</row>`);

    const startDataRow = 7;
    const mediaFiles = [];
    const imageExts = new Set();
    const anchorsXml = [];
    const drawingRels = [];

    const maxImgPxW = 92;
    const maxImgPxH = 84;
    const cellPxW = 114;
    const cellPxH = 96;
    const emuPerPx = 9525;

    let totalQty = 0;
    let totalAmount = 0;
    let totalCost = 0;

    lines.forEach((line, idx) => {
      const r = startDataRow + idx;
      const qty = Number(line.qty) || 0;
      const unitPrice = Number(line.unitPrice) || 0;
      const subtotal = round2(qty * unitPrice);
      totalQty = round2(totalQty + qty);
      totalAmount = round2(totalAmount + subtotal);

      const parsedImg = parseDataUrlImage(line.imageDataUrl);
      const photoPlaceholder = parsedImg ? '' : 'No image';

      let cells = [
        numCell('A' + r, idx + 1, 5),
        inlineStrCell('B' + r, photoPlaceholder, 5),
        inlineStrCell('C' + r, line.sku || '', 5),
        inlineStrCell('D' + r, line.name || '', 6),
        inlineStrCell('E' + r, line.unit || '', 5),
        numCell('F' + r, qty, 8),
        numCell('G' + r, unitPrice, 7),
        formulaCell('H' + r, `F${r}*G${r}`, subtotal, 7)
      ];

      if (includeCost) {
        const hasLineCost = line.cost !== null && line.cost !== undefined;
        const costVal = hasLineCost ? Number(line.cost) : 0;
        const costSub = hasLineCost ? round2(qty * costVal) : 0;
        totalCost = round2(totalCost + costSub);
        cells.push(
          hasLineCost ? numCell('I' + r, costVal, 7) : inlineStrCell('I' + r, '-', 5),
          hasLineCost ? formulaCell('J' + r, `F${r}*I${r}`, costSub, 7) : inlineStrCell('J' + r, '-', 5),
          inlineStrCell('K' + r, line.remark || '', 6)
        );
      } else {
        cells.push(inlineStrCell('I' + r, line.remark || '', 6));
      }

      rowsXml.push(`<row r="${r}" ht="72" customHeight="1">${cells.join('')}</row>`);

      if (parsedImg) {
        const imgIdx = mediaFiles.length + 1;
        const ext = parsedImg.ext === 'png' ? 'png' : 'jpg';
        imageExts.add(ext);
        const mediaName = `image${imgIdx}.${ext}`;
        mediaFiles.push({ name: `xl/media/${mediaName}`, data: parsedImg.bytes });

        const relId = `rId${imgIdx}`;
        drawingRels.push(
          `<Relationship Id="${relId}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="../media/${mediaName}"/>`
        );

        const scale = Math.min(maxImgPxW / parsedImg.width, maxImgPxH / parsedImg.height);
        const drawW = Math.max(12, Math.round(parsedImg.width * scale));
        const drawH = Math.max(12, Math.round(parsedImg.height * scale));
        const colOff = Math.max(0, Math.round(((cellPxW - drawW) / 2) * emuPerPx));
        const rowOff = Math.max(0, Math.round(((cellPxH - drawH) / 2) * emuPerPx));
        const cx = drawW * emuPerPx;
        const cy = drawH * emuPerPx;

        anchorsXml.push(`<oneCellAnchor>
    <from><col>1</col><colOff>${colOff}</colOff><row>${r - 1}</row><rowOff>${rowOff}</rowOff></from>
    <ext cx="${cx}" cy="${cy}"/>
    <pic>
      <nvPicPr><cNvPr id="${imgIdx}" name="Picture ${imgIdx}" descr="${escXml(line.sku || 'Product')}"/><cNvPicPr/></nvPicPr>
      <blipFill><a:blip xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" r:embed="${relId}" cstate="print"/><a:stretch xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"><a:fillRect/></a:stretch></blipFill>
      <spPr><a:prstGeom xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" prst="rect"><a:avLst/></a:prstGeom></spPr>
    </pic>
    <clientData/>
  </oneCellAnchor>`);
      }
    });

    const endDataRow = Math.max(startDataRow, startDataRow + lines.length - 1);
    const totalRow = startDataRow + lines.length;
    merges.push(`A${totalRow}:E${totalRow}`);

    const totalCells = [
      inlineStrCell('A' + totalRow, 'Total', 9),
      inlineStrCell('B' + totalRow, '', 9),
      inlineStrCell('C' + totalRow, '', 9),
      inlineStrCell('D' + totalRow, '', 9),
      inlineStrCell('E' + totalRow, '', 9),
      lines.length ? formulaCell('F' + totalRow, `SUM(F${startDataRow}:F${endDataRow})`, totalQty, 10) : numCell('F' + totalRow, 0, 10),
      inlineStrCell('G' + totalRow, '', 9),
      lines.length ? formulaCell('H' + totalRow, `SUM(H${startDataRow}:H${endDataRow})`, totalAmount, 11) : numCell('H' + totalRow, 0, 11)
    ];
    if (includeCost) {
      totalCells.push(
        inlineStrCell('I' + totalRow, '', 9),
        lines.length ? formulaCell('J' + totalRow, `SUM(J${startDataRow}:J${endDataRow})`, totalCost, 11) : numCell('J' + totalRow, 0, 11),
        inlineStrCell('K' + totalRow, '', 9)
      );
    } else {
      totalCells.push(inlineStrCell('I' + totalRow, '', 9));
    }
    rowsXml.push(`<row r="${totalRow}" ht="26" customHeight="1">${totalCells.join('')}</row>`);

    let lastRow = totalRow;
    if (demoNotice) {
      lastRow = totalRow + 2;
      merges.push(`A${lastRow}:${lastColLetter}${lastRow}`);
      rowsXml.push(`<row r="${lastRow}" ht="20" customHeight="1">${inlineStrCell('A' + lastRow, demoNotice, 12)}</row>`);
    }

    const colsXml = colWidths.map((w, i) => `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`).join('');
    const mergeXml = `<mergeCells count="${merges.length}">${merges.map(ref => `<mergeCell ref="${ref}"/>`).join('')}</mergeCells>`;
    const drawingTag = mediaFiles.length ? `<drawing xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" r:id="rId1"/>` : '';

    const sheetXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <sheetPr><pageSetUpPr fitToPage="1"/></sheetPr>
  <dimension ref="A1:${lastColLetter}${lastRow}"/>
  <sheetViews><sheetView workbookViewId="0"/></sheetViews>
  <sheetFormatPr baseColWidth="10" defaultRowHeight="18"/>
  <cols>${colsXml}</cols>
  <sheetData>${rowsXml.join('')}</sheetData>
  ${mergeXml}
  <pageMargins left="0.4" right="0.4" top="0.5" bottom="0.5" header="0.3" footer="0.3"/>
  <pageSetup paperSize="9" orientation="portrait" fitToWidth="1" fitToHeight="0"/>
  ${drawingTag}
</worksheet>`;

    const contentDefaults = [
      '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>',
      '<Default Extension="xml" ContentType="application/xml"/>'
    ];
    if (imageExts.has('png')) contentDefaults.push('<Default Extension="png" ContentType="image/png"/>');
    if (imageExts.has('jpg')) contentDefaults.push('<Default Extension="jpg" ContentType="image/jpeg"/>');

    const contentOverrides = [
      '<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>',
      '<Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>',
      '<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>'
    ];
    if (mediaFiles.length) {
      contentOverrides.push('<Override PartName="/xl/drawings/drawing1.xml" ContentType="application/vnd.openxmlformats-officedocument.drawing+xml"/>');
    }

    const contentTypesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  ${contentDefaults.join('\n  ')}
  ${contentOverrides.join('\n  ')}
</Types>`;

    const rootRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
</Relationships>`;

    const workbookXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <sheets>
    <sheet name="Photo Quote" sheetId="1" r:id="rId1"/>
  </sheets>
  <calcPr calcId="124519" fullCalcOnLoad="1"/>
</workbook>`;

    const workbookRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>`;

    const utf8 = new TextEncoder('utf-8');
    const zipEntries = [
      { name: '[Content_Types].xml', data: utf8.encode(contentTypesXml) },
      { name: '_rels/.rels', data: utf8.encode(rootRelsXml) },
      { name: 'xl/workbook.xml', data: utf8.encode(workbookXml) },
      { name: 'xl/_rels/workbook.xml.rels', data: utf8.encode(workbookRelsXml) },
      { name: 'xl/styles.xml', data: utf8.encode(buildStylesXml()) },
      { name: 'xl/worksheets/sheet1.xml', data: utf8.encode(sheetXml) }
    ];

    if (mediaFiles.length) {
      const sheetRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/drawing" Target="../drawings/drawing1.xml"/>
</Relationships>`;
      const drawingXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<wsDr xmlns="http://schemas.openxmlformats.org/drawingml/2006/spreadsheetDrawing">
  ${anchorsXml.join('\n  ')}
</wsDr>`;
      const drawingRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  ${drawingRels.join('\n  ')}
</Relationships>`;

      zipEntries.push(
        { name: 'xl/worksheets/_rels/sheet1.xml.rels', data: utf8.encode(sheetRelsXml) },
        { name: 'xl/drawings/drawing1.xml', data: utf8.encode(drawingXml) },
        { name: 'xl/drawings/_rels/drawing1.xml.rels', data: utf8.encode(drawingRelsXml) },
        ...mediaFiles
      );
    }

    return buildStoredZip(zipEntries);
  }

  return {
    FREE_MAX_PRODUCTS,
    ALIASES,
    REQUIRED_FIELDS,
    key,
    clean,
    round2,
    formatMoney,
    decodeSpreadsheetText,
    parseCSV,
    applyCatalogLimit,
    readCatalogRows,
    readCatalogCSV,
    unzipEntries,
    readCatalogXlsx,
    readCatalogFromBytes,
    buildQuoteLines,
    calculateQuoteSummary,
    parseDataUrlImage,
    buildStoredZip,
    exportQuoteXlsx
  };
});
