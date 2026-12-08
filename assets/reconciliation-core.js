(function (root, factory) {
  const api = factory();
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.SettlementCheckCore = api;
    root.LightKitReconcileCore = api;
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const FREE_MAX_DATA_ROWS = 200;

  const STATUS = {
    MATCHED: "Matched",
    MISMATCH: "Mismatch",
    MISSING_ORDER: "Missing Order",
    MISSING_FLOW: "Missing Payout",
    NEEDS_REVIEW: "Needs Review",
  };

  const BASE_ALIASES = {
    orderId: [
      "Order ID",
      "Order Number",
      "Merchant Order ID",
      "Order No",
      "order_id",
      "order_no",
      "Name",
    ],
    orderAmount: [
      "Order Amount",
      "Gross Sales",
      "Order Gross",
      "Order Total",
      "Total",
      "Subtotal",
      "gross_amount",
      "amount",
    ],
    orderRefund: [
      "Order Refund",
      "Refund",
      "Refunds",
      "Refunded Amount",
      "refund_amount",
    ],
    orderFee: [
      "Order Fee",
      "Processing Fee",
      "Platform Fee",
      "Fee",
      "Fees",
      "fee_amount",
    ],
    flowId: [
      "Transaction ID",
      "Payout Txn ID",
      "Balance Transaction ID",
      "Transfer ID",
      "Flow ID",
      "txn_id",
      "transaction_id",
      "id",
    ],
    grossIn: [
      "Gross In",
      "Gross",
      "Income",
      "Captured Amount",
      "Amount",
      "gross",
    ],
    refundOut: [
      "Refund Out",
      "Refund",
      "Refunded",
      "Chargeback",
      "refund",
    ],
    channelFee: [
      "Channel Fee",
      "Fee",
      "Processing Fee",
      "Stripe Fee",
      "PayPal Fee",
      "fee",
    ],
    netSettlement: [
      "Net Settlement",
      "Net Amount",
      "Net",
      "Payout Net",
      "Settled Net",
      "net",
    ],
  };

  const FIELD_LABELS = {
    orderId: "Order ID",
    orderAmount: "Order Amount",
    orderRefund: "Order Refund",
    orderFee: "Order Fee",
    flowId: "Transaction ID",
    grossIn: "Gross In",
    refundOut: "Refund Out",
    channelFee: "Channel Fee",
    netSettlement: "Net Settlement",
  };

  const CHANNEL_PRESETS = {
    standard: {
      label: "Standard CSV / XLSX (Default)",
      description: "Matches standard e-commerce order & payout export headers",
      defaultMode: "gross",
      aliases: BASE_ALIASES,
    },
    shopify: {
      label: "Shopify Orders & Payouts",
      description: "Matches Shopify Orders CSV and Payout Transactions export headers",
      defaultMode: "net",
      aliases: {
        orderId: ["Name", "Order", "Order ID", "Order Number", "order_id"],
        orderAmount: ["Total", "Subtotal", "Order Amount", "Gross Sales"],
        orderRefund: ["Refunded Amount", "Order Refund", "Refund"],
        orderFee: ["Order Fee", "Processing Fee", "Fee"],
        flowId: ["Balance Transaction ID", "Payout ID", "Transaction ID", "ID"],
        grossIn: ["Amount", "Gross", "Gross In"],
        refundOut: ["Refund", "Refunded Amount", "Refund Out"],
        channelFee: ["Fee", "Processing Fee", "Channel Fee"],
        netSettlement: ["Net", "Net Settlement", "Net Amount", "Total"],
      },
    },
    stripe: {
      label: "Stripe Balance & Payments",
      description: "Matches Stripe Balance Transactions and Payments CSV exports",
      defaultMode: "gross",
      aliases: {
        orderId: ["Order ID", "Description", "Metadata[order_id]", "Source", "Invoice Number"],
        orderAmount: ["Order Amount", "Amount", "Gross Sales", "Total"],
        orderRefund: ["Order Refund", "Amount Refunded", "Refunded Amount"],
        orderFee: ["Order Fee", "Fee"],
        flowId: ["id", "Balance Transaction ID", "Transaction ID"],
        grossIn: ["Amount", "Gross", "Gross In"],
        refundOut: ["Refund", "Refund Out", "Amount Refunded"],
        channelFee: ["Fee", "Stripe Fee", "Channel Fee"],
        netSettlement: ["Net", "Net Settlement", "Net Amount"],
      },
    },
    paypal: {
      label: "PayPal Activity Export",
      description: "Matches PayPal Balance-Affecting Activity CSV headers",
      defaultMode: "gross",
      aliases: {
        orderId: ["Invoice Number", "Order ID", "Reference Txn ID", "Custom Number"],
        orderAmount: ["Order Amount", "Gross", "Total"],
        orderRefund: ["Order Refund", "Refund"],
        orderFee: ["Order Fee", "Fee"],
        flowId: ["Transaction ID", "Balance Transaction ID", "id"],
        grossIn: ["Gross", "Gross In", "Amount"],
        refundOut: ["Refund Out", "Refund"],
        channelFee: ["Fee", "PayPal Fee", "Channel Fee"],
        netSettlement: ["Net", "Net Settlement", "Net Amount"],
      },
    },
    amazon: {
      label: "Amazon Settlement Report",
      description: "Matches Amazon Seller Central settlement flat-file columns",
      defaultMode: "net",
      aliases: {
        orderId: ["order-id", "Order ID", "merchant-order-id"],
        orderAmount: ["Order Amount", "total-price", "item-price", "Total"],
        orderRefund: ["Order Refund", "refund-amount"],
        orderFee: ["Order Fee", "fee-amount"],
        flowId: ["settlement-id", "Transaction ID", "transaction-id"],
        grossIn: ["Gross In", "Gross", "amount"],
        refundOut: ["Refund Out", "Refund"],
        channelFee: ["Channel Fee", "Fee"],
        netSettlement: ["total-amount", "amount", "Net Settlement", "Net"],
      },
    },
  };

  function toUint8Array(input) {
    if (input instanceof Uint8Array) return input;
    if (input instanceof ArrayBuffer) return new Uint8Array(input);
    if (ArrayBuffer.isView(input)) {
      return new Uint8Array(input.buffer, input.byteOffset, input.byteLength);
    }
    throw new Error("Unsupported binary input type");
  }

  function decodeTextBuffer(input) {
    const bytes = toUint8Array(input);
    try {
      const text = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
      return { text, encoding: "utf-8" };
    } catch (_err) {
      const text = new TextDecoder("windows-1252").decode(bytes);
      return { text, encoding: "windows-1252" };
    }
  }

  function parseCSV(text) {
    text = String(text || "").replace(/^\uFEFF/, "");
    const rows = [];
    let row = [];
    let field = "";
    let quoted = false;
    let after = false;
    let line = 1;
    let start = 1;
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (quoted) {
        if (c === '"') {
          if (text[i + 1] === '"') {
            field += '"';
            i++;
          } else {
            quoted = false;
            after = true;
          }
        } else {
          field += c;
          if (c === "\n") line++;
        }
        continue;
      }
      if (after && c !== "," && c !== "\r" && c !== "\n") {
        throw new Error("Unexpected character after closing quote on line " + line);
      }
      if (c === '"') {
        if (field || after) throw new Error("Invalid quote placement on line " + line);
        quoted = true;
      } else if (c === ",") {
        row.push(field);
        field = "";
        after = false;
      } else if (c === "\r" || c === "\n") {
        if (c === "\r" && text[i + 1] === "\n") i++;
        row.push(field);
        if (row.some((x) => x !== "")) {
          rows.push({ line: start, fields: row });
        }
        row = [];
        field = "";
        after = false;
        line++;
        start = line;
      } else {
        field += c;
      }
    }
    if (quoted) throw new Error("Unclosed quote in CSV");
    if (field || row.length) {
      row.push(field);
      if (row.some((x) => x !== "")) {
        rows.push({ line: start, fields: row });
      }
    }
    return rows;
  }

  function u16(bytes, off) {
    return bytes[off] | (bytes[off + 1] << 8);
  }

  function u32(bytes, off) {
    return (
      (bytes[off] |
        (bytes[off + 1] << 8) |
        (bytes[off + 2] << 16) |
        (bytes[off + 3] << 24)) >>>
      0
    );
  }

  async function inflateRaw(bytes) {
    if (typeof DecompressionStream !== "undefined") {
      const ds = new DecompressionStream("deflate-raw");
      const writer = ds.writable.getWriter();
      writer.write(bytes);
      writer.close();
      const buf = await new Response(ds.readable).arrayBuffer();
      return new Uint8Array(buf);
    }
    if (typeof require !== "undefined") {
      const zlib = require("zlib");
      return new Uint8Array(zlib.inflateRawSync(bytes));
    }
    throw new Error("Current environment does not support deflate-raw decompression");
  }

  async function readZipEntries(input) {
    const bytes = toUint8Array(input);
    const minOff = Math.max(0, bytes.length - 65557);
    let eocd = -1;
    for (let i = bytes.length - 22; i >= minOff; i--) {
      if (
        bytes[i] === 0x50 &&
        bytes[i + 1] === 0x4b &&
        bytes[i + 2] === 0x05 &&
        bytes[i + 3] === 0x06
      ) {
        eocd = i;
        break;
      }
    }
    if (eocd < 0) throw new Error("Invalid .xlsx file (missing ZIP end-of-central-directory)");
    const entryCount = u16(bytes, eocd + 10);
    const cdOffset = u32(bytes, eocd + 16);
    const utf8 = new TextDecoder("utf-8");
    const entries = new Map();
    let ptr = cdOffset;
    for (let idx = 0; idx < entryCount; idx++) {
      if (u32(bytes, ptr) !== 0x02014b50) {
        throw new Error("Invalid .xlsx file (corrupted ZIP central directory)");
      }
      const method = u16(bytes, ptr + 10);
      const compSize = u32(bytes, ptr + 20);
      const fnameLen = u16(bytes, ptr + 28);
      const extraLen = u16(bytes, ptr + 30);
      const commentLen = u16(bytes, ptr + 32);
      const localOff = u32(bytes, ptr + 42);
      const name = utf8.decode(bytes.subarray(ptr + 46, ptr + 46 + fnameLen));
      ptr += 46 + fnameLen + extraLen + commentLen;

      if (u32(bytes, localOff) !== 0x04034b50) {
        throw new Error("Invalid .xlsx file (corrupted ZIP local header)");
      }
      const lFnameLen = u16(bytes, localOff + 26);
      const lExtraLen = u16(bytes, localOff + 28);
      const dataStart = localOff + 30 + lFnameLen + lExtraLen;
      const payload = bytes.subarray(dataStart, dataStart + compSize);
      let raw;
      if (method === 0) {
        raw = payload;
      } else if (method === 8) {
        raw = await inflateRaw(payload);
      } else {
        throw new Error("Unsupported ZIP compression method: " + method);
      }
      entries.set(name.replace(/^\/+/, ""), raw);
    }
    return entries;
  }

  function decodeXmlEntities(str) {
    if (!str || str.indexOf("&") === -1) return str || "";
    return str.replace(/&(#x[0-9a-fA-F]+|#\d+|amp|lt|gt|quot|apos);/g, (m, g) => {
      if (g === "amp") return "&";
      if (g === "lt") return "<";
      if (g === "gt") return ">";
      if (g === "quot") return '"';
      if (g === "apos") return "'";
      if (g.startsWith("#x")) return String.fromCodePoint(parseInt(g.slice(2), 16));
      if (g.startsWith("#")) return String.fromCodePoint(parseInt(g.slice(1), 10));
      return m;
    });
  }

  function parseXmlAttrs(attrStr) {
    const attrs = {};
    const re = /([A-Za-z_][\w:.-]*)\s*=\s*(?:"([^"]*)"|'([^']*)')/g;
    let m;
    while ((m = re.exec(attrStr)) !== null) {
      attrs[m[1]] = decodeXmlEntities(m[2] !== undefined ? m[2] : m[3]);
    }
    return attrs;
  }

  function extractTagsText(xmlSnippet, tagName) {
    const re = new RegExp(
      "<(?:[A-Za-z0-9_-]+:)?" + tagName + "(?:\\s[^>]*)?>([\\s\\S]*?)</(?:[A-Za-z0-9_-]+:)?" + tagName + ">",
      "g"
    );
    let out = "";
    let m;
    while ((m = re.exec(xmlSnippet)) !== null) {
      out += decodeXmlEntities(m[1]);
    }
    return out;
  }

  function parseSharedStrings(xmlText) {
    const list = [];
    const siRe = /<(?:[A-Za-z0-9_-]+:)?si(?:\s[^>]*)?>([\s\S]*?)<\/(?:[A-Za-z0-9_-]+:)?si>/g;
    let m;
    while ((m = siRe.exec(xmlText)) !== null) {
      list.push(extractTagsText(m[1], "t"));
    }
    return list;
  }

  function colLettersToIndex(letters) {
    let idx = 0;
    for (let i = 0; i < letters.length; i++) {
      idx = idx * 26 + (letters.charCodeAt(i) - 64);
    }
    return idx - 1;
  }

  function resolveFirstSheet(entries) {
    const utf8 = new TextDecoder("utf-8");
    let sheetName = "Sheet1";
    let targetPath = "xl/worksheets/sheet1.xml";
    const wbRaw = entries.get("xl/workbook.xml");
    const relsRaw = entries.get("xl/_rels/workbook.xml.rels");
    if (wbRaw) {
      const wbXml = utf8.decode(wbRaw);
      const sheetMatch = /<(?:[A-Za-z0-9_-]+:)?sheet\b([^>]*)\/?>/.exec(wbXml);
      if (sheetMatch) {
        const attrs = parseXmlAttrs(sheetMatch[1]);
        if (attrs.name) sheetName = attrs.name;
        const rid = attrs["r:id"] || attrs.id;
        if (rid && relsRaw) {
          const relsXml = utf8.decode(relsRaw);
          const relRe = /<Relationship\b([^>]*)\/?>/g;
          let rm;
          while ((rm = relRe.exec(relsXml)) !== null) {
            const ra = parseXmlAttrs(rm[1]);
            if (ra.Id === rid && ra.Target) {
              const clean = ra.Target.replace(/^\/+/, "").replace(/^\.\//, "");
              targetPath = clean.startsWith("xl/") ? clean : "xl/" + clean;
              break;
            }
          }
        }
      }
    }
    if (!entries.has(targetPath)) {
      const fallback = [...entries.keys()].find((k) =>
        /^xl\/worksheets\/sheet\d+\.xml$/i.test(k)
      );
      if (fallback) targetPath = fallback;
    }
    return { sheetName, targetPath };
  }

  function parseWorksheetRows(sheetXml, sharedStrings) {
    const rows = [];
    const rowRe = /<(?:[A-Za-z0-9_-]+:)?row\b([^>]*)>([\s\S]*?)<\/(?:[A-Za-z0-9_-]+:)?row>/g;
    let autoLine = 0;
    let rm;
    while ((rm = rowRe.exec(sheetXml)) !== null) {
      const rAttrs = parseXmlAttrs(rm[1]);
      autoLine = rAttrs.r ? parseInt(rAttrs.r, 10) : autoLine + 1;
      const body = rm[2];
      const cells = [];
      let maxCol = -1;
      let autoCol = 0;
      const cellRe = /<(?:[A-Za-z0-9_-]+:)?c\b([^>]*)(?:\/>|>([\s\S]*?)<\/(?:[A-Za-z0-9_-]+:)?c>)/g;
      let cm;
      while ((cm = cellRe.exec(body)) !== null) {
        const cAttrs = parseXmlAttrs(cm[1]);
        const cBody = cm[2] || "";
        let colIdx = autoCol;
        if (cAttrs.r) {
          const refMatch = /^([A-Z]+)\d+$/i.exec(cAttrs.r.trim());
          if (refMatch) colIdx = colLettersToIndex(refMatch[1].toUpperCase());
        }
        autoCol = colIdx + 1;
        if (colIdx > maxCol) maxCol = colIdx;

        const t = cAttrs.t || "";
        let value = "";
        if (t === "inlineStr") {
          value = extractTagsText(cBody, "t");
        } else {
          const vMatch = /<(?:[A-Za-z0-9_-]+:)?v(?:\s[^>]*)?>([\s\S]*?)<\/(?:[A-Za-z0-9_-]+:)?v>/.exec(
            cBody
          );
          const rawVal = vMatch ? decodeXmlEntities(vMatch[1]) : "";
          if (t === "s") {
            const idx = parseInt(rawVal, 10);
            value = Number.isFinite(idx) && sharedStrings[idx] !== undefined ? sharedStrings[idx] : "";
          } else {
            value = rawVal;
          }
        }
        cells[colIdx] = value;
      }
      if (maxCol >= 0) {
        for (let i = 0; i <= maxCol; i++) {
          if (cells[i] === undefined) cells[i] = "";
        }
        if (cells.some((x) => x !== "")) {
          rows.push({ line: autoLine, fields: cells, fromXlsx: true });
        }
      }
    }
    return rows;
  }

  async function parseXlsx(input) {
    const entries = await readZipEntries(input);
    const utf8 = new TextDecoder("utf-8");
    const ssRaw = entries.get("xl/sharedStrings.xml");
    const sharedStrings = ssRaw ? parseSharedStrings(utf8.decode(ssRaw)) : [];
    const { sheetName, targetPath } = resolveFirstSheet(entries);
    const sheetRaw = entries.get(targetPath);
    if (!sheetRaw) throw new Error("Worksheet XML not found: " + targetPath);
    const rows = parseWorksheetRows(utf8.decode(sheetRaw), sharedStrings);
    return { sheetName, rows };
  }

  function isXlsxBuffer(input, filename) {
    if (filename && /\.xlsx$/i.test(filename)) return true;
    const bytes = toUint8Array(input);
    return (
      bytes.length >= 4 &&
      bytes[0] === 0x50 &&
      bytes[1] === 0x4b &&
      bytes[2] === 0x03 &&
      bytes[3] === 0x04
    );
  }

  async function parseTabularFile(input, filename) {
    const bytes = toUint8Array(input);
    if (
      (filename && /\.xls$/i.test(filename)) ||
      (bytes.length >= 4 &&
        bytes[0] === 0xd0 &&
        bytes[1] === 0xcf &&
        bytes[2] === 0x11 &&
        bytes[3] === 0xe0)
    ) {
      throw new Error("Legacy binary .xls files are not supported. Save as .xlsx or CSV first.");
    }
    if (isXlsxBuffer(bytes, filename)) {
      const res = await parseXlsx(bytes);
      return {
        format: "xlsx",
        encoding: "xlsx",
        sheetName: res.sheetName,
        rows: res.rows,
      };
    }
    const decoded = decodeTextBuffer(bytes);
    const rows = parseCSV(decoded.text);
    return {
      format: "csv",
      encoding: decoded.encoding,
      sheetName: "",
      rows,
    };
  }

  function getPresetAliases(presetKey) {
    const preset = CHANNEL_PRESETS[presetKey] || CHANNEL_PRESETS.standard;
    return preset.aliases;
  }

  function requiredOrderFields() {
    return ["orderId", "orderAmount", "orderRefund", "orderFee"];
  }

  function requiredFlowFields(mode) {
    return mode === "net"
      ? ["flowId", "orderId", "netSettlement"]
      : ["flowId", "orderId", "grossIn", "refundOut", "channelFee"];
  }

  function normHeader(s) {
    return String(s || "").trim().toLowerCase();
  }

  function headerMatches(cellText, aliasList) {
    const target = normHeader(cellText);
    if (!target) return false;
    return aliasList.some((a) => normHeader(a) === target);
  }

  function detectHeaderRow(rows, targetFields, presetKey) {
    if (!rows || !rows.length) return 0;
    const aliases = getPresetAliases(presetKey);
    const scanLimit = Math.min(rows.length, 20);
    let bestIdx = 0;
    let bestScore = -1;
    for (let i = 0; i < scanLimit; i++) {
      const cells = rows[i].fields.map((s) => String(s || "").trim());
      const nonEmpty = cells.filter((c) => c !== "");
      if (nonEmpty.length < 2) continue;
      if (cells[0].startsWith("#") || cells[0].startsWith("-")) continue;

      let matchedFields = 0;
      let hasKey = false;
      for (const key of targetFields) {
        const list = aliases[key] || BASE_ALIASES[key] || [key];
        if (cells.some((c) => headerMatches(c, list))) {
          matchedFields++;
          if (key === "orderId" || key === "flowId") hasKey = true;
        }
      }
      const score = matchedFields * 10 + (hasKey ? 3 : 0) + (nonEmpty.length >= 3 ? 1 : 0);
      if (matchedFields > 0 && score > bestScore) {
        bestScore = score;
        bestIdx = i;
      }
    }
    return bestIdx;
  }

  function suggestColumnMapping(headerCells, targetFields, presetKey) {
    const aliases = getPresetAliases(presetKey);
    const trimmed = headerCells.map((s) => String(s || "").trim());
    const mapping = {};
    const ambiguous = {};
    for (const key of targetFields) {
      const list = aliases[key] || BASE_ALIASES[key] || [key];
      const matches = [];
      for (let i = 0; i < trimmed.length; i++) {
        if (headerMatches(trimmed[i], list)) matches.push(i);
      }
      if (matches.length === 1) {
        mapping[key] = matches[0];
      } else if (matches.length > 1) {
        mapping[key] = matches[0];
        ambiguous[key] = matches.map((i) => trimmed[i]);
      } else {
        mapping[key] = null;
      }
    }
    return { mapping, ambiguous, headers: trimmed };
  }

  function applyRowCap(rows, headerRowIndex, maxRows) {
    const limit = typeof maxRows === "number" ? maxRows : FREE_MAX_DATA_ROWS;
    const hIdx = typeof headerRowIndex === "number" && headerRowIndex >= 0 ? headerRowIndex : 0;
    if (!rows || !rows.length) {
      return { rows: [], truncated: false, totalDataRows: 0, keptDataRows: 0, limit };
    }
    const dataRows = rows.slice(hIdx + 1);
    if (!limit || limit <= 0 || dataRows.length <= limit) {
      return {
        rows: rows.slice(),
        truncated: false,
        totalDataRows: dataRows.length,
        keptDataRows: dataRows.length,
        limit,
      };
    }
    return {
      rows: rows.slice(0, hIdx + 1 + limit),
      truncated: true,
      totalDataRows: dataRows.length,
      keptDataRows: limit,
      limit,
    };
  }

  function readRowsFromParsed(rows, headers, name, options) {
    if (!rows || !rows.length) throw new Error(name + " is empty");
    const opts = options || {};
    const presetKey = opts.preset || "standard";
    const aliases = getPresetAliases(presetKey);
    const headerRowIndex =
      typeof opts.headerRowIndex === "number"
        ? opts.headerRowIndex
        : opts.autoDetectHeader
          ? detectHeaderRow(rows, headers, presetKey)
          : 0;

    if (headerRowIndex < 0 || headerRowIndex >= rows.length) {
      throw new Error(name + " header row index is out of bounds");
    }

    const headerRow = rows[headerRowIndex];
    const h = headerRow.fields.map((s) => String(s || "").trim());
    const dataRows = rows.slice(headerRowIndex + 1);
    const customMap = opts.columnMap || null;

    const colSpecs = headers.map((key) => {
      const label = FIELD_LABELS[key] || key;
      if (customMap && Object.prototype.hasOwnProperty.call(customMap, key)) {
        const val = customMap[key];
        if (val === "__ZERO__") {
          return { kind: "zero" };
        }
        if (typeof val === "number" && Number.isInteger(val) && val >= 0) {
          return { kind: "index", index: val };
        }
        throw new Error(name + ' column "' + label + '" is not mapped yet');
      }

      const list = aliases[key] || BASE_ALIASES[key] || [key];
      const matches = h
        .map((v, i) => (headerMatches(v, list) ? i : -1))
        .filter((i) => i >= 0);
      if (matches.length !== 1) {
        throw new Error(
          name +
            ' column "' +
            label +
            '" ' +
            (matches.length
              ? "matched multiple headers: " + matches.map((i) => h[i]).join(", ")
              : "is missing (expected: " + list.slice(0, 3).join(" / ") + ")")
        );
      }
      return { kind: "index", index: matches[0] };
    });

    return dataRows.map((r) => ({
      line: r.line,
      fields: colSpecs.map((spec) =>
        spec.kind === "zero" ? "0" : r.fields[spec.index] ?? ""
      ),
      error: !r.fromXlsx && r.fields.length !== h.length ? "Column count mismatch" : "",
    }));
  }

  function readRows(text, headers, name, options) {
    const rows = parseCSV(text);
    return readRowsFromParsed(rows, headers, name, options);
  }

  function cents(s) {
    let raw = String(s || "").trim();
    if (!raw) return null;
    if (raw.startsWith("$")) raw = raw.slice(1).trim();
    if (/^(?:0|[1-9]\d{0,2}(?:,\d{3})+)(?:\.\d{1,2})?$/.test(raw)) {
      raw = raw.replace(/,/g, "");
    }
    if (!/^(?:0|[1-9]\d*)(?:\.\d{1,2})?$/.test(raw)) return null;
    const [a, b = ""] = raw.split(".");
    const n = BigInt(a) * 100n + BigInt((b + "00").slice(0, 2));
    return n <= 9000000000000000n ? n : null;
  }

  function signedCents(s) {
    let raw = String(s || "").trim();
    if (raw.startsWith("-")) {
      const value = cents(raw.slice(1));
      return value === null ? null : -value;
    }
    return cents(raw);
  }

  function money(n) {
    if (n === null || n === undefined) return "";
    let neg = n < 0n;
    if (neg) n = -n;
    return (
      (neg ? "-" : "") + n / 100n + "." + String(n % 100n).padStart(2, "0")
    );
  }

  function norm(s) {
    return (s || "").trim();
  }

  function computeFromParsed(orderRows, flowRows, mode, options) {
    const opts = options || {};
    const maxDataRows = typeof opts.maxDataRows === "number" ? opts.maxDataRows : 0;
    const oHdr = typeof opts.orderHeaderRowIndex === "number"
      ? opts.orderHeaderRowIndex
      : opts.autoDetectHeader
        ? detectHeaderRow(orderRows, requiredOrderFields(), opts.orderPreset || opts.preset || "standard")
        : 0;
    const fHdr = typeof opts.flowHeaderRowIndex === "number"
      ? opts.flowHeaderRowIndex
      : opts.autoDetectHeader
        ? detectHeaderRow(flowRows, requiredFlowFields(mode), opts.flowPreset || opts.preset || "standard")
        : 0;

    const cappedOrders = maxDataRows > 0 ? applyRowCap(orderRows, oHdr, maxDataRows).rows : orderRows;
    const cappedFlows = maxDataRows > 0 ? applyRowCap(flowRows, fHdr, maxDataRows).rows : flowRows;

    const os = readRowsFromParsed(
      cappedOrders,
      requiredOrderFields(),
      "Orders file",
      {
        preset: opts.orderPreset || opts.preset || "standard",
        headerRowIndex: oHdr,
        columnMap: opts.orderColumnMap,
      }
    );
    const fs = readRowsFromParsed(
      cappedFlows,
      requiredFlowFields(mode),
      "Payouts file",
      {
        preset: opts.flowPreset || opts.preset || "standard",
        headerRowIndex: fHdr,
        columnMap: opts.flowColumnMap,
      }
    );
    return reconcileRows(os, fs, mode);
  }

  function compute(ot, ft, mode, options) {
    return computeFromParsed(parseCSV(ot), parseCSV(ft), mode, options);
  }

  function reconcileRows(os, fs, mode) {
    const groups = new Map();
    const flowIds = new Map();
    const orphans = [];

    function group(id) {
      if (!groups.has(id)) groups.set(id, { id, os: [], fs: [], issues: [] });
      return groups.get(id);
    }

    for (const r of os) {
      const f = r.fields;
      const id = norm(f[0]);
      const vals = [1, 2, 3].map((i) => cents(norm(f[i])));
      r.net = vals.every((x) => x !== null) ? vals[0] - vals[1] - vals[2] : null;
      if (!id) {
        orphans.push({
          status: STATUS.NEEDS_REVIEW,
          id: "",
          ol: String(r.line),
          fl: "",
          expected: null,
          received: null,
          diff: null,
          reason: "Empty Order ID",
        });
        continue;
      }
      const g = group(id);
      g.os.push(r);
      if (r.error || r.net === null) {
        g.issues.push("Order row " + r.line + ": " + (r.error || "Invalid amount"));
      }
    }

    for (const r of fs) {
      const f = r.fields;
      const tid = norm(f[0]);
      const id = norm(f[1]);
      if (mode === "net") {
        r.net = signedCents(norm(f[2]));
      } else {
        const vals = [2, 3, 4].map((i) => cents(norm(f[i])));
        r.net = vals.every((x) => x !== null)
          ? vals[0] - vals[1] - vals[2]
          : null;
      }
      r.tid = tid;
      if (tid) {
        if (!flowIds.has(tid)) flowIds.set(tid, []);
        flowIds.get(tid).push(r);
      }
      if (!id) {
        orphans.push({
          status: STATUS.NEEDS_REVIEW,
          id: "",
          ol: "",
          fl: String(r.line),
          expected: null,
          received: null,
          diff: null,
          reason: "Payout row missing Order ID",
        });
        continue;
      }
      const g = group(id);
      g.fs.push(r);
      if (r.error || !tid || r.net === null) {
        g.issues.push(
          "Payout row " +
            r.line +
            ": " +
            (r.error || (!tid ? "Empty Transaction ID" : "Invalid amount"))
        );
      }
    }

    for (const g of groups.values()) {
      if (g.os.length > 1) g.issues.push("Duplicate or conflicting Order ID");
      for (const r of g.fs) {
        if (r.tid && flowIds.get(r.tid).length > 1) {
          g.issues.push("Duplicate Transaction ID: " + r.tid);
        }
      }
    }

    const out = [];
    for (const g of groups.values()) {
      const row = {
        id: g.id,
        ol: g.os.map((r) => r.line).join(", "),
        fl: g.fs.map((r) => r.line).join(", "),
        expected: null,
        received: null,
        diff: null,
        reason: [...new Set(g.issues)].join("; "),
      };
      if (g.issues.length) {
        row.status = STATUS.NEEDS_REVIEW;
      } else {
        if (g.os.length) row.expected = g.os[0].net;
        if (g.fs.length) row.received = g.fs.reduce((n, r) => n + r.net, 0n);
        if (!g.os.length) row.status = STATUS.MISSING_ORDER;
        else if (!g.fs.length) row.status = STATUS.MISSING_FLOW;
        else {
          row.diff = row.received - row.expected;
          row.status = row.diff === 0n ? STATUS.MATCHED : STATUS.MISMATCH;
        }
      }
      out.push(row);
    }
    return out.concat(orphans);
  }

  function summarizeResults(rows) {
    const counts = {};
    for (const r of rows) counts[r.status] = (counts[r.status] || 0) + 1;
    const clean = rows.filter((r) => r.status === STATUS.MATCHED || r.status === STATUS.MISMATCH);
    const total = (key) => clean.reduce((n, r) => n + r[key], 0n);
    return {
      matchedCount: clean.length,
      okCount: counts[STATUS.MATCHED] || 0,
      diffCount: counts[STATUS.MISMATCH] || 0,
      missingOrderCount: counts[STATUS.MISSING_ORDER] || 0,
      missingFlowCount: counts[STATUS.MISSING_FLOW] || 0,
      missingCount: (counts[STATUS.MISSING_ORDER] || 0) + (counts[STATUS.MISSING_FLOW] || 0),
      pendingCount: counts[STATUS.NEEDS_REVIEW] || 0,
      expectedTotal: total("expected"),
      receivedTotal: total("received"),
      diffTotal: total("diff"),
    };
  }

  // --- CRC32 & Stored ZIP Writer for zero-dependency .xlsx export ---
  const CRC_TABLE = (() => {
    const t = new Uint32Array(256);
    for (let i = 0; i < 256; i++) {
      let c = i;
      for (let k = 0; k < 8; k++) {
        c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      }
      t[i] = c >>> 0;
    }
    return t;
  })();

  function crc32(bytes) {
    let c = 0xffffffff;
    for (let i = 0; i < bytes.length; i++) {
      c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
    }
    return (c ^ 0xffffffff) >>> 0;
  }

  function buildStoredZip(files) {
    const utf8 = new TextEncoder();
    const localChunks = [];
    const cdChunks = [];
    let offset = 0;

    for (const file of files) {
      const nameBytes = utf8.encode(file.name);
      const data =
        typeof file.content === "string"
          ? utf8.encode(file.content)
          : toUint8Array(file.content);
      const crc = crc32(data);
      const size = data.length;

      const local = new Uint8Array(30 + nameBytes.length);
      const lv = new DataView(local.buffer);
      lv.setUint32(0, 0x04034b50, true);
      lv.setUint16(4, 20, true);
      lv.setUint16(6, 0x0800, true);
      lv.setUint16(8, 0, true);
      lv.setUint16(10, 0, true);
      lv.setUint16(12, 0x5421, true);
      lv.setUint32(14, crc, true);
      lv.setUint32(18, size, true);
      lv.setUint32(22, size, true);
      lv.setUint16(26, nameBytes.length, true);
      lv.setUint16(28, 0, true);
      local.set(nameBytes, 30);

      localChunks.push(local, data);

      const cd = new Uint8Array(46 + nameBytes.length);
      const cv = new DataView(cd.buffer);
      cv.setUint32(0, 0x02014b50, true);
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint16(8, 0x0800, true);
      cv.setUint16(10, 0, true);
      cv.setUint16(12, 0, true);
      cv.setUint16(14, 0x5421, true);
      cv.setUint32(16, crc, true);
      cv.setUint32(20, size, true);
      cv.setUint32(24, size, true);
      cv.setUint16(28, nameBytes.length, true);
      cv.setUint16(30, 0, true);
      cv.setUint16(32, 0, true);
      cv.setUint16(34, 0, true);
      cv.setUint16(36, 0, true);
      cv.setUint32(38, 0, true);
      cv.setUint32(42, offset, true);
      cd.set(nameBytes, 46);
      cdChunks.push(cd);

      offset += local.length + data.length;
    }

    const cdSize = cdChunks.reduce((n, b) => n + b.length, 0);
    const eocd = new Uint8Array(22);
    const ev = new DataView(eocd.buffer);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(4, 0, true);
    ev.setUint16(6, 0, true);
    ev.setUint16(8, files.length, true);
    ev.setUint16(10, files.length, true);
    ev.setUint32(12, cdSize, true);
    ev.setUint32(16, offset, true);
    ev.setUint16(20, 0, true);

    const totalLen = offset + cdSize + eocd.length;
    const out = new Uint8Array(totalLen);
    let pos = 0;
    for (const chunk of localChunks) {
      out.set(chunk, pos);
      pos += chunk.length;
    }
    for (const chunk of cdChunks) {
      out.set(chunk, pos);
      pos += chunk.length;
    }
    out.set(eocd, pos);
    return out;
  }

  function escapeXml(value) {
    return String(value ?? "")
      .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g, "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&apos;");
  }

  function colIndexToLetters(idx) {
    let n = idx + 1;
    let s = "";
    while (n > 0) {
      const rem = (n - 1) % 26;
      s = String.fromCharCode(65 + rem) + s;
      n = Math.floor((n - 1) / 26);
    }
    return s;
  }

  function xmlInlineCell(ref, styleId, text) {
    const str = String(text ?? "");
    return (
      '<c r="' +
      ref +
      '" s="' +
      styleId +
      '" t="inlineStr"><is><t xml:space="preserve">' +
      escapeXml(str) +
      "</t></is></c>"
    );
  }

  function xmlMoneyCell(ref, styleId, centsValue) {
    if (centsValue === null || centsValue === undefined) {
      return xmlInlineCell(ref, styleId, "");
    }
    return '<c r="' + ref + '" s="' + styleId + '" t="n"><v>' + money(centsValue) + "</v></c>";
  }

  function buildDetailRowsXml(rows, startRowNum) {
    const xmlRows = [];
    const headers = [
      "Status",
      "Order ID",
      "Order Row(s)",
      "Payout Row(s)",
      "Expected Net",
      "Received Net",
      "Variance",
      "Notes / Discrepancy Reason",
    ];
    xmlRows.push(
      '<row r="' +
        startRowNum +
        '">' +
        headers
          .map((h, ci) => xmlInlineCell(colIndexToLetters(ci) + startRowNum, 1, h))
          .join("") +
        "</row>"
    );

    if (!rows.length) {
      const rNum = startRowNum + 1;
      xmlRows.push(
        '<row r="' +
          rNum +
          '">' +
          xmlInlineCell("A" + rNum, 8, "No discrepancies found") +
          "</row>"
      );
      return xmlRows.join("");
    }

    for (let idx = 0; idx < rows.length; idx++) {
      const r = rows[idx];
      const rNum = startRowNum + 1 + idx;
      const isAlert = r.status !== STATUS.MATCHED;
      const textStyle = isAlert ? 4 : 2;
      const numStyle = isAlert ? 5 : 3;
      const statusStyle = isAlert ? 4 : 8;
      const cells = [
        xmlInlineCell("A" + rNum, statusStyle, r.status),
        xmlInlineCell("B" + rNum, textStyle, r.id),
        xmlInlineCell("C" + rNum, textStyle, r.ol),
        xmlInlineCell("D" + rNum, textStyle, r.fl),
        xmlMoneyCell("E" + rNum, numStyle, r.expected),
        xmlMoneyCell("F" + rNum, numStyle, r.received),
        xmlMoneyCell("G" + rNum, numStyle, r.diff),
        xmlInlineCell("H" + rNum, textStyle, r.reason),
      ];
      xmlRows.push('<row r="' + rNum + '">' + cells.join("") + "</row>");
    }
    return xmlRows.join("");
  }

  function exportReconciliationXlsx(rows, meta) {
    const info = meta || {};
    const stats = summarizeResults(rows);
    const modeLabel =
      info.mode === "net"
        ? "Payout Net Mode (Uses Net Settlement Directly)"
        : "Gross Breakdown Mode (Gross - Refund - Fee)";
    const issueRows = rows.filter((r) => r.status !== STATUS.MATCHED);

    const summaryHeaderRows = [
      '<row r="1">' +
        xmlInlineCell("A1", 9, "Order & Payout Reconciliation Report") +
        "</row>",
      '<row r="2">' +
        xmlInlineCell("A2", 10, "Method") +
        xmlInlineCell("B2", 2, modeLabel) +
        xmlInlineCell("C2", 10, "Total Order Groups") +
        '<c r="D2" s="2" t="n"><v>' +
        rows.length +
        "</v></c>" +
        "</row>",
      '<row r="3">' +
        xmlInlineCell("A3", 10, "Matched Pairs") +
        '<c r="B3" s="2" t="n"><v>' +
        stats.matchedCount +
        "</v></c>" +
        xmlInlineCell("C3", 10, "Mismatches") +
        '<c r="D3" s="' +
        (stats.diffCount > 0 ? 4 : 2) +
        '" t="n"><v>' +
        stats.diffCount +
        "</v></c>" +
        xmlInlineCell("E3", 10, "Missing / Review") +
        '<c r="F3" s="' +
        (stats.missingCount + stats.pendingCount > 0 ? 4 : 2) +
        '" t="n"><v>' +
        (stats.missingCount + stats.pendingCount) +
        "</v></c>" +
        "</row>",
      '<row r="4">' +
        xmlInlineCell("A4", 10, "Total Expected Net") +
        xmlMoneyCell("B4", 3, stats.expectedTotal) +
        xmlInlineCell("C4", 10, "Total Received Net") +
        xmlMoneyCell("D4", 3, stats.receivedTotal) +
        xmlInlineCell("E4", 10, "Total Variance") +
        xmlMoneyCell("F4", stats.diffTotal !== 0n ? 5 : 3, stats.diffTotal) +
        "</row>",
    ];

    const colsXml =
      "<cols>" +
      '<col min="1" max="1" width="16" customWidth="1"/>' +
      '<col min="2" max="2" width="24" customWidth="1"/>' +
      '<col min="3" max="4" width="14" customWidth="1"/>' +
      '<col min="5" max="7" width="15" customWidth="1"/>' +
      '<col min="8" max="8" width="40" customWidth="1"/>' +
      "</cols>";

    const sheet1Xml =
      '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
      colsXml +
      "<sheetData>" +
      summaryHeaderRows.join("") +
      buildDetailRowsXml(rows, 6) +
      "</sheetData>" +
      "</worksheet>";

    const sheet2Xml =
      '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
      colsXml +
      "<sheetData>" +
      buildDetailRowsXml(issueRows, 1) +
      "</sheetData>" +
      "</worksheet>";

    const stylesXml =
      '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
      '<numFmts count="2">' +
      '<numFmt numFmtId="164" formatCode="@"/>' +
      '<numFmt numFmtId="165" formatCode="0.00"/>' +
      "</numFmts>" +
      '<fonts count="6">' +
      '<font><sz val="11"/><color rgb="FF1F2937"/><name val="Arial"/></font>' +
      '<font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Arial"/></font>' +
      '<font><sz val="11"/><color rgb="FF9C0006"/><name val="Arial"/></font>' +
      '<font><sz val="11"/><color rgb="FF006100"/><name val="Arial"/></font>' +
      '<font><sz val="11"/><color rgb="FF9C6500"/><name val="Arial"/></font>' +
      '<font><b/><sz val="13"/><color rgb="FF0F5C4D"/><name val="Arial"/></font>' +
      "</fonts>" +
      '<fills count="7">' +
      '<fill><patternFill patternType="none"/></fill>' +
      '<fill><patternFill patternType="gray125"/></fill>' +
      '<fill><patternFill patternType="solid"><fgColor rgb="FF0F5C4D"/></patternFill></fill>' +
      '<fill><patternFill patternType="solid"><fgColor rgb="FFFFC7CE"/></patternFill></fill>' +
      '<fill><patternFill patternType="solid"><fgColor rgb="FFC6EFCE"/></patternFill></fill>' +
      '<fill><patternFill patternType="solid"><fgColor rgb="FFFFEB9C"/></patternFill></fill>' +
      '<fill><patternFill patternType="solid"><fgColor rgb="FFF3F8F8"/></patternFill></fill>' +
      "</fills>" +
      '<borders count="2">' +
      "<border><left/><right/><top/><bottom/><diagonal/></border>" +
      '<border><left style="thin"><color rgb="FFD2D4CC"/></left><right style="thin"><color rgb="FFD2D4CC"/></right><top style="thin"><color rgb="FFD2D4CC"/></top><bottom style="thin"><color rgb="FFD2D4CC"/></bottom><diagonal/></border>' +
      "</borders>" +
      '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>' +
      '<cellXfs count="11">' +
      '<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>' +
      '<xf numFmtId="164" fontId="1" fillId="2" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1"/>' +
      '<xf numFmtId="164" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyBorder="1"/>' +
      '<xf numFmtId="165" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyBorder="1"/>' +
      '<xf numFmtId="164" fontId="2" fillId="3" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1"/>' +
      '<xf numFmtId="165" fontId="2" fillId="3" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1"/>' +
      '<xf numFmtId="164" fontId="4" fillId="5" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1"/>' +
      '<xf numFmtId="165" fontId="4" fillId="5" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1"/>' +
      '<xf numFmtId="164" fontId="3" fillId="4" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1"/>' +
      '<xf numFmtId="164" fontId="5" fillId="0" borderId="0" xfId="0" applyNumberFormat="1" applyFont="1"/>' +
      '<xf numFmtId="164" fontId="0" fillId="6" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1"/>' +
      "</cellXfs>" +
      '<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>' +
      "</styleSheet>";

    const contentTypesXml =
      '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">' +
      '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>' +
      '<Default Extension="xml" ContentType="application/xml"/>' +
      '<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>' +
      '<Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>' +
      '<Override PartName="/xl/worksheets/sheet2.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>' +
      '<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>' +
      "</Types>";

    const rootRelsXml =
      '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
      '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>' +
      "</Relationships>";

    const workbookXml =
      '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">' +
      "<sheets>" +
      '<sheet name="Summary" sheetId="1" r:id="rId1"/>' +
      '<sheet name="Discrepancies" sheetId="2" r:id="rId2"/>' +
      "</sheets>" +
      "</workbook>";

    const workbookRelsXml =
      '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
      '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>' +
      '<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet2.xml"/>' +
      '<Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>' +
      "</Relationships>";

    return buildStoredZip([
      { name: "[Content_Types].xml", content: contentTypesXml },
      { name: "_rels/.rels", content: rootRelsXml },
      { name: "xl/workbook.xml", content: workbookXml },
      { name: "xl/_rels/workbook.xml.rels", content: workbookRelsXml },
      { name: "xl/styles.xml", content: stylesXml },
      { name: "xl/worksheets/sheet1.xml", content: sheet1Xml },
      { name: "xl/worksheets/sheet2.xml", content: sheet2Xml },
    ]);
  }

  return {
    FREE_MAX_DATA_ROWS,
    STATUS,
    BASE_ALIASES,
    FIELD_LABELS,
    CHANNEL_PRESETS,
    decodeTextBuffer,
    parseCSV,
    parseXlsx,
    parseTabularFile,
    requiredOrderFields,
    requiredFlowFields,
    detectHeaderRow,
    suggestColumnMapping,
    applyRowCap,
    readRowsFromParsed,
    readRows,
    cents,
    signedCents,
    money,
    norm,
    computeFromParsed,
    compute,
    reconcileRows,
    summarizeResults,
    exportReconciliationXlsx,
  };
});
