var Ue=Object.defineProperty;var ke=(e,t,n)=>t in e?Ue(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var se=(e,t,n)=>ke(e,typeof t!="symbol"?t+"":t,n);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))a(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const c of r.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&a(c)}).observe(document,{childList:!0,subtree:!0});function n(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function a(i){if(i.ep)return;i.ep=!0;const r=n(i);fetch(i.href,r)}})();const Oe=new Set(["AED","AFN","ALL","AMD","ANG","AOA","ARS","AUD","AWG","AZN","BAM","BBD","BDT","BGN","BHD","BIF","BMD","BND","BOB","BRL","BSD","BTN","BWP","BYN","BZD","CAD","CDF","CHF","CLP","CNY","COP","CRC","CUC","CUP","CVE","CZK","DJF","DKK","DOP","DZD","EGP","ERN","ETB","EUR","FJD","FKP","GBP","GEL","GHS","GIP","GMD","GNF","GTQ","GYD","HKD","HNL","HRK","HTG","HUF","IDR","ILS","INR","IQD","IRR","ISK","JMD","JOD","JPY","KES","KGS","KHR","KMF","KPW","KRW","KWD","KYD","KZT","LAK","LBP","LKR","LRD","LSL","LYD","MAD","MDL","MGA","MKD","MMK","MNT","MOP","MRU","MUR","MVR","MWK","MXN","MYR","MZN","NAD","NGN","NIO","NOK","NPR","NZD","OMR","PAB","PEN","PGK","PHP","PKR","PLN","PYG","QAR","RON","RSD","RUB","RWF","SAR","SBD","SCR","SDG","SEK","SGD","SHP","SLE","SLL","SOS","SRD","SSP","STN","SVC","SYP","SZL","THB","TJS","TMT","TND","TOP","TRY","TTD","TWD","TZS","UAH","UGX","USD","UYU","UZS","VED","VES","VND","VUV","WST","XAF","XCD","XOF","XPF","YER","ZAR","ZMW","ZWL"]),he=new Set(["AD","AE","AF","AG","AI","AL","AM","AO","AR","AT","AU","AW","AX","AZ","BA","BB","BD","BE","BF","BG","BH","BI","BJ","BL","BM","BN","BO","BQ","BR","BS","BT","BW","BY","BZ","CA","CC","CD","CF","CG","CH","CI","CK","CL","CM","CN","CO","CR","CU","CV","CW","CX","CY","CZ","DE","DJ","DK","DM","DO","DZ","EC","EE","EG","EH","ER","ES","ET","FI","FJ","FK","FM","FO","FR","GA","GB","GD","GE","GF","GG","GH","GI","GL","GM","GN","GP","GQ","GR","GT","GU","GW","GY","HK","HN","HR","HT","HU","ID","IE","IL","IM","IN","IO","IQ","IR","IS","IT","JE","JM","JO","JP","KE","KG","KH","KI","KM","KN","KP","KR","KW","KY","KZ","LA","LB","LC","LI","LK","LR","LS","LT","LU","LV","LY","MA","MC","MD","ME","MF","MG","MH","MK","ML","MM","MN","MO","MP","MQ","MR","MS","MT","MU","MV","MW","MX","MY","MZ","NA","NC","NE","NF","NG","NI","NL","NO","NP","NR","NU","NZ","OM","PA","PE","PF","PG","PH","PK","PL","PM","PN","PR","PS","PT","PW","PY","QA","RE","RO","RS","RU","RW","SA","SB","SC","SD","SE","SG","SH","SI","SJ","SK","SL","SM","SN","SO","SR","SS","ST","SV","SX","SY","SZ","TC","TD","TF","TG","TH","TJ","TK","TL","TM","TN","TO","TR","TT","TV","TW","TZ","UA","UG","UM","US","UY","UZ","VA","VC","VE","VG","VI","VN","VU","WF","WS","XK","YE","YT","ZA","ZM","ZW"]),Xe={AD:24,AE:23,AL:28,AT:20,AZ:28,BA:20,BE:16,BG:22,BH:22,CH:21,CY:28,CZ:24,DE:22,DK:18,EE:20,ES:24,FI:18,FO:18,FR:27,GB:22,GE:22,GI:23,GL:18,GR:27,HR:21,HU:28,IE:22,IL:23,IS:26,IT:27,LI:21,LT:20,LU:20,LV:21,MC:27,MD:24,ME:22,MK:19,MT:31,NL:18,NO:15,PL:28,PT:25,RO:24,RS:22,SE:24,SI:19,SK:24,SM:27,TR:26,UA:29,VA:22};function _(e){if(e==null)return null;const t=String(e).trim();if(!t)return null;const n=/^([+-]?)(\d+)(?:\.(\d+))?$/.exec(t);if(!n)return null;const a=n[1]==="-"?-1n:1n,i=n[2],r=n[3]??"",c=BigInt(i+r);return{value:a*c,scale:r.length}}function R(e){const t=_(e);if(!t)return null;let n;if(t.scale===0)n=t.value*100n;else if(t.scale===1)n=t.value*10n;else if(t.scale===2)n=t.value;else{const i=10n**BigInt(t.scale-2);if(t.value%i!==0n)return null;n=t.value/i}const a=Number(n);return Number.isSafeInteger(a)?a:null}function T(e){const t=e<0?"-":"",n=Math.abs(Math.trunc(e)),a=Math.floor(n/100),i=n%100;return`${t}${a}.${String(i).padStart(2,"0")}`}function Ne(e,t){if(t<=0n)throw new Error("Denominator must be positive");const n=e<0n?-1n:1n,i=((e<0n?-e:e)*2n+t)/(2n*t);return n*i}function $e(e,t){const n=_(t);if(!n)return null;const a=BigInt(e)*n.value,i=100n*10n**BigInt(n.scale),r=Ne(a,i),c=Number(r);return Number.isSafeInteger(c)?c:null}function Fe(e,t){const n=_(e),a=_(t);if(!n||!a)return null;const i=n.scale+a.scale,r=n.value*a.value*100n,c=10n**BigInt(i),o=Ne(r,c),d=Number(o);return Number.isSafeInteger(d)?d:null}function J(e){const t=_(e);if(!t)return String(e??"").trim();const n=t.value<0n?"-":"",a=(t.value<0n?-t.value:t.value).toString();if(t.scale===0)return`${n}${a}`;const i=a.padStart(t.scale+1,"0"),r=i.slice(0,i.length-t.scale),c=i.slice(i.length-t.scale).replace(/0+$/,"");return c?`${n}${r}.${c}`:`${n}${r}`}function He(e){const t=e.replace(/\s+/g,"").toUpperCase();if(t.length<15||t.length>34)return{valid:!1,normalized:t,reason:`IBAN length must be 15–34 characters (got ${t.length}).`};if(!/^[A-Z]{2}[0-9]{2}[A-Z0-9]{11,30}$/.test(t))return{valid:!1,normalized:t,reason:"IBAN must start with 2 country letters, 2 check digits, followed by alphanumeric BBAN."};const n=t.slice(0,2),a=Xe[n];if(a!==void 0&&t.length!==a)return{valid:!1,normalized:t,reason:`Country ${n} IBAN must be exactly ${a} characters (got ${t.length}).`};const i=t.slice(4)+t.slice(0,4);let r=0;for(let c=0;c<i.length;c++){const o=i.charCodeAt(c);if(o>=48&&o<=57)r=(r*10+(o-48))%97;else{const d=o-55;r=(r*100+d)%97}}return r!==1?{valid:!1,normalized:t,reason:`ISO 13616 Mod-97 checksum failed (remainder ${r}, expected 1).`}:{valid:!0,normalized:t}}function ce(e,t){const n=e.trim();let a,i,r;const c=/^(\d{4})(\d{2})(\d{2})$/.exec(n),o=/^(\d{4})-(\d{2})-(\d{2})$/.exec(n);if(t==="YYYYMMDD"){if(!c)return{valid:!1,reason:"Expected CII format 102 date (YYYYMMDD)."};a=Number(c[1]),i=Number(c[2]),r=Number(c[3])}else if(t==="YYYY-MM-DD"){if(!o)return{valid:!1,reason:"Expected ISO 8601 date (YYYY-MM-DD)."};a=Number(o[1]),i=Number(o[2]),r=Number(o[3])}else{const v=o??c;if(!v)return{valid:!1,reason:"Expected date in YYYY-MM-DD or YYYYMMDD format."};a=Number(v[1]),i=Number(v[2]),r=Number(v[3])}if(a<1900||a>2199||i<1||i>12||r<1||r>31)return{valid:!1,reason:`Date components out of range (${n}).`};const d=new Date(Date.UTC(a,i-1,r));if(d.getUTCFullYear()!==a||d.getUTCMonth()!==i-1||d.getUTCDate()!==r)return{valid:!1,reason:`Non-existent calendar date (${n}).`};const p=String(a).padStart(4,"0"),g=String(i).padStart(2,"0"),P=String(r).padStart(2,"0");return{valid:!0,normalizedIso:`${p}-${g}-${P}`,normalizedCii102:`${p}${g}${P}`}}class q extends Error{constructor(n,a,i){super(a);se(this,"ruleId");se(this,"detail");this.name="XmlSecurityError",this.ruleId=n,this.detail=i}}class L extends Error{constructor(n,a){super(n);se(this,"position");this.name="XmlParseError",this.position=a}}const Be=5*1024*1024,Ae=64,Ve={amp:"&",lt:"<",gt:">",quot:'"',apos:"'"};function Se(e,t){return e.includes("&")?e.replace(/&([^;\s&<]+);/g,(n,a,i)=>{const r=Ve[a];if(r!==void 0)return r;if(a.startsWith("#x")||a.startsWith("#X")){const c=a.slice(2);if(!/^[0-9a-fA-F]{1,6}$/.test(c))throw new L(`Invalid hexadecimal character reference "&${a};"`,t+i);const o=Number.parseInt(c,16);if(!De(o))throw new L(`Disallowed XML Unicode code point U+${c.toUpperCase()}`,t+i);return String.fromCodePoint(o)}if(a.startsWith("#")){const c=a.slice(1);if(!/^[0-9]{1,7}$/.test(c))throw new L(`Invalid decimal character reference "&${a};"`,t+i);const o=Number.parseInt(c,10);if(!De(o))throw new L(`Disallowed XML Unicode code point #${c}`,t+i);return String.fromCodePoint(o)}throw new q("SEC-XXE-01",`Custom XML entity reference "&${a};" is strictly forbidden.`,`Detected undeclared/custom entity "&${a};" at offset ${t+i}.`)}):e}function De(e){return e===9||e===10||e===13||e>=32&&e<=55295||e>=57344&&e<=65533||e>=65536&&e<=1114111}function Ye(e){if(/<!\s*DOCTYPE\b/i.test(e))throw new q("SEC-XXE-01","XML DOCTYPE declarations are strictly forbidden to prevent XXE and DTD attacks.",'Found forbidden "<!DOCTYPE" construct in XML payload.');if(/<!\s*ENTITY\b/i.test(e))throw new q("SEC-XXE-01","XML ENTITY declarations are strictly forbidden to prevent XXE and Billion Laughs attacks.",'Found forbidden "<!ENTITY" construct in XML payload.');if(/<!\s*(ELEMENT|ATTLIST|NOTATION)\b/i.test(e))throw new q("SEC-XXE-01","Inline DTD declarations (<!ELEMENT / <!ATTLIST / <!NOTATION) are strictly forbidden.","Found forbidden inline DTD declaration in XML payload.")}function _e(e){const t=e.indexOf(":");return t===-1?{prefix:null,localName:e}:{prefix:e.slice(0,t),localName:e.slice(t+1)}}function Ze(e){if(typeof e!="string")throw new L("XML input must be a string.",0);if(e.length>Be)throw new q("SEC-XXE-01",`XML payload exceeds maximum allowed size (${Be} bytes).`,`Received ${e.length} characters.`);const t=e.charCodeAt(0)===65279?e.slice(1):e;if(!t.trim())throw new L("XML input is empty.",0);Ye(t);const n=t.length;let a=0;const i=[];let r=null;const c=o=>o===" "||o==="	"||o==="\r"||o===`
`;for(;a<n;)if(t[a]==="<"){if(t.startsWith("<!--",a)){const f=t.indexOf("-->",a+4);if(f===-1)throw new L("Unterminated XML comment.",a);a=f+3;continue}if(t.startsWith("<?",a)){const f=t.indexOf("?>",a+2);if(f===-1)throw new L("Unterminated XML processing instruction.",a);a=f+2;continue}if(t.startsWith("<![CDATA[",a)){const f=t.indexOf("]]>",a+9);if(f===-1)throw new L("Unterminated CDATA section.",a);i.length>0&&(i[i.length-1].text+=t.slice(a+9,f)),a=f+3;continue}if(t.startsWith("</",a)){const f=a;for(a+=2;a<n&&c(t[a]);)a++;const y=a;for(;a<n&&!c(t[a])&&t[a]!==">";)a++;const b=t.slice(y,a);for(;a<n&&c(t[a]);)a++;if(t[a]!==">")throw new L(`Malformed closing tag "</${b}".`,f);if(a++,i.length===0)throw new L(`Unexpected closing tag "</${b}>" with no matching open element.`,f);const S=i.pop();if(S.rawTag!==b)throw new L(`Mismatched closing tag: expected "</${S.rawTag}>" but found "</${b}>".`,f);continue}if(t.startsWith("<!",a))throw new q("SEC-XXE-01",'Unsupported or forbidden XML markup declaration "<!..." detected.',`Disallowed declaration at offset ${a}.`);const o=a;a++;const d=a;for(;a<n&&!c(t[a])&&t[a]!==">"&&t[a]!=="/";)a++;const p=t.slice(d,a);if(!p||!/^[A-Za-z_][\w.:-]*$/.test(p))throw new L(`Invalid XML tag name "${p}".`,o);const g={};let P=!1;for(;a<n;){for(;a<n&&c(t[a]);)a++;if(a>=n)throw new L(`Unterminated start tag "<${p}".`,o);if(t[a]===">"){a++;break}if(t[a]==="/"&&t[a+1]===">"){P=!0,a+=2;break}const f=a;for(;a<n&&!c(t[a])&&t[a]!=="="&&t[a]!==">"&&t[a]!=="/";)a++;const y=t.slice(f,a);if(!y||!/^[A-Za-z_][\w.:-]*$/.test(y))throw new L(`Invalid attribute name "${y}" on "<${p}>".`,f);for(;a<n&&c(t[a]);)a++;if(t[a]!=="=")throw new L(`Expected "=" after attribute "${y}" on "<${p}>".`,a);for(a++;a<n&&c(t[a]);)a++;const b=t[a];if(b!=='"'&&b!=="'")throw new L(`Expected quoted value for attribute "${y}" on "<${p}>".`,a);a++;const S=a,B=t.indexOf(b,S);if(B===-1)throw new L(`Unterminated attribute value for "${y}" on "<${p}>".`,S);const U=t.slice(S,B);g[y]=Se(U,S),a=B+1}const{prefix:v,localName:x}=_e(p),E={rawTag:p,prefix:v,localName:x,attributes:g,children:[],text:""};if(i.length===0){if(r!==null)throw new L(`Multiple root XML elements detected ("<${p}>").`,o);r=E}else{if(i.length>=Ae)throw new q("SEC-XXE-01",`XML nesting depth exceeds maximum allowed limit (${Ae}).`,`Excessive nesting at "<${p}>".`);i[i.length-1].children.push(E)}P||i.push(E)}else{const o=a,d=t.indexOf("<",a),p=d===-1?n:d,g=t.slice(o,p);if(a=p,i.length>0)i[i.length-1].text+=Se(g,o);else if(g.trim().length>0)throw new L("Unexpected character data outside root XML element.",o)}if(i.length>0){const o=i[i.length-1];throw new L(`Unclosed XML element "<${o.rawTag}>".`,n)}if(!r)throw new L("No root XML element found.",0);return r}function A(e,t){if(e)return e.children.find(n=>n.localName===t)}function Y(e,t){return e?e.children.filter(n=>n.localName===t):[]}function Q(e,t){let n=e??void 0;for(const a of t)if(n=A(n,a),!n)return;return n}function l(e,t){const n=Q(e,t);if(!n)return;const a=n.text.trim();return a.length>0?a:void 0}function C(e){if(e==null)return"";const t=String(e);let n="";for(let a=0;a<t.length;a++){const i=t[a],r=t.charCodeAt(a);if(!(r<32&&r!==9&&r!==10&&r!==13))switch(i){case"&":n+="&amp;";break;case"<":n+="&lt;";break;case">":n+="&gt;";break;case'"':n+="&quot;";break;case"'":n+="&apos;";break;default:n+=i}}return n}function Ke(e){switch(e.localName){case"CrossIndustryInvoice":return"CII";case"Invoice":return"UBL_INVOICE";case"CreditNote":return"UBL_CREDIT_NOTE";default:return"UNKNOWN"}}function Le(e,t){if(!e)return"UNKNOWN";const n=e.toLowerCase();return n.includes("xrechnung")?"XRECHNUNG":n.includes("peppol")?"PEPPOL_BIS_3":n.includes("extended")&&(n.includes("zugferd")||n.includes("factur-x"))?"ZUGFERD_EXTENDED":n.includes("factur-x")?"FACTURX_EN16931":n.includes("zugferd")?"ZUGFERD_EN16931":n==="urn:cen.eu:en16931:2017"||n.startsWith("urn:cen.eu:en16931:2017#")?t==="CII"?"ZUGFERD_EN16931":"EN16931":"UNKNOWN"}function Re(e){var g;if(!e)return{};const t=Y(e,"SpecifiedTaxRegistration");let n,a;for(const P of t){const v=A(P,"ID"),x=v==null?void 0:v.text.trim();if(!x)continue;const E=(g=v==null?void 0:v.attributes.schemeID)==null?void 0:g.toUpperCase();E==="VA"||!E&&!n?n=x:E==="FC"&&(a=x)}const i=A(e,"PostalTradeAddress"),r=A(e,"DefinedTradeContact"),c=Q(e,["URIUniversalCommunication","URIID"]),o=l(r,["PersonName"])??l(r,["DepartmentName"]),d=l(r,["TelephoneUniversalCommunication","CompleteNumber"]),p=l(r,["EmailURIUniversalCommunication","URIID"]);return{name:l(e,["Name"]),vatId:n,taxRegistrationId:a,electronicAddress:(c==null?void 0:c.text.trim())||void 0,electronicAddressScheme:c==null?void 0:c.attributes.schemeID,street:l(i,["LineOne"]),city:l(i,["CityName"]),postalCode:l(i,["PostcodeCode"]),countryCode:l(i,["CountryID"]),contact:o||d||p?{name:o,phone:d,email:p}:void 0}}function ze(e){const t=A(e,"ExchangedDocumentContext"),n=A(e,"ExchangedDocument"),a=A(e,"SupplyChainTradeTransaction"),i=A(a,"ApplicableHeaderTradeAgreement"),r=A(a,"ApplicableHeaderTradeSettlement"),c=l(t,["GuidelineSpecifiedDocumentContextParameter","ID"]),o=l(t,["BusinessProcessSpecifiedDocumentContextParameter","ID"]),d=Q(n,["IssueDateTime","DateTimeString"]),p=Re(A(i,"SellerTradeParty")),g=Re(A(i,"BuyerTradeParty")),P=A(r,"SpecifiedTradeSettlementPaymentMeans"),v=A(r,"SpecifiedTradePaymentTerms"),x=Q(v,["DueDateDateTime","DateTimeString"]),E={meansCode:l(P,["TypeCode"]),iban:l(P,["PayeePartyCreditorFinancialAccount","IBANID"]),bic:l(P,["PayeeSpecifiedCreditorFinancialInstitution","BICID"]),paymentTerms:l(v,["Description"]),dueDate:(x==null?void 0:x.text.trim())||void 0,dueDateFormat:x==null?void 0:x.attributes.format},f=Y(r,"ApplicableTradeTax").map(h=>{const $=l(h,["BasisAmount"]),O=l(h,["CalculatedAmount"]);return{categoryCode:l(h,["CategoryCode"]),ratePercent:l(h,["RateApplicablePercent"]),basisAmountRaw:$,basisAmountCents:R($),taxAmountRaw:O,taxAmountCents:R(O),exemptionReasonCode:l(h,["ExemptionReasonCode"]),exemptionReason:l(h,["ExemptionReason"])}}),y=Y(r,"SpecifiedTradeAllowanceCharge").map(h=>{var K;const $=(K=l(h,["ChargeIndicator","Indicator"]))==null?void 0:K.toLowerCase(),O=l(h,["ActualAmount"]),Z=A(h,"CategoryTradeTax");return{isCharge:$==="true",amountRaw:O,amountCents:R(O),taxCategoryCode:l(Z,["CategoryCode"]),taxRatePercent:l(Z,["RateApplicablePercent"]),reason:l(h,["Reason"])}}),b=l(r,["InvoiceCurrencyCode"]),S=A(r,"SpecifiedTradeSettlementHeaderMonetarySummation"),B=Y(S,"TaxTotalAmount"),U=B.find(h=>!h.attributes.currencyID||h.attributes.currencyID===b)??B[0],X=l(S,["LineTotalAmount"]),D=l(S,["AllowanceTotalAmount"]),I=l(S,["ChargeTotalAmount"]),F=l(S,["TaxBasisTotalAmount"]),V=(U==null?void 0:U.text.trim())||void 0,ee=l(S,["GrandTotalAmount"]),W=l(S,["TotalPrepaidAmount"]),te=l(S,["RoundingAmount"]),w=l(S,["DuePayableAmount"]),M=Y(a,"IncludedSupplyChainTradeLineItem").map(h=>{const $=Q(h,["SpecifiedLineTradeDelivery","BilledQuantity"]),O=A(h,"SpecifiedLineTradeSettlement"),Z=A(O,"ApplicableTradeTax"),K=l(O,["SpecifiedTradeSettlementLineMonetarySummation","LineTotalAmount"]);return{id:l(h,["AssociatedDocumentLineDocument","LineID"]),name:l(h,["SpecifiedTradeProduct","Name"]),quantityRaw:($==null?void 0:$.text.trim())||void 0,unitCode:$==null?void 0:$.attributes.unitCode,netPriceRaw:l(h,["SpecifiedLineTradeAgreement","NetPriceProductTradePrice","ChargeAmount"]),lineNetAmountRaw:K,lineNetAmountCents:R(K),taxCategoryCode:l(Z,["CategoryCode"]),taxRatePercent:l(Z,["RateApplicablePercent"])}});return{syntax:"CII",profile:Le(c,"CII"),specificationId:c,businessProcessId:o,invoiceNumber:l(n,["ID"]),issueDate:(d==null?void 0:d.text.trim())||void 0,issueDateFormat:d==null?void 0:d.attributes.format,typeCode:l(n,["TypeCode"]),currencyCode:b,buyerReference:l(i,["BuyerReference"]),seller:p,buyer:g,payment:E,totals:{lineExtensionAmountRaw:X,lineExtensionAmountCents:R(X),allowanceTotalAmountRaw:D,allowanceTotalAmountCents:R(D),chargeTotalAmountRaw:I,chargeTotalAmountCents:R(I),taxBasisTotalAmountRaw:F,taxBasisTotalAmountCents:R(F),taxTotalAmountRaw:V,taxTotalAmountCents:R(V),taxTotalCurrency:U==null?void 0:U.attributes.currencyID,grandTotalAmountRaw:ee,grandTotalAmountCents:R(ee),prepaidAmountRaw:W,prepaidAmountCents:R(W),roundingAmountRaw:te,roundingAmountCents:R(te),duePayableAmountRaw:w,duePayableAmountCents:R(w)},taxBreakdowns:f,allowancesCharges:y,lines:M}}function Pe(e){var P;if(!e)return{};const t=l(e,["PartyLegalEntity","RegistrationName"])??l(e,["PartyName","Name"]),n=Y(e,"PartyTaxScheme");let a,i;for(const v of n){const x=l(v,["CompanyID"]),E=(P=l(v,["TaxScheme","ID"]))==null?void 0:P.toUpperCase();x&&(E==="VAT"?a=x:i||(i=x))}const r=A(e,"PostalAddress"),c=A(e,"Contact"),o=A(e,"EndpointID"),d=l(c,["Name"]),p=l(c,["Telephone"]),g=l(c,["ElectronicMail"]);return{name:t,vatId:a,taxRegistrationId:i,electronicAddress:(o==null?void 0:o.text.trim())||void 0,electronicAddressScheme:o==null?void 0:o.attributes.schemeID,street:l(r,["StreetName"]),city:l(r,["CityName"]),postalCode:l(r,["PostalZone"]),countryCode:l(r,["Country","IdentificationCode"]),contact:d||p||g?{name:d,phone:p,email:g}:void 0}}function qe(e,t){const n=l(e,["CustomizationID"]),a=l(e,["ProfileID"]),i=l(e,["DocumentCurrencyCode"]),r=t==="UBL_CREDIT_NOTE"?l(e,["CreditNoteTypeCode"]):l(e,["InvoiceTypeCode"]),c=Pe(Q(e,["AccountingSupplierParty","Party"])),o=Pe(Q(e,["AccountingCustomerParty","Party"])),d=A(e,"PaymentMeans"),p=A(e,"PaymentTerms"),g={meansCode:l(d,["PaymentMeansCode"]),iban:l(d,["PayeeFinancialAccount","ID"]),bic:l(d,["PayeeFinancialAccount","FinancialInstitutionBranch","ID"]),paymentTerms:l(p,["Note"]),dueDate:l(e,["DueDate"]),dueDateFormat:"YYYY-MM-DD"},P=Y(e,"TaxTotal"),v=P.find(w=>{const M=A(w,"TaxAmount");return!(M!=null&&M.attributes.currencyID)||M.attributes.currencyID===i})??P[0],x=A(v,"TaxAmount"),E=(x==null?void 0:x.text.trim())||void 0,f=Y(v,"TaxSubtotal").map(w=>{const M=A(w,"TaxCategory"),h=l(w,["TaxableAmount"]),$=l(w,["TaxAmount"]);return{categoryCode:l(M,["ID"]),ratePercent:l(M,["Percent"]),basisAmountRaw:h,basisAmountCents:R(h),taxAmountRaw:$,taxAmountCents:R($),exemptionReasonCode:l(M,["TaxExemptionReasonCode"]),exemptionReason:l(M,["TaxExemptionReason"])}}),y=Y(e,"AllowanceCharge").map(w=>{var O;const M=(O=l(w,["ChargeIndicator"]))==null?void 0:O.toLowerCase(),h=l(w,["Amount"]),$=A(w,"TaxCategory");return{isCharge:M==="true",amountRaw:h,amountCents:R(h),taxCategoryCode:l($,["ID"]),taxRatePercent:l($,["Percent"]),reason:l(w,["AllowanceChargeReason"])}}),b=A(e,"LegalMonetaryTotal"),S=l(b,["LineExtensionAmount"]),B=l(b,["AllowanceTotalAmount"]),U=l(b,["ChargeTotalAmount"]),X=l(b,["TaxExclusiveAmount"]),D=l(b,["TaxInclusiveAmount"]),I=l(b,["PrepaidAmount"]),F=l(b,["PayableRoundingAmount"]),V=l(b,["PayableAmount"]),ee=t==="UBL_CREDIT_NOTE"?"CreditNoteLine":"InvoiceLine",W=t==="UBL_CREDIT_NOTE"?"CreditedQuantity":"InvoicedQuantity",te=Y(e,ee).map(w=>{const M=A(w,W),h=A(w,"Item"),$=A(h,"ClassifiedTaxCategory"),O=l(w,["LineExtensionAmount"]);return{id:l(w,["ID"]),name:l(h,["Name"]),quantityRaw:(M==null?void 0:M.text.trim())||void 0,unitCode:M==null?void 0:M.attributes.unitCode,netPriceRaw:l(w,["Price","PriceAmount"]),lineNetAmountRaw:O,lineNetAmountCents:R(O),taxCategoryCode:l($,["ID"]),taxRatePercent:l($,["Percent"])}});return{syntax:t,profile:Le(n,t),specificationId:n,businessProcessId:a,invoiceNumber:l(e,["ID"]),issueDate:l(e,["IssueDate"]),issueDateFormat:"YYYY-MM-DD",typeCode:r,currencyCode:i,buyerReference:l(e,["BuyerReference"]),seller:c,buyer:o,payment:g,totals:{lineExtensionAmountRaw:S,lineExtensionAmountCents:R(S),allowanceTotalAmountRaw:B,allowanceTotalAmountCents:R(B),chargeTotalAmountRaw:U,chargeTotalAmountCents:R(U),taxBasisTotalAmountRaw:X,taxBasisTotalAmountCents:R(X),taxTotalAmountRaw:E,taxTotalAmountCents:R(E),taxTotalCurrency:x==null?void 0:x.attributes.currencyID,grandTotalAmountRaw:D,grandTotalAmountCents:R(D),prepaidAmountRaw:I,prepaidAmountCents:R(I),roundingAmountRaw:F,roundingAmountCents:R(F),duePayableAmountRaw:V,duePayableAmountCents:R(V)},taxBreakdowns:f,allowancesCharges:y,lines:te}}function We(e){const t=Ke(e);return t==="CII"?ze(e):t==="UBL_INVOICE"||t==="UBL_CREDIT_NOTE"?qe(e,t):{syntax:"UNKNOWN",profile:"UNKNOWN",seller:{},buyer:{},payment:{},totals:{lineExtensionAmountCents:null,allowanceTotalAmountCents:null,chargeTotalAmountCents:null,taxBasisTotalAmountCents:null,taxTotalAmountCents:null,grandTotalAmountCents:null,prepaidAmountCents:null,roundingAmountCents:null,duePayableAmountCents:null},taxBreakdowns:[],allowancesCharges:[],lines:[]}}const le=[{ruleId:"SEC-XXE-01",title:"XML External Entity (XXE) & DTD Prohibition",standard:"Security",category:"security",btTerms:["XML"],defaultSeverity:"error",description:"Rejects <!DOCTYPE>, <!ENTITY>, inline DTD declarations, and undeclared custom entity references to prevent XXE file disclosure and Billion Laughs DoS attacks.",fixGuidance:"Remove all <!DOCTYPE ...> and <!ENTITY ...> declarations and replace any custom entities with literal UTF-8 text or standard XML entities (&amp;, &lt;, &gt;, &quot;, &apos;)."},{ruleId:"XML-01",title:"Well-Formed XML & Recognized EN 16931 Root Element",standard:"EN 16931",category:"format",btTerms:["SYNTAX"],defaultSeverity:"error",description:"Document must be well-formed XML with root local name CrossIndustryInvoice (UN/CEFACT CII), Invoice (OASIS UBL 2.1), or CreditNote (OASIS UBL 2.1).",fixGuidance:"Ensure valid XML syntax and use rsm:CrossIndustryInvoice (ZUGFeRD / Factur-X) or ubl:Invoice / cn:CreditNote (XRechnung UBL / Peppol BIS 3.0)."},{ruleId:"BR-01",title:"Specification Identifier Mandatory",standard:"EN 16931",category:"mandatory",btTerms:["BT-24"],defaultSeverity:"error",description:"An Invoice shall have a Specification identifier (BT-24) declaring the EN 16931 or CIUS profile.",fixGuidance:"Set BT-24 to urn:cen.eu:en16931:2017 (ZUGFeRD 2.3 / Factur-X 1.07 EN16931) or urn:cen.eu:en16931:2017#compliant#urn:xeinkauf.de:kosit:xrechnung_3.0 (XRechnung 3.0).",ciiPath:"ExchangedDocumentContext/GuidelineSpecifiedDocumentContextParameter/ID",ublPath:"CustomizationID"},{ruleId:"BR-02",title:"Invoice Number Mandatory",standard:"EN 16931",category:"mandatory",btTerms:["BT-1"],defaultSeverity:"error",description:"An Invoice shall have an Invoice number (BT-1) uniquely identifying the invoice.",fixGuidance:'Populate a non-empty invoice identifier in BT-1 (e.g. "RE-2026-0001").',ciiPath:"ExchangedDocument/ID",ublPath:"ID"},{ruleId:"BR-03",title:"Invoice Issue Date Mandatory",standard:"EN 16931",category:"mandatory",btTerms:["BT-2"],defaultSeverity:"error",description:"An Invoice shall have an Invoice issue date (BT-2).",fixGuidance:'Provide a valid issue date in BT-2 (YYYYMMDD with format="102" in CII, or YYYY-MM-DD in UBL).',ciiPath:"ExchangedDocument/IssueDateTime/DateTimeString",ublPath:"IssueDate"},{ruleId:"BR-03-FMT",title:"Valid Calendar Date Format",standard:"ISO / Format",category:"format",btTerms:["BT-2","BT-9"],defaultSeverity:"error",description:'Dates must match syntax formatting (CII format="102" YYYYMMDD; UBL YYYY-MM-DD) and represent real calendar dates.',fixGuidance:'Use YYYYMMDD with attribute format="102" in CII or ISO YYYY-MM-DD in UBL, and verify valid month/day.'},{ruleId:"BR-04",title:"Invoice Type Code Mandatory & Valid UNTDID 1001",standard:"EN 16931",category:"mandatory",btTerms:["BT-3"],defaultSeverity:"error",description:"An Invoice shall have an Invoice type code (BT-3) from the EN 16931 subset of UNTDID 1001 (e.g. 380 Commercial Invoice, 381 Credit Note, 384 Corrected Invoice, 389 Self-billed Invoice).",fixGuidance:"Set BT-3 to a valid UNTDID 1001 code such as 380 (Commercial Invoice) or 381 (Credit Note).",ciiPath:"ExchangedDocument/TypeCode",ublPath:"InvoiceTypeCode | CreditNoteTypeCode"},{ruleId:"BR-05",title:"Invoice Currency Code Mandatory & Valid ISO 4217",standard:"EN 16931",category:"mandatory",btTerms:["BT-5"],defaultSeverity:"error",description:"An Invoice shall have an Invoice currency code (BT-5) conforming to ISO 4217 3-letter currency codes.",fixGuidance:"Set BT-5 to a valid 3-letter uppercase ISO 4217 code such as EUR, CHF, GBP, or USD.",ciiPath:"SupplyChainTradeTransaction/ApplicableHeaderTradeSettlement/InvoiceCurrencyCode",ublPath:"DocumentCurrencyCode"},{ruleId:"BR-06",title:"Seller Name Mandatory",standard:"EN 16931",category:"mandatory",btTerms:["BT-27"],defaultSeverity:"error",description:"An Invoice shall contain the Seller name (BT-27).",fixGuidance:"Populate SellerTradeParty/Name (CII) or AccountingSupplierParty/Party/PartyLegalEntity/RegistrationName (UBL).",ciiPath:"ApplicableHeaderTradeAgreement/SellerTradeParty/Name",ublPath:"AccountingSupplierParty/Party/PartyLegalEntity/RegistrationName"},{ruleId:"BR-07",title:"Buyer Name Mandatory",standard:"EN 16931",category:"mandatory",btTerms:["BT-44"],defaultSeverity:"error",description:"An Invoice shall contain the Buyer name (BT-44).",fixGuidance:"Populate BuyerTradeParty/Name (CII) or AccountingCustomerParty/Party/PartyLegalEntity/RegistrationName (UBL).",ciiPath:"ApplicableHeaderTradeAgreement/BuyerTradeParty/Name",ublPath:"AccountingCustomerParty/Party/PartyLegalEntity/RegistrationName"},{ruleId:"BR-08",title:"Seller Postal Address Country Mandatory",standard:"EN 16931",category:"mandatory",btTerms:["BG-5","BT-40"],defaultSeverity:"error",description:"An Invoice shall contain the Seller postal address (BG-5) including Seller country code (BT-40).",fixGuidance:"Add an ISO 3166-1 alpha-2 country code (e.g. DE, FR, NL) to the Seller postal address.",ciiPath:"SellerTradeParty/PostalTradeAddress/CountryID",ublPath:"AccountingSupplierParty/Party/PostalAddress/Country/IdentificationCode"},{ruleId:"BR-09",title:"Seller Country Code Valid ISO 3166-1 Alpha-2",standard:"EN 16931",category:"format",btTerms:["BT-40"],defaultSeverity:"error",description:"Seller country code (BT-40) must be a valid 2-letter uppercase ISO 3166-1 alpha-2 country code.",fixGuidance:"Use an official 2-letter ISO country code such as DE, FR, AT, BE, IT, ES, or NL."},{ruleId:"BR-10",title:"Buyer Postal Address Country Mandatory",standard:"EN 16931",category:"mandatory",btTerms:["BG-8","BT-55"],defaultSeverity:"error",description:"An Invoice shall contain the Buyer postal address (BG-8) including Buyer country code (BT-55).",fixGuidance:"Add an ISO 3166-1 alpha-2 country code (e.g. DE, FR) to the Buyer postal address.",ciiPath:"BuyerTradeParty/PostalTradeAddress/CountryID",ublPath:"AccountingCustomerParty/Party/PostalAddress/Country/IdentificationCode"},{ruleId:"BR-11",title:"Buyer Country Code Valid ISO 3166-1 Alpha-2",standard:"EN 16931",category:"format",btTerms:["BT-55"],defaultSeverity:"error",description:"Buyer country code (BT-55) must be a valid 2-letter uppercase ISO 3166-1 alpha-2 country code.",fixGuidance:"Use an official 2-letter ISO country code such as DE, FR, AT, or NL."},{ruleId:"BR-12",title:"Sum of Invoice Line Net Amounts Mandatory",standard:"EN 16931",category:"mandatory",btTerms:["BT-106"],defaultSeverity:"error",description:"An Invoice shall have the Sum of Invoice line net amount (BT-106) with max 2 decimal places.",fixGuidance:"Set BT-106 (LineTotalAmount / LineExtensionAmount) to the exact sum of all line net amounts (BT-131)."},{ruleId:"BR-13",title:"Invoice Total Without VAT Mandatory",standard:"EN 16931",category:"mandatory",btTerms:["BT-109"],defaultSeverity:"error",description:"An Invoice shall have the Invoice total amount without VAT (BT-109) with max 2 decimal places.",fixGuidance:"Set BT-109 (TaxBasisTotalAmount / TaxExclusiveAmount) to BT-106 - BT-107 + BT-108."},{ruleId:"BR-14",title:"Invoice Total With VAT Mandatory",standard:"EN 16931",category:"mandatory",btTerms:["BT-112"],defaultSeverity:"error",description:"An Invoice shall have the Invoice total amount with VAT (BT-112) with max 2 decimal places.",fixGuidance:"Set BT-112 (GrandTotalAmount / TaxInclusiveAmount) to BT-109 + BT-110."},{ruleId:"BR-15",title:"Amount Due for Payment Mandatory",standard:"EN 16931",category:"mandatory",btTerms:["BT-115"],defaultSeverity:"error",description:"An Invoice shall have the Amount due for payment (BT-115) with max 2 decimal places.",fixGuidance:"Set BT-115 (DuePayableAmount / PayableAmount) to BT-112 - BT-113 + BT-114."},{ruleId:"BR-16",title:"At Least One Invoice Line Mandatory",standard:"EN 16931",category:"mandatory",btTerms:["BG-25"],defaultSeverity:"error",description:"An Invoice shall have at least one Invoice line (BG-25).",fixGuidance:"Add at least one IncludedSupplyChainTradeLineItem (CII) or InvoiceLine/CreditNoteLine (UBL)."},{ruleId:"BR-21",title:"Invoice Line Mandatory Fields Completeness",standard:"EN 16931",category:"mandatory",btTerms:["BG-25","BT-126","BT-129","BT-130","BT-131","BT-146","BT-153"],defaultSeverity:"error",description:"Every Invoice line (BG-25) must contain line ID (BT-126), item name (BT-153), invoiced quantity (BT-129) with unit code (BT-130), item net price (BT-146), and line net amount (BT-131).",fixGuidance:"Ensure every line item includes ID, Name, Quantity + unitCode (e.g. C62, HUR, DAY), Net Price, and 2-decimal Line Net Amount."},{ruleId:"BR-CO-10",title:"Sum of Line Net Amounts Equals BT-106",standard:"EN 16931",category:"calculation",btTerms:["BT-106","BT-131"],defaultSeverity:"error",description:"Sum of Invoice line net amount (BT-106) shall equal the exact sum of all Invoice line net amounts (BT-131).",formula:"BT-106 = Σ(BT-131)",fixGuidance:"Recalculate BT-106 in integer cents as the exact sum of every line item BT-131."},{ruleId:"BR-CO-13",title:"Invoice Total Without VAT Reconciliation",standard:"EN 16931",category:"calculation",btTerms:["BT-109","BT-106","BT-107","BT-108"],defaultSeverity:"error",description:"Invoice total amount without VAT (BT-109) shall equal Sum of line net amounts (BT-106) minus document allowances (BT-107) plus document charges (BT-108).",formula:"BT-109 = BT-106 - BT-107 + BT-108",fixGuidance:"Update BT-109 to equal BT-106 - BT-107 + BT-108 (treat omitted BT-107/BT-108 as 0.00)."},{ruleId:"BR-CO-14",title:"Invoice Total VAT Reconciliation",standard:"EN 16931",category:"calculation",btTerms:["BT-110","BT-117"],defaultSeverity:"error",description:"Invoice total VAT amount (BT-110) shall equal the exact sum of all VAT category tax amounts (BT-117) in BG-23.",formula:"BT-110 = Σ(BT-117)",fixGuidance:"Set BT-110 (TaxTotalAmount / TaxAmount) to the exact sum of all BG-23 tax amounts (BT-117)."},{ruleId:"BR-CO-15",title:"Invoice Total With VAT Reconciliation",standard:"EN 16931",category:"calculation",btTerms:["BT-112","BT-109","BT-110"],defaultSeverity:"error",description:"Invoice total amount with VAT (BT-112) shall equal Invoice total without VAT (BT-109) plus Invoice total VAT amount (BT-110).",formula:"BT-112 = BT-109 + BT-110",fixGuidance:"Update BT-112 (GrandTotalAmount / TaxInclusiveAmount) to BT-109 + BT-110."},{ruleId:"BR-CO-16",title:"Amount Due for Payment Reconciliation",standard:"EN 16931",category:"calculation",btTerms:["BT-115","BT-112","BT-113","BT-114"],defaultSeverity:"error",description:"Amount due for payment (BT-115) shall equal Invoice total with VAT (BT-112) minus Paid amount (BT-113) plus Rounding amount (BT-114).",formula:"BT-115 = BT-112 - BT-113 + BT-114",fixGuidance:"Update BT-115 (DuePayableAmount / PayableAmount) to BT-112 - BT-113 + BT-114."},{ruleId:"BR-CO-18",title:"At Least One VAT Breakdown Mandatory",standard:"EN 16931",category:"vat",btTerms:["BG-23"],defaultSeverity:"error",description:"An Invoice shall at least have one VAT breakdown group (BG-23).",fixGuidance:"Add at least one ApplicableTradeTax (CII) or TaxTotal/TaxSubtotal (UBL) summarizing taxable basis and VAT."},{ruleId:"BR-S-08",title:"Standard-Rated VAT Basis & Tax Arithmetic",standard:"EN 16931",category:"vat",btTerms:["BG-23","BT-116","BT-117","BT-118","BT-119"],defaultSeverity:"error",description:'For each standard-rated (category "S") VAT breakdown, rate (BT-119) must be > 0, taxable amount (BT-116) must equal the sum of matching line net amounts plus charges minus allowances, and tax amount (BT-117) must equal round(BT-116 × BT-119 / 100).',formula:"BT-117 = round(BT-116 × BT-119 / 100)",fixGuidance:"Recompute BG-23 BT-116 from line items with the same VAT rate, then compute BT-117 with exact half-away-from-zero cent rounding."},{ruleId:"BR-Z-09",title:"Zero/Exempt/Reverse-Charge VAT Amount Must Be Zero",standard:"EN 16931",category:"vat",btTerms:["BG-23","BT-117","BT-118","BT-119"],defaultSeverity:"error",description:"For VAT categories Z (Zero-rated), E (Exempt), AE (Reverse charge), K (Intra-EU), G (Export), and O (Outside scope), VAT tax amount (BT-117) must be 0.00 and rate (BT-119) must be 0 (or omitted for O).",formula:"BT-117 = 0.00",fixGuidance:"Set BT-117 to 0.00 and BT-119 to 0 for non-standard zero/exempt VAT categories."},{ruleId:"BR-IBAN-01",title:"IBAN Structure & ISO 13616 Mod-97 Checksum",standard:"ISO / Format",category:"format",btTerms:["BT-84"],defaultSeverity:"error",description:"When Payment account identifier IBAN (BT-84) is supplied, it must conform to ISO 13616 country length and pass the Mod-97 checksum (remainder == 1).",formula:"int(rearranged_IBAN) mod 97 = 1",fixGuidance:"Verify the 2 check digits and account digits of the IBAN in BT-84 without typos."},{ruleId:"BR-VAT-01",title:"Seller VAT Identifier Format Check",standard:"ISO / Format",category:"format",btTerms:["BT-31"],defaultSeverity:"warning",description:"When Seller VAT identifier (BT-31) is present, it should start with a 2-letter country prefix followed by 2–12 alphanumeric characters.",fixGuidance:"Format Seller VAT ID with country prefix and no spaces, e.g. DE123456789 or FR12345678901."},{ruleId:"BR-DE-1",title:"German XRechnung Payment Terms or Due Date Mandatory",standard:"XRechnung (BR-DE)",category:"german_xrechnung",btTerms:["BT-20","BT-9"],defaultSeverity:"error",description:"An XRechnung invoice must provide either Payment terms (BT-20) or Payment due date (BT-9) (or payment instruction note).",fixGuidance:'Add Payment terms (BT-20, e.g. "Zahlbar innerhalb von 14 Tagen netto") and/or a Due date (BT-9).'},{ruleId:"BR-DE-2",title:"German XRechnung Seller Contact Details Mandatory",standard:"XRechnung (BR-DE)",category:"german_xrechnung",btTerms:["BG-6","BT-41","BT-42","BT-43"],defaultSeverity:"error",description:"XRechnung requires Seller contact (BG-6) to include all three elements: Contact point name (BT-41), Telephone number (BT-42), and Email address (BT-43).",fixGuidance:"Populate Seller contact Name (BT-41), Telephone (BT-42), and Email (BT-43) inside DefinedTradeContact (CII) or Contact (UBL)."},{ruleId:"BR-DE-15",title:"German XRechnung Buyer Reference / Leitweg-ID Mandatory",standard:"XRechnung (BR-DE)",category:"german_xrechnung",btTerms:["BT-10"],defaultSeverity:"error",description:"XRechnung mandates the Buyer reference (BT-10). For German public-sector (B2G) recipients this must be the official Leitweg-ID.",fixGuidance:'Provide BuyerReference (BT-10), e.g. Leitweg-ID "04011000-12345-03" for German public contracting authorities or an agreed buyer routing reference.'},{ruleId:"BR-DE-17",title:"German XRechnung Allowed Invoice Type Codes",standard:"XRechnung (BR-DE)",category:"german_xrechnung",btTerms:["BT-3"],defaultSeverity:"error",description:"XRechnung restricts Invoice type code (BT-3) to: 326, 380, 384, 389, 381, 875, 876, 877.",fixGuidance:"Set BT-3 to one of the XRechnung-permitted codes (typically 380 for invoice or 381 for credit note)."},{ruleId:"BR-DE-21",title:"German XRechnung Specification Identifier Compliance",standard:"XRechnung (BR-DE)",category:"german_xrechnung",btTerms:["BT-24"],defaultSeverity:"error",description:"Specification identifier (BT-24) must declare an official KoSIT XRechnung 2.x or 3.0 URN.",fixGuidance:'Set BT-24 to "urn:cen.eu:en16931:2017#compliant#urn:xeinkauf.de:kosit:xrechnung_3.0".'},{ruleId:"BR-DE-23-a",title:"German XRechnung SEPA Credit Transfer Requires IBAN",standard:"XRechnung (BR-DE)",category:"german_xrechnung",btTerms:["BT-81","BT-84"],defaultSeverity:"error",description:"When Payment means type code (BT-81) is 30 (Credit transfer) or 58 (SEPA credit transfer), a valid IBAN (BT-84) must be supplied.",fixGuidance:"Add Payee IBAN (BT-84) inside PaymentMeans when BT-81 is 30 or 58."}],je=new Map(le.map(e=>[e.ruleId.toUpperCase(),e]));function Je(e){return je.get(e.trim().toUpperCase())}function Qe(e){if(e.ruleId){const n=Je(e.ruleId);if(n)return[n];const a=e.ruleId.trim().toUpperCase();return le.filter(i=>i.ruleId.toUpperCase().includes(a))}let t=[...le];if(e.category&&e.category!=="all"&&(t=t.filter(n=>n.category===e.category)),e.query&&e.query.trim()){const n=e.query.trim().toLowerCase();t=t.filter(a=>a.ruleId.toLowerCase().includes(n)||a.title.toLowerCase().includes(n)||a.description.toLowerCase().includes(n)||a.btTerms.some(i=>i.toLowerCase().includes(n))||a.fixGuidance.toLowerCase().includes(n))}return t}const et=new Set(["71","80","82","84","102","218","219","326","331","380","381","383","384","386","388","389","393","395","575","623","751","780","817","870","875","876","877"]),tt=new Set(["326","380","384","389","381","875","876","877"]),de=["urn:cen.eu:en16931:2017#compliant#urn:xeinkauf.de:kosit:xrechnung_3.0","urn:cen.eu:en16931:2017#compliant#urn:xoev-de:kosit:standard:xrechnung_2.3","urn:cen.eu:en16931:2017#compliant#urn:xoev-de:kosit:standard:xrechnung_2.2","urn:cen.eu:en16931:2017#compliant#urn:xoev-de:kosit:standard:xrechnung_2.1","urn:cen.eu:en16931:2017#compliant#urn:xoev-de:kosit:standard:xrechnung_2.0","urn:cen.eu:en16931:2017#compliant#urn:xeinkauf.de:kosit:xrechnung_3.0#conformant#urn:xeinkauf.de:kosit:extension:xrechnung_3.0"],at=new Set(["Z","E","AE","K","G","O"]),nt=/^\d{2,12}(-[A-Za-z0-9]{1,30})?(-\d{2})$/;function fe(e,t={}){var o;const n=[];let a=0,i;try{a+=2,i=Ze(e)}catch(d){return d instanceof q?n.push({ruleId:d.ruleId,btTerm:"XML",severity:"error",expected:"No <!DOCTYPE>, <!ENTITY>, inline DTD, or custom entities",actual:d.detail,message:d.message,fixHint:"Remove <!DOCTYPE ...>, <!ENTITY ...>, and any custom entity references from the XML payload.",location:"Document root"}):d instanceof L?n.push({ruleId:"XML-01",btTerm:"SYNTAX",severity:"error",expected:"Well-formed XML document",actual:`Parse error at character offset ${d.position}`,message:d.message,fixHint:"Fix unclosed/mismatched tags, quotes, or illegal XML characters and re-validate.",location:`Offset ${d.position}`}):n.push({ruleId:"XML-01",btTerm:"SYNTAX",severity:"error",expected:"Well-formed XML document",actual:String(d),message:"Unexpected XML parsing failure.",fixHint:"Provide a valid UTF-8 XML invoice string."}),ue(null,n,!1,a)}const r=We(i);if(r.syntax==="UNKNOWN")return n.push({ruleId:"XML-01",btTerm:"SYNTAX",severity:"error",expected:"Root element CrossIndustryInvoice (CII), Invoice (UBL), or CreditNote (UBL)",actual:`<${i.rawTag}>`,message:`Unrecognized e-invoice root element "<${i.rawTag}>".`,fixHint:"Provide an UN/CEFACT CII CrossIndustryInvoice (ZUGFeRD / Factur-X) or OASIS UBL 2.1 Invoice / CreditNote (XRechnung / Peppol BIS 3.0).",location:i.rawTag}),ue(r,n,!1,a);const c=!!t.germanXRechnung||r.profile==="XRECHNUNG"||!!((o=r.specificationId)!=null&&o.toLowerCase().includes("xrechnung"));return a+=rt(r,n),a+=ot(r,n),a+=it(r,n),c&&(a+=st(r,n)),ue(r,n,c,a)}function rt(e,t){let n=0;return n++,e.specificationId||t.push({ruleId:"BR-01",btTerm:"BT-24",severity:"error",expected:"Non-empty EN 16931 specification URN",actual:"(missing)",message:"Specification identifier (BT-24) is missing.",fixHint:e.syntax==="CII"?"Add <ram:ID>urn:cen.eu:en16931:2017</ram:ID> under ExchangedDocumentContext/GuidelineSpecifiedDocumentContextParameter.":"Add <cbc:CustomizationID>urn:cen.eu:en16931:2017</cbc:CustomizationID> directly under the root element."}),n++,e.invoiceNumber||t.push({ruleId:"BR-02",btTerm:"BT-1",severity:"error",expected:"Non-empty invoice number",actual:"(missing)",message:"Invoice number (BT-1) is missing.",fixHint:e.syntax==="CII"?"Add <ram:ID>INV-2026-001</ram:ID> inside ExchangedDocument.":"Add <cbc:ID>INV-2026-001</cbc:ID> inside the root Invoice/CreditNote element."}),n++,e.issueDate||t.push({ruleId:"BR-03",btTerm:"BT-2",severity:"error",expected:e.syntax==="CII"?'YYYYMMDD (format="102")':"YYYY-MM-DD",actual:"(missing)",message:"Invoice issue date (BT-2) is missing.",fixHint:e.syntax==="CII"?'Add <udt:DateTimeString format="102">20260115</udt:DateTimeString> under ExchangedDocument/IssueDateTime.':"Add <cbc:IssueDate>2026-01-15</cbc:IssueDate>."}),n++,e.typeCode?et.has(e.typeCode)||t.push({ruleId:"BR-04",btTerm:"BT-3",severity:"error",expected:"EN 16931 UNTDID 1001 code (380, 381, 384, 389, 326, 386, ...)",actual:e.typeCode,message:`Invoice type code "${e.typeCode}" is not a permitted EN 16931 UNTDID 1001 code.`,fixHint:'Change BT-3 to "380" for a standard commercial invoice or "381" for a credit note.'}):t.push({ruleId:"BR-04",btTerm:"BT-3",severity:"error",expected:"Valid UNTDID 1001 type code (e.g. 380, 381, 384, 389)",actual:"(missing)",message:"Invoice type code (BT-3) is missing.",fixHint:'Set BT-3 to "380" (Commercial Invoice) or "381" (Credit Note).'}),n++,e.currencyCode?Oe.has(e.currencyCode)||t.push({ruleId:"BR-05",btTerm:"BT-5",severity:"error",expected:"Valid uppercase ISO 4217 currency code (e.g. EUR, USD, GBP, CHF)",actual:e.currencyCode,message:`Currency code "${e.currencyCode}" is not a valid ISO 4217 currency.`,fixHint:'Replace BT-5 with a valid uppercase 3-letter ISO 4217 code such as "EUR".'}):t.push({ruleId:"BR-05",btTerm:"BT-5",severity:"error",expected:"Valid 3-letter ISO 4217 currency code (e.g. EUR)",actual:"(missing)",message:"Invoice currency code (BT-5) is missing.",fixHint:'Add an ISO 4217 3-letter currency code such as "EUR".'}),n++,e.seller.name||t.push({ruleId:"BR-06",btTerm:"BT-27",severity:"error",expected:"Non-empty Seller name",actual:"(missing)",message:"Seller name (BT-27) is missing.",fixHint:"Provide Seller legal name in SellerTradeParty/Name (CII) or PartyLegalEntity/RegistrationName (UBL)."}),n++,e.buyer.name||t.push({ruleId:"BR-07",btTerm:"BT-44",severity:"error",expected:"Non-empty Buyer name",actual:"(missing)",message:"Buyer name (BT-44) is missing.",fixHint:"Provide Buyer legal name in BuyerTradeParty/Name (CII) or PartyLegalEntity/RegistrationName (UBL)."}),n+=2,e.seller.countryCode?he.has(e.seller.countryCode)||t.push({ruleId:"BR-09",btTerm:"BT-40",severity:"error",expected:"Valid uppercase ISO 3166-1 alpha-2 code (e.g. DE, FR, NL)",actual:e.seller.countryCode,message:`Seller country code "${e.seller.countryCode}" is not a valid ISO 3166-1 alpha-2 code.`,fixHint:"Replace Seller country code (BT-40) with a valid 2-letter uppercase ISO country code."}):t.push({ruleId:"BR-08",btTerm:"BT-40",severity:"error",expected:"Seller postal address with ISO 3166-1 alpha-2 country code",actual:"(missing)",message:"Seller country code (BT-40) is missing from Seller postal address (BG-5).",fixHint:'Add Seller CountryID / IdentificationCode (e.g. "DE").'}),n+=2,e.buyer.countryCode?he.has(e.buyer.countryCode)||t.push({ruleId:"BR-11",btTerm:"BT-55",severity:"error",expected:"Valid uppercase ISO 3166-1 alpha-2 code (e.g. DE, FR, NL)",actual:e.buyer.countryCode,message:`Buyer country code "${e.buyer.countryCode}" is not a valid ISO 3166-1 alpha-2 code.`,fixHint:"Replace Buyer country code (BT-55) with a valid 2-letter uppercase ISO country code."}):t.push({ruleId:"BR-10",btTerm:"BT-55",severity:"error",expected:"Buyer postal address with ISO 3166-1 alpha-2 country code",actual:"(missing)",message:"Buyer country code (BT-55) is missing from Buyer postal address (BG-8).",fixHint:'Add Buyer CountryID / IdentificationCode (e.g. "DE" or "FR").'}),n+=4,e.totals.lineExtensionAmountCents===null&&t.push({ruleId:"BR-12",btTerm:"BT-106",severity:"error",expected:"Valid monetary amount (max 2 decimals)",actual:e.totals.lineExtensionAmountRaw??"(missing)",message:"Sum of Invoice line net amount (BT-106) is missing or has invalid decimal format.",fixHint:'Provide BT-106 as a 2-decimal number (e.g. "1000.00").'}),e.totals.taxBasisTotalAmountCents===null&&t.push({ruleId:"BR-13",btTerm:"BT-109",severity:"error",expected:"Valid monetary amount (max 2 decimals)",actual:e.totals.taxBasisTotalAmountRaw??"(missing)",message:"Invoice total amount without VAT (BT-109) is missing or has invalid decimal format.",fixHint:"Provide BT-109 as a 2-decimal number equal to BT-106 - BT-107 + BT-108."}),e.totals.grandTotalAmountCents===null&&t.push({ruleId:"BR-14",btTerm:"BT-112",severity:"error",expected:"Valid monetary amount (max 2 decimals)",actual:e.totals.grandTotalAmountRaw??"(missing)",message:"Invoice total amount with VAT (BT-112) is missing or has invalid decimal format.",fixHint:"Provide BT-112 as a 2-decimal number equal to BT-109 + BT-110."}),e.totals.duePayableAmountCents===null&&t.push({ruleId:"BR-15",btTerm:"BT-115",severity:"error",expected:"Valid monetary amount (max 2 decimals)",actual:e.totals.duePayableAmountRaw??"(missing)",message:"Amount due for payment (BT-115) is missing or has invalid decimal format.",fixHint:"Provide BT-115 as a 2-decimal number equal to BT-112 - BT-113 + BT-114."}),n+=2,e.lines.length===0?t.push({ruleId:"BR-16",btTerm:"BG-25",severity:"error",expected:"At least 1 Invoice line (BG-25)",actual:"0 lines",message:"Invoice must contain at least one Invoice line (BG-25).",fixHint:"Add at least one IncludedSupplyChainTradeLineItem (CII) or InvoiceLine (UBL)."}):e.lines.forEach((a,i)=>{const r=`Line #${i+1}${a.id?` (ID ${a.id})`:""}`,c=[];a.id||c.push("BT-126 (Line ID)"),a.name||c.push("BT-153 (Item Name)"),(!a.quantityRaw||!_(a.quantityRaw))&&c.push("BT-129 (Quantity)"),a.unitCode||c.push("BT-130 (Unit Code)"),(!a.netPriceRaw||!_(a.netPriceRaw))&&c.push("BT-146 (Net Price)"),a.lineNetAmountCents===null&&c.push("BT-131 (Line Net Amount)"),c.length>0&&t.push({ruleId:"BR-21",btTerm:"BG-25",severity:"error",expected:"Complete line fields: BT-126, BT-153, BT-129, BT-130, BT-146, BT-131",actual:`Missing/invalid: ${c.join(", ")}`,message:`${r} is missing mandatory EN 16931 fields: ${c.join(", ")}.`,fixHint:`Populate ${c.join(", ")} on ${r}.`,location:r})}),n}function ot(e,t){let n=0;if(n++,e.issueDate){const a=e.syntax==="CII"?"YYYYMMDD":"YYYY-MM-DD",i=ce(e.issueDate,a);i.valid?e.syntax==="CII"&&e.issueDateFormat&&e.issueDateFormat!=="102"&&t.push({ruleId:"BR-03-FMT",btTerm:"BT-2",severity:"error",expected:'format="102"',actual:`format="${e.issueDateFormat}"`,message:`CII IssueDateTime must use format="102" (YYYYMMDD), found format="${e.issueDateFormat}".`,fixHint:'Set attribute format="102" on DateTimeString and use YYYYMMDD.'}):t.push({ruleId:"BR-03-FMT",btTerm:"BT-2",severity:"error",expected:a,actual:e.issueDate,message:`Invalid Invoice issue date "${e.issueDate}": ${i.reason}`,fixHint:e.syntax==="CII"?'Format BT-2 as YYYYMMDD with attribute format="102" (e.g. 20260315).':"Format BT-2 as ISO 8601 YYYY-MM-DD (e.g. 2026-03-15)."})}if(e.payment.dueDate){const a=e.syntax==="CII"?"YYYYMMDD":"YYYY-MM-DD",i=ce(e.payment.dueDate,a);i.valid||t.push({ruleId:"BR-03-FMT",btTerm:"BT-9",severity:"error",expected:a,actual:e.payment.dueDate,message:`Invalid Payment due date "${e.payment.dueDate}": ${i.reason}`,fixHint:`Format BT-9 as a valid calendar date in ${a}.`})}if(n++,e.payment.iban){const a=He(e.payment.iban);a.valid||t.push({ruleId:"BR-IBAN-01",btTerm:"BT-84",severity:"error",expected:"Valid ISO 13616 IBAN with Mod-97 checksum == 1",actual:e.payment.iban,message:`Invalid IBAN "${e.payment.iban}": ${a.reason}`,fixHint:"Verify the 2 check digits and bank account number in BT-84 (e.g. valid DE test IBAN: DE89370400440532013000)."})}if(n++,e.seller.vatId){const a=e.seller.vatId.replace(/\s+/g,"");/^[A-Z]{2}[A-Z0-9]{2,12}$/.test(a)||t.push({ruleId:"BR-VAT-01",btTerm:"BT-31",severity:"warning",expected:"2-letter country prefix + 2–12 uppercase alphanumeric characters (e.g. DE123456789)",actual:e.seller.vatId,message:`Seller VAT ID "${e.seller.vatId}" does not match standard EU VAT ID format.`,fixHint:"Remove spaces/hyphens and include the 2-letter country prefix (e.g. DE123456789)."})}return n}function it(e,t){let n=0;if(n++,e.lines.length>0&&e.lines.every(o=>o.lineNetAmountCents!==null)&&e.totals.lineExtensionAmountCents!==null){const o=e.lines.reduce((d,p)=>d+(p.lineNetAmountCents??0),0);o!==e.totals.lineExtensionAmountCents&&t.push({ruleId:"BR-CO-10",btTerm:"BT-106",severity:"error",expected:T(o),actual:T(e.totals.lineExtensionAmountCents),message:`Sum of Invoice line net amounts (BT-106 = ${T(e.totals.lineExtensionAmountCents)}) does not equal sum of line BT-131 (${T(o)}).`,fixHint:`Change BT-106 (LineTotalAmount / LineExtensionAmount) from ${T(e.totals.lineExtensionAmountCents)} to ${T(o)}.`})}if(n++,e.totals.lineExtensionAmountCents!==null&&e.totals.taxBasisTotalAmountCents!==null){const o=e.totals.allowanceTotalAmountCents??0,d=e.totals.chargeTotalAmountCents??0,p=e.totals.lineExtensionAmountCents-o+d;p!==e.totals.taxBasisTotalAmountCents&&t.push({ruleId:"BR-CO-13",btTerm:"BT-109",severity:"error",expected:T(p),actual:T(e.totals.taxBasisTotalAmountCents),message:`Invoice total without VAT (BT-109 = ${T(e.totals.taxBasisTotalAmountCents)}) does not equal BT-106 (${T(e.totals.lineExtensionAmountCents)}) - BT-107 (${T(o)}) + BT-108 (${T(d)}) = ${T(p)}.`,fixHint:`Change BT-109 (TaxBasisTotalAmount / TaxExclusiveAmount) to ${T(p)}.`})}if(n++,e.taxBreakdowns.length===0&&t.push({ruleId:"BR-CO-18",btTerm:"BG-23",severity:"error",expected:"At least 1 VAT breakdown group (BG-23)",actual:"0 VAT breakdown groups",message:"Invoice must contain at least one VAT breakdown group (BG-23).",fixHint:"Add an ApplicableTradeTax (CII) or TaxTotal/TaxSubtotal (UBL) element."}),n++,e.taxBreakdowns.length>0&&e.taxBreakdowns.every(o=>o.taxAmountCents!==null)){const o=e.taxBreakdowns.reduce((p,g)=>p+(g.taxAmountCents??0),0),d=e.totals.taxTotalAmountCents??0;e.totals.taxTotalAmountCents===null&&o!==0?t.push({ruleId:"BR-CO-14",btTerm:"BT-110",severity:"error",expected:T(o),actual:"(missing)",message:`Invoice total VAT amount (BT-110) is missing but BG-23 tax sum is ${T(o)}.`,fixHint:`Add BT-110 (TaxTotalAmount / TaxAmount) with value ${T(o)}.`}):e.totals.taxTotalAmountCents!==null&&o!==d&&t.push({ruleId:"BR-CO-14",btTerm:"BT-110",severity:"error",expected:T(o),actual:T(d),message:`Invoice total VAT (BT-110 = ${T(d)}) does not equal sum of BG-23 VAT amounts (${T(o)}).`,fixHint:`Change BT-110 (TaxTotalAmount / TaxAmount) from ${T(d)} to ${T(o)}.`})}if(n++,e.totals.taxBasisTotalAmountCents!==null&&e.totals.grandTotalAmountCents!==null){const o=e.totals.taxTotalAmountCents??0,d=e.totals.taxBasisTotalAmountCents+o;d!==e.totals.grandTotalAmountCents&&t.push({ruleId:"BR-CO-15",btTerm:"BT-112",severity:"error",expected:T(d),actual:T(e.totals.grandTotalAmountCents),message:`Invoice total with VAT (BT-112 = ${T(e.totals.grandTotalAmountCents)}) does not equal BT-109 (${T(e.totals.taxBasisTotalAmountCents)}) + BT-110 (${T(o)}) = ${T(d)}.`,fixHint:`Change BT-112 (GrandTotalAmount / TaxInclusiveAmount) from ${T(e.totals.grandTotalAmountCents)} to ${T(d)}.`})}if(n++,e.totals.grandTotalAmountCents!==null&&e.totals.duePayableAmountCents!==null){const o=e.totals.prepaidAmountCents??0,d=e.totals.roundingAmountCents??0,p=e.totals.grandTotalAmountCents-o+d;p!==e.totals.duePayableAmountCents&&t.push({ruleId:"BR-CO-16",btTerm:"BT-115",severity:"error",expected:T(p),actual:T(e.totals.duePayableAmountCents),message:`Amount due for payment (BT-115 = ${T(e.totals.duePayableAmountCents)}) does not equal BT-112 (${T(e.totals.grandTotalAmountCents)}) - BT-113 (${T(o)}) + BT-114 (${T(d)}) = ${T(p)}.`,fixHint:`Change BT-115 (DuePayableAmount / PayableAmount) from ${T(e.totals.duePayableAmountCents)} to ${T(p)}.`})}n+=2;const r=new Map;let c=e.lines.length>0;for(const o of e.lines){if(!o.taxCategoryCode||o.lineNetAmountCents===null){c=!1;break}const d=`${o.taxCategoryCode.toUpperCase()}|${J(o.taxRatePercent??"0")}`;r.set(d,(r.get(d)??0)+o.lineNetAmountCents)}if(c)for(const o of e.allowancesCharges){if(!o.taxCategoryCode||o.amountCents===null){c=!1;break}const d=`${o.taxCategoryCode.toUpperCase()}|${J(o.taxRatePercent??"0")}`,p=o.isCharge?o.amountCents:-o.amountCents;r.set(d,(r.get(d)??0)+p)}return e.taxBreakdowns.forEach((o,d)=>{var P;const p=`BG-23 #${d+1} (${o.categoryCode??"?"} @ ${o.ratePercent??"?"}%)`,g=(P=o.categoryCode)==null?void 0:P.toUpperCase();if(g==="S"){const v=_(o.ratePercent);if((!v||v.value<=0n)&&t.push({ruleId:"BR-S-08",btTerm:"BT-119",severity:"error",expected:'VAT rate > 0 for standard-rated category "S"',actual:o.ratePercent??"(missing)",message:`${p}: Standard-rated VAT breakdown (category "S") must have a positive VAT rate (BT-119 > 0).`,fixHint:"Set BT-119 to the applicable positive VAT rate (e.g. 19 or 7) or switch category to Z/E/AE if 0%.",location:p}),o.basisAmountCents===null||o.taxAmountCents===null){t.push({ruleId:"BR-S-08",btTerm:"BG-23",severity:"error",expected:"Valid 2-decimal BT-116 (basis) and BT-117 (tax amount)",actual:`BT-116=${o.basisAmountRaw??"(missing)"}, BT-117=${o.taxAmountRaw??"(missing)"}`,message:`${p}: Missing or invalid monetary value for BT-116 or BT-117.`,fixHint:"Provide 2-decimal amounts for BasisAmount/TaxableAmount and CalculatedAmount/TaxAmount.",location:p});return}if(c&&o.ratePercent!==void 0){const x=`S|${J(o.ratePercent)}`,E=r.get(x)??0;E!==o.basisAmountCents&&t.push({ruleId:"BR-S-08",btTerm:"BT-116",severity:"error",expected:T(E),actual:T(o.basisAmountCents),message:`${p}: Taxable basis (BT-116 = ${T(o.basisAmountCents)}) does not match sum of category S @ ${J(o.ratePercent)}% lines & document adjustments (${T(E)}).`,fixHint:`Update BT-116 for S @ ${J(o.ratePercent)}% from ${T(o.basisAmountCents)} to ${T(E)}.`,location:p})}if(v&&v.value>0n&&o.ratePercent!==void 0){const x=$e(o.basisAmountCents,o.ratePercent);x!==null&&x!==o.taxAmountCents&&t.push({ruleId:"BR-S-08",btTerm:"BT-117",severity:"error",expected:T(x),actual:T(o.taxAmountCents),message:`${p}: VAT amount (BT-117 = ${T(o.taxAmountCents)}) does not equal round(${T(o.basisAmountCents)} × ${o.ratePercent}% ) = ${T(x)}.`,fixHint:`Change BT-117 from ${T(o.taxAmountCents)} to ${T(x)} and update BT-110 / BT-112 / BT-115 accordingly.`,location:p})}}else if(g&&at.has(g)&&(o.taxAmountCents!==null&&o.taxAmountCents!==0&&t.push({ruleId:"BR-Z-09",btTerm:"BT-117",severity:"error",expected:"0.00",actual:T(o.taxAmountCents),message:`${p}: VAT category "${g}" must have a VAT amount (BT-117) of 0.00.`,fixHint:`Set BT-117 to 0.00 for VAT category "${g}".`,location:p}),o.ratePercent!==void 0)){const v=_(o.ratePercent);v&&v.value!==0n&&t.push({ruleId:"BR-Z-09",btTerm:"BT-119",severity:"error",expected:"0",actual:o.ratePercent,message:`${p}: VAT category "${g}" must have a VAT rate (BT-119) of 0%.`,fixHint:`Set BT-119 to 0 for VAT category "${g}".`,location:p})}}),n}function st(e,t){var i,r,c;let n=0;n++,!e.payment.paymentTerms&&!e.payment.dueDate&&t.push({ruleId:"BR-DE-1",btTerm:"BT-20 / BT-9",severity:"error",expected:"Payment terms (BT-20) or Payment due date (BT-9)",actual:"(both missing)",message:"German XRechnung requires Payment terms (BT-20) or Payment due date (BT-9).",fixHint:"Add <ram:Description>Zahlbar innerhalb von 14 Tagen</ram:Description> (CII) or <cbc:DueDate> / <cac:PaymentTerms><cbc:Note> (UBL)."}),n++;const a=[];return(i=e.seller.contact)!=null&&i.name||a.push("BT-41 (Contact Name)"),(r=e.seller.contact)!=null&&r.phone||a.push("BT-42 (Telephone)"),(c=e.seller.contact)!=null&&c.email||a.push("BT-43 (Email)"),a.length>0&&t.push({ruleId:"BR-DE-2",btTerm:"BG-6",severity:"error",expected:"Seller contact Name (BT-41), Telephone (BT-42), and Email (BT-43)",actual:`Missing: ${a.join(", ")}`,message:`German XRechnung requires complete Seller contact details (BG-6). Missing: ${a.join(", ")}.`,fixHint:`Add ${a.join(", ")} under SellerTradeParty/DefinedTradeContact (CII) or AccountingSupplierParty/Party/Contact (UBL).`}),n++,e.buyerReference?nt.test(e.buyerReference)||t.push({ruleId:"BR-DE-15",btTerm:"BT-10",severity:"warning",expected:"German B2G Leitweg-ID format (e.g. 04011000-12345-03) if billing public authorities",actual:e.buyerReference,message:`BuyerReference "${e.buyerReference}" is present (valid for B2B), but does not match German public-sector Leitweg-ID syntax.`,fixHint:"If invoicing a German public authority (B2G), request their official Leitweg-ID (format: <Grobadressierung>-<Feinadressierung>-<Prüfziffer>)."}):t.push({ruleId:"BR-DE-15",btTerm:"BT-10",severity:"error",expected:"Non-empty BuyerReference / Leitweg-ID (e.g. 04011000-12345-03)",actual:"(missing)",message:"German XRechnung requires Buyer reference / Leitweg-ID (BT-10).",fixHint:e.syntax==="CII"?"Add <ram:BuyerReference>04011000-12345-03</ram:BuyerReference> under ApplicableHeaderTradeAgreement.":"Add <cbc:BuyerReference>04011000-12345-03</cbc:BuyerReference> at the invoice root."}),n++,e.typeCode&&!tt.has(e.typeCode)&&t.push({ruleId:"BR-DE-17",btTerm:"BT-3",severity:"error",expected:"One of: 326, 380, 381, 384, 389, 875, 876, 877",actual:e.typeCode,message:`Invoice type code "${e.typeCode}" is not allowed under German XRechnung (BR-DE-17).`,fixHint:"Set BT-3 to 380 (Commercial Invoice) or 381 (Credit Note)."}),n++,e.specificationId&&!de.includes(e.specificationId)&&t.push({ruleId:"BR-DE-21",btTerm:"BT-24",severity:"error",expected:de[0],actual:e.specificationId,message:`Specification identifier "${e.specificationId}" is not an official KoSIT XRechnung 2.x/3.0 URN.`,fixHint:`Set BT-24 to "${de[0]}".`}),n++,(e.payment.meansCode==="30"||e.payment.meansCode==="58")&&!e.payment.iban&&t.push({ruleId:"BR-DE-23-a",btTerm:"BT-84",severity:"error",expected:"Valid Payee IBAN (BT-84) when BT-81 is 30 or 58",actual:"(missing)",message:`Payment means code "${e.payment.meansCode}" (SEPA/Credit transfer) requires Payee IBAN (BT-84) in XRechnung.`,fixHint:"Provide Payee IBAN in BT-84 inside PaymentMeans."}),n}function ue(e,t,n,a){const i=t.filter(c=>c.severity==="error").length,r=t.filter(c=>c.severity==="warning").length;return{valid:i===0,syntax:(e==null?void 0:e.syntax)??"UNKNOWN",profile:(e==null?void 0:e.profile)??"UNKNOWN",germanXRechnungApplied:n,errorCount:i,warningCount:r,rulesEvaluated:a,invoice:e,issues:t}}const ct="urn:cen.eu:en16931:2017",lt="urn:cen.eu:en16931:2017#compliant#urn:xeinkauf.de:kosit:xrechnung_3.0",dt=new Set(["Z","E","AE","K","G","O"]);function we(e){var h,$,O,Z,K,xe,be,Ie;if(!e.lines||e.lines.length===0)throw new Error("At least one invoice line item is required to generate an EN 16931 invoice.");const t=e.profile??"zugferd_en16931",n=t==="xrechnung_3_0"?lt:ct,a=(e.typeCode??"380").trim(),i=(e.currencyCode??"EUR").trim().toUpperCase(),r=ce(e.issueDate,"ANY");if(!r.valid||!r.normalizedCii102)throw new Error(`Invalid issueDate "${e.issueDate}": ${r.reason}`);const c=r.normalizedCii102;let o;if((h=e.payment)!=null&&h.dueDate){const u=ce(e.payment.dueDate,"ANY");if(!u.valid||!u.normalizedCii102)throw new Error(`Invalid payment.dueDate "${e.payment.dueDate}": ${u.reason}`);o=u.normalizedCii102}const d=e.lines.map((u,G)=>{const H=(u.id??String(G+1)).trim(),re=(u.unitCode??"C62").trim(),oe=(u.taxCategoryCode??"S").trim().toUpperCase(),Ge=J(u.taxRatePercent);let ie;if(u.lineNetAmount!==void 0&&String(u.lineNetAmount).trim()!==""?ie=R(u.lineNetAmount):ie=Fe(u.quantity,u.netPrice),ie===null)throw new Error(`Line #${G+1} has invalid quantity, netPrice, or lineNetAmount.`);return{id:H,name:u.name,quantity:String(u.quantity).trim(),unitCode:re,netPrice:String(u.netPrice).trim(),lineNetCents:ie,taxCategoryCode:oe,taxRateKey:Ge}}),p=(e.allowancesCharges??[]).map((u,G)=>{const H=R(u.amount);if(H===null||H<0)throw new Error(`allowancesCharges[${G}] must have a non-negative 2-decimal amount.`);return{isCharge:!!u.isCharge,amountCents:H,taxCategoryCode:(u.taxCategoryCode??"S").trim().toUpperCase(),taxRateKey:J(u.taxRatePercent),reason:u.reason}}),g=d.reduce((u,G)=>u+G.lineNetCents,0),P=p.filter(u=>!u.isCharge).reduce((u,G)=>u+G.amountCents,0),v=p.filter(u=>u.isCharge).reduce((u,G)=>u+G.amountCents,0),x=g-P+v,E=new Map,f=(u,G,H)=>{const re=`${u}|${G}`,oe=E.get(re);oe?oe.basisCents+=H:E.set(re,{categoryCode:u,rateKey:G,basisCents:H})};for(const u of d)f(u.taxCategoryCode,u.taxRateKey,u.lineNetCents);for(const u of p)f(u.taxCategoryCode,u.taxRateKey,u.isCharge?u.amountCents:-u.amountCents);const y=Array.from(E.values()).sort((u,G)=>`${u.categoryCode}|${u.rateKey}`.localeCompare(`${G.categoryCode}|${G.rateKey}`)).map(u=>{let G=0;if(!dt.has(u.categoryCode)){const H=$e(u.basisCents,u.rateKey);if(H===null)throw new Error(`Invalid VAT rate "${u.rateKey}" for category "${u.categoryCode}".`);G=H}return{...u,taxCents:G}}),b=y.reduce((u,G)=>u+G.taxCents,0),S=x+b;let B=0;if(e.prepaidAmount!==void 0&&String(e.prepaidAmount).trim()!==""){const u=R(e.prepaidAmount);if(u===null)throw new Error(`Invalid prepaidAmount "${e.prepaidAmount}".`);B=u}const U=S-B,X=d.map(u=>`    <ram:IncludedSupplyChainTradeLineItem>
      <ram:AssociatedDocumentLineDocument>
        <ram:LineID>${C(u.id)}</ram:LineID>
      </ram:AssociatedDocumentLineDocument>
      <ram:SpecifiedTradeProduct>
        <ram:Name>${C(u.name)}</ram:Name>
      </ram:SpecifiedTradeProduct>
      <ram:SpecifiedLineTradeAgreement>
        <ram:NetPriceProductTradePrice>
          <ram:ChargeAmount>${C(u.netPrice)}</ram:ChargeAmount>
        </ram:NetPriceProductTradePrice>
      </ram:SpecifiedLineTradeAgreement>
      <ram:SpecifiedLineTradeDelivery>
        <ram:BilledQuantity unitCode="${C(u.unitCode)}">${C(u.quantity)}</ram:BilledQuantity>
      </ram:SpecifiedLineTradeDelivery>
      <ram:SpecifiedLineTradeSettlement>
        <ram:ApplicableTradeTax>
          <ram:TypeCode>VAT</ram:TypeCode>
          <ram:CategoryCode>${C(u.taxCategoryCode)}</ram:CategoryCode>
          <ram:RateApplicablePercent>${C(u.taxRateKey)}</ram:RateApplicablePercent>
        </ram:ApplicableTradeTax>
        <ram:SpecifiedTradeSettlementLineMonetarySummation>
          <ram:LineTotalAmount>${T(u.lineNetCents)}</ram:LineTotalAmount>
        </ram:SpecifiedTradeSettlementLineMonetarySummation>
      </ram:SpecifiedLineTradeSettlement>
    </ram:IncludedSupplyChainTradeLineItem>`).join(`
`),D=e.seller.contact&&(e.seller.contact.name||e.seller.contact.phone||e.seller.contact.email)?`
        <ram:DefinedTradeContact>${e.seller.contact.name?`
          <ram:PersonName>${C(e.seller.contact.name)}</ram:PersonName>`:""}${e.seller.contact.phone?`
          <ram:TelephoneUniversalCommunication>
            <ram:CompleteNumber>${C(e.seller.contact.phone)}</ram:CompleteNumber>
          </ram:TelephoneUniversalCommunication>`:""}${e.seller.contact.email?`
          <ram:EmailURIUniversalCommunication>
            <ram:URIID>${C(e.seller.contact.email)}</ram:URIID>
          </ram:EmailURIUniversalCommunication>`:""}
        </ram:DefinedTradeContact>`:"",I=e.seller.electronicAddress?`
        <ram:URIUniversalCommunication>
          <ram:URIID schemeID="${C(e.seller.electronicAddressScheme??"EM")}">${C(e.seller.electronicAddress)}</ram:URIID>
        </ram:URIUniversalCommunication>`:"",F=e.buyer.electronicAddress?`
        <ram:URIUniversalCommunication>
          <ram:URIID schemeID="${C(e.buyer.electronicAddressScheme??"EM")}">${C(e.buyer.electronicAddress)}</ram:URIID>
        </ram:URIUniversalCommunication>`:"",V=($=e.payment)!=null&&$.meansCode||(O=e.payment)!=null&&O.iban?`
      <ram:SpecifiedTradeSettlementPaymentMeans>
        <ram:TypeCode>${C(((Z=e.payment)==null?void 0:Z.meansCode)??"58")}</ram:TypeCode>${(K=e.payment)!=null&&K.iban?`
        <ram:PayeePartyCreditorFinancialAccount>
          <ram:IBANID>${C(e.payment.iban.replace(/\s+/g,"").toUpperCase())}</ram:IBANID>
        </ram:PayeePartyCreditorFinancialAccount>`:""}${(xe=e.payment)!=null&&xe.bic?`
        <ram:PayeeSpecifiedCreditorFinancialInstitution>
          <ram:BICID>${C(e.payment.bic.replace(/\s+/g,"").toUpperCase())}</ram:BICID>
        </ram:PayeeSpecifiedCreditorFinancialInstitution>`:""}
      </ram:SpecifiedTradeSettlementPaymentMeans>`:"",ee=y.map(u=>`      <ram:ApplicableTradeTax>
        <ram:CalculatedAmount>${T(u.taxCents)}</ram:CalculatedAmount>
        <ram:TypeCode>VAT</ram:TypeCode>
        <ram:BasisAmount>${T(u.basisCents)}</ram:BasisAmount>
        <ram:CategoryCode>${C(u.categoryCode)}</ram:CategoryCode>
        <ram:RateApplicablePercent>${C(u.rateKey)}</ram:RateApplicablePercent>
      </ram:ApplicableTradeTax>`).join(`
`),W=p.map(u=>`      <ram:SpecifiedTradeAllowanceCharge>
        <ram:ChargeIndicator>
          <udt:Indicator>${u.isCharge?"true":"false"}</udt:Indicator>
        </ram:ChargeIndicator>
        <ram:ActualAmount>${T(u.amountCents)}</ram:ActualAmount>${u.reason?`
        <ram:Reason>${C(u.reason)}</ram:Reason>`:""}
        <ram:CategoryTradeTax>
          <ram:TypeCode>VAT</ram:TypeCode>
          <ram:CategoryCode>${C(u.taxCategoryCode)}</ram:CategoryCode>
          <ram:RateApplicablePercent>${C(u.taxRateKey)}</ram:RateApplicablePercent>
        </ram:CategoryTradeTax>
      </ram:SpecifiedTradeAllowanceCharge>`).join(`
`),te=(be=e.payment)!=null&&be.paymentTerms||o?`
      <ram:SpecifiedTradePaymentTerms>${(Ie=e.payment)!=null&&Ie.paymentTerms?`
        <ram:Description>${C(e.payment.paymentTerms)}</ram:Description>`:""}${o?`
        <ram:DueDateDateTime>
          <udt:DateTimeString format="102">${o}</udt:DateTimeString>
        </ram:DueDateDateTime>`:""}
      </ram:SpecifiedTradePaymentTerms>`:"",w=`<?xml version="1.0" encoding="UTF-8"?>
<rsm:CrossIndustryInvoice
  xmlns:rsm="urn:un:unece:uncefact:data:standard:CrossIndustryInvoice:100"
  xmlns:qdt="urn:un:unece:uncefact:data:standard:QualifiedDataType:100"
  xmlns:ram="urn:un:unece:uncefact:data:standard:ReusableAggregateBusinessInformationEntity:100"
  xmlns:xs="http://www.w3.org/2001/XMLSchema"
  xmlns:udt="urn:un:unece:uncefact:data:standard:UnqualifiedDataType:100">
  <rsm:ExchangedDocumentContext>${t==="xrechnung_3_0"?`
    <ram:BusinessProcessSpecifiedDocumentContextParameter>
      <ram:ID>urn:fdc:peppol.eu:2017:poacc:billing:01:1.0</ram:ID>
    </ram:BusinessProcessSpecifiedDocumentContextParameter>`:""}
    <ram:GuidelineSpecifiedDocumentContextParameter>
      <ram:ID>${C(n)}</ram:ID>
    </ram:GuidelineSpecifiedDocumentContextParameter>
  </rsm:ExchangedDocumentContext>
  <rsm:ExchangedDocument>
    <ram:ID>${C(e.invoiceNumber)}</ram:ID>
    <ram:TypeCode>${C(a)}</ram:TypeCode>
    <ram:IssueDateTime>
      <udt:DateTimeString format="102">${c}</udt:DateTimeString>
    </ram:IssueDateTime>
  </rsm:ExchangedDocument>
  <rsm:SupplyChainTradeTransaction>
${X}
    <ram:ApplicableHeaderTradeAgreement>${e.buyerReference?`
      <ram:BuyerReference>${C(e.buyerReference)}</ram:BuyerReference>`:""}
      <ram:SellerTradeParty>
        <ram:Name>${C(e.seller.name)}</ram:Name>${D}
        <ram:PostalTradeAddress>${e.seller.postalCode?`
          <ram:PostcodeCode>${C(e.seller.postalCode)}</ram:PostcodeCode>`:""}${e.seller.street?`
          <ram:LineOne>${C(e.seller.street)}</ram:LineOne>`:""}${e.seller.city?`
          <ram:CityName>${C(e.seller.city)}</ram:CityName>`:""}
          <ram:CountryID>${C(e.seller.countryCode.trim().toUpperCase())}</ram:CountryID>
        </ram:PostalTradeAddress>${I}${e.seller.vatId?`
        <ram:SpecifiedTaxRegistration>
          <ram:ID schemeID="VA">${C(e.seller.vatId.replace(/\s+/g,""))}</ram:ID>
        </ram:SpecifiedTaxRegistration>`:""}
      </ram:SellerTradeParty>
      <ram:BuyerTradeParty>
        <ram:Name>${C(e.buyer.name)}</ram:Name>
        <ram:PostalTradeAddress>${e.buyer.postalCode?`
          <ram:PostcodeCode>${C(e.buyer.postalCode)}</ram:PostcodeCode>`:""}${e.buyer.street?`
          <ram:LineOne>${C(e.buyer.street)}</ram:LineOne>`:""}${e.buyer.city?`
          <ram:CityName>${C(e.buyer.city)}</ram:CityName>`:""}
          <ram:CountryID>${C(e.buyer.countryCode.trim().toUpperCase())}</ram:CountryID>
        </ram:PostalTradeAddress>${F}${e.buyer.vatId?`
        <ram:SpecifiedTaxRegistration>
          <ram:ID schemeID="VA">${C(e.buyer.vatId.replace(/\s+/g,""))}</ram:ID>
        </ram:SpecifiedTaxRegistration>`:""}
      </ram:BuyerTradeParty>
    </ram:ApplicableHeaderTradeAgreement>
    <ram:ApplicableHeaderTradeDelivery />
    <ram:ApplicableHeaderTradeSettlement>
      <ram:InvoiceCurrencyCode>${C(i)}</ram:InvoiceCurrencyCode>${V}
${ee}${W?`
${W}`:""}${te}
      <ram:SpecifiedTradeSettlementHeaderMonetarySummation>
        <ram:LineTotalAmount>${T(g)}</ram:LineTotalAmount>${v>0?`
        <ram:ChargeTotalAmount>${T(v)}</ram:ChargeTotalAmount>`:""}${P>0?`
        <ram:AllowanceTotalAmount>${T(P)}</ram:AllowanceTotalAmount>`:""}
        <ram:TaxBasisTotalAmount>${T(x)}</ram:TaxBasisTotalAmount>
        <ram:TaxTotalAmount currencyID="${C(i)}">${T(b)}</ram:TaxTotalAmount>
        <ram:GrandTotalAmount>${T(S)}</ram:GrandTotalAmount>${B!==0?`
        <ram:TotalPrepaidAmount>${T(B)}</ram:TotalPrepaidAmount>`:""}
        <ram:DuePayableAmount>${T(U)}</ram:DuePayableAmount>
      </ram:SpecifiedTradeSettlementHeaderMonetarySummation>
    </ram:ApplicableHeaderTradeSettlement>
  </rsm:SupplyChainTradeTransaction>
</rsm:CrossIndustryInvoice>
`,M=fe(w,{germanXRechnung:t==="xrechnung_3_0"});return{xml:w,totals:{lineExtensionAmount:T(g),allowanceTotalAmount:T(P),chargeTotalAmount:T(v),taxBasisTotalAmount:T(x),taxTotalAmount:T(b),grandTotalAmount:T(S),prepaidAmount:T(B),duePayableAmount:T(U)},validation:M}}const Ce=[{id:"valid-zugferd",label:"Valid ZUGFeRD 2.3 (CII)",badge:"PASS · EN 16931",description:"Compliant ZUGFeRD 2.3 / Factur-X 1.07 EN 16931 CII invoice with mixed 19% + 7% VAT breakdown and verified German IBAN.",forceGermanXRechnung:!1,xml:`<?xml version="1.0" encoding="UTF-8"?>
<rsm:CrossIndustryInvoice
  xmlns:rsm="urn:un:unece:uncefact:data:standard:CrossIndustryInvoice:100"
  xmlns:ram="urn:un:unece:uncefact:data:standard:ReusableAggregateBusinessInformationEntity:100"
  xmlns:udt="urn:un:unece:uncefact:data:standard:UnqualifiedDataType:100">
  <rsm:ExchangedDocumentContext>
    <ram:GuidelineSpecifiedDocumentContextParameter>
      <ram:ID>urn:cen.eu:en16931:2017</ram:ID>
    </ram:GuidelineSpecifiedDocumentContextParameter>
  </rsm:ExchangedDocumentContext>
  <rsm:ExchangedDocument>
    <ram:ID>RE-2026-1042</ram:ID>
    <ram:TypeCode>380</ram:TypeCode>
    <ram:IssueDateTime>
      <udt:DateTimeString format="102">20260415</udt:DateTimeString>
    </ram:IssueDateTime>
  </rsm:ExchangedDocument>
  <rsm:SupplyChainTradeTransaction>
    <ram:IncludedSupplyChainTradeLineItem>
      <ram:AssociatedDocumentLineDocument>
        <ram:LineID>1</ram:LineID>
      </ram:AssociatedDocumentLineDocument>
      <ram:SpecifiedTradeProduct>
        <ram:Name>ERP E-Invoicing Integration Consulting</ram:Name>
      </ram:SpecifiedTradeProduct>
      <ram:SpecifiedLineTradeAgreement>
        <ram:NetPriceProductTradePrice>
          <ram:ChargeAmount>150.00</ram:ChargeAmount>
        </ram:NetPriceProductTradePrice>
      </ram:SpecifiedLineTradeAgreement>
      <ram:SpecifiedLineTradeDelivery>
        <ram:BilledQuantity unitCode="HUR">8</ram:BilledQuantity>
      </ram:SpecifiedLineTradeDelivery>
      <ram:SpecifiedLineTradeSettlement>
        <ram:ApplicableTradeTax>
          <ram:TypeCode>VAT</ram:TypeCode>
          <ram:CategoryCode>S</ram:CategoryCode>
          <ram:RateApplicablePercent>19</ram:RateApplicablePercent>
        </ram:ApplicableTradeTax>
        <ram:SpecifiedTradeSettlementLineMonetarySummation>
          <ram:LineTotalAmount>1200.00</ram:LineTotalAmount>
        </ram:SpecifiedTradeSettlementLineMonetarySummation>
      </ram:SpecifiedLineTradeSettlement>
    </ram:IncludedSupplyChainTradeLineItem>
    <ram:IncludedSupplyChainTradeLineItem>
      <ram:AssociatedDocumentLineDocument>
        <ram:LineID>2</ram:LineID>
      </ram:AssociatedDocumentLineDocument>
      <ram:SpecifiedTradeProduct>
        <ram:Name>Printed Compliance Reference Handbook (DE/EN)</ram:Name>
      </ram:SpecifiedTradeProduct>
      <ram:SpecifiedLineTradeAgreement>
        <ram:NetPriceProductTradePrice>
          <ram:ChargeAmount>50.00</ram:ChargeAmount>
        </ram:NetPriceProductTradePrice>
      </ram:SpecifiedLineTradeAgreement>
      <ram:SpecifiedLineTradeDelivery>
        <ram:BilledQuantity unitCode="C62">3</ram:BilledQuantity>
      </ram:SpecifiedLineTradeDelivery>
      <ram:SpecifiedLineTradeSettlement>
        <ram:ApplicableTradeTax>
          <ram:TypeCode>VAT</ram:TypeCode>
          <ram:CategoryCode>S</ram:CategoryCode>
          <ram:RateApplicablePercent>7</ram:RateApplicablePercent>
        </ram:ApplicableTradeTax>
        <ram:SpecifiedTradeSettlementLineMonetarySummation>
          <ram:LineTotalAmount>150.00</ram:LineTotalAmount>
        </ram:SpecifiedTradeSettlementLineMonetarySummation>
      </ram:SpecifiedLineTradeSettlement>
    </ram:IncludedSupplyChainTradeLineItem>
    <ram:ApplicableHeaderTradeAgreement>
      <ram:BuyerReference>PO-2026-8812</ram:BuyerReference>
      <ram:SellerTradeParty>
        <ram:Name>RheinWerk Software GmbH</ram:Name>
        <ram:DefinedTradeContact>
          <ram:PersonName>Katrin Lindner</ram:PersonName>
          <ram:TelephoneUniversalCommunication>
            <ram:CompleteNumber>+49 221 9876540</ram:CompleteNumber>
          </ram:TelephoneUniversalCommunication>
          <ram:EmailURIUniversalCommunication>
            <ram:URIID>billing@rheinwerk-software.de</ram:URIID>
          </ram:EmailURIUniversalCommunication>
        </ram:DefinedTradeContact>
        <ram:PostalTradeAddress>
          <ram:PostcodeCode>50667</ram:PostcodeCode>
          <ram:LineOne>Hohe Strasse 42</ram:LineOne>
          <ram:CityName>Koeln</ram:CityName>
          <ram:CountryID>DE</ram:CountryID>
        </ram:PostalTradeAddress>
        <ram:SpecifiedTaxRegistration>
          <ram:ID schemeID="VA">DE298765432</ram:ID>
        </ram:SpecifiedTaxRegistration>
      </ram:SellerTradeParty>
      <ram:BuyerTradeParty>
        <ram:Name>Atelier Nord SAS</ram:Name>
        <ram:PostalTradeAddress>
          <ram:PostcodeCode>75009</ram:PostcodeCode>
          <ram:LineOne>18 Rue Lafayette</ram:LineOne>
          <ram:CityName>Paris</ram:CityName>
          <ram:CountryID>FR</ram:CountryID>
        </ram:PostalTradeAddress>
        <ram:SpecifiedTaxRegistration>
          <ram:ID schemeID="VA">FR40303265045</ram:ID>
        </ram:SpecifiedTaxRegistration>
      </ram:BuyerTradeParty>
    </ram:ApplicableHeaderTradeAgreement>
    <ram:ApplicableHeaderTradeDelivery />
    <ram:ApplicableHeaderTradeSettlement>
      <ram:InvoiceCurrencyCode>EUR</ram:InvoiceCurrencyCode>
      <ram:SpecifiedTradeSettlementPaymentMeans>
        <ram:TypeCode>58</ram:TypeCode>
        <ram:PayeePartyCreditorFinancialAccount>
          <ram:IBANID>DE89370400440532013000</ram:IBANID>
        </ram:PayeePartyCreditorFinancialAccount>
      </ram:SpecifiedTradeSettlementPaymentMeans>
      <ram:ApplicableTradeTax>
        <ram:CalculatedAmount>228.00</ram:CalculatedAmount>
        <ram:TypeCode>VAT</ram:TypeCode>
        <ram:BasisAmount>1200.00</ram:BasisAmount>
        <ram:CategoryCode>S</ram:CategoryCode>
        <ram:RateApplicablePercent>19</ram:RateApplicablePercent>
      </ram:ApplicableTradeTax>
      <ram:ApplicableTradeTax>
        <ram:CalculatedAmount>10.50</ram:CalculatedAmount>
        <ram:TypeCode>VAT</ram:TypeCode>
        <ram:BasisAmount>150.00</ram:BasisAmount>
        <ram:CategoryCode>S</ram:CategoryCode>
        <ram:RateApplicablePercent>7</ram:RateApplicablePercent>
      </ram:ApplicableTradeTax>
      <ram:SpecifiedTradePaymentTerms>
        <ram:Description>Payable within 14 days net without deduction.</ram:Description>
        <ram:DueDateDateTime>
          <udt:DateTimeString format="102">20260429</udt:DateTimeString>
        </ram:DueDateDateTime>
      </ram:SpecifiedTradePaymentTerms>
      <ram:SpecifiedTradeSettlementHeaderMonetarySummation>
        <ram:LineTotalAmount>1350.00</ram:LineTotalAmount>
        <ram:TaxBasisTotalAmount>1350.00</ram:TaxBasisTotalAmount>
        <ram:TaxTotalAmount currencyID="EUR">238.50</ram:TaxTotalAmount>
        <ram:GrandTotalAmount>1588.50</ram:GrandTotalAmount>
        <ram:DuePayableAmount>1588.50</ram:DuePayableAmount>
      </ram:SpecifiedTradeSettlementHeaderMonetarySummation>
    </ram:ApplicableHeaderTradeSettlement>
  </rsm:SupplyChainTradeTransaction>
</rsm:CrossIndustryInvoice>`},{id:"broken-math-tax",label:"Broken VAT & Rounding (CII)",badge:"FAIL · BR-S-08 / BR-CO-15",description:"CII invoice with floating-point VAT rounding drift (BR-S-08), mismatched tax summary (BR-CO-14), and off-by-€0.02 grand total (BR-CO-15).",forceGermanXRechnung:!1,xml:`<?xml version="1.0" encoding="UTF-8"?>
<rsm:CrossIndustryInvoice
  xmlns:rsm="urn:un:unece:uncefact:data:standard:CrossIndustryInvoice:100"
  xmlns:ram="urn:un:unece:uncefact:data:standard:ReusableAggregateBusinessInformationEntity:100"
  xmlns:udt="urn:un:unece:uncefact:data:standard:UnqualifiedDataType:100">
  <rsm:ExchangedDocumentContext>
    <ram:GuidelineSpecifiedDocumentContextParameter>
      <ram:ID>urn:cen.eu:en16931:2017</ram:ID>
    </ram:GuidelineSpecifiedDocumentContextParameter>
  </rsm:ExchangedDocumentContext>
  <rsm:ExchangedDocument>
    <ram:ID>INV-2026-BAD-MATH</ram:ID>
    <ram:TypeCode>380</ram:TypeCode>
    <ram:IssueDateTime>
      <udt:DateTimeString format="102">20260416</udt:DateTimeString>
    </ram:IssueDateTime>
  </rsm:ExchangedDocument>
  <rsm:SupplyChainTradeTransaction>
    <ram:IncludedSupplyChainTradeLineItem>
      <ram:AssociatedDocumentLineDocument>
        <ram:LineID>1</ram:LineID>
      </ram:AssociatedDocumentLineDocument>
      <ram:SpecifiedTradeProduct>
        <ram:Name>Managed Cloud Hosting (Pro Tier)</ram:Name>
      </ram:SpecifiedTradeProduct>
      <ram:SpecifiedLineTradeAgreement>
        <ram:NetPriceProductTradePrice>
          <ram:ChargeAmount>333.33</ram:ChargeAmount>
        </ram:NetPriceProductTradePrice>
      </ram:SpecifiedLineTradeAgreement>
      <ram:SpecifiedLineTradeDelivery>
        <ram:BilledQuantity unitCode="MON">1</ram:BilledQuantity>
      </ram:SpecifiedLineTradeDelivery>
      <ram:SpecifiedLineTradeSettlement>
        <ram:ApplicableTradeTax>
          <ram:TypeCode>VAT</ram:TypeCode>
          <ram:CategoryCode>S</ram:CategoryCode>
          <ram:RateApplicablePercent>19</ram:RateApplicablePercent>
        </ram:ApplicableTradeTax>
        <ram:SpecifiedTradeSettlementLineMonetarySummation>
          <ram:LineTotalAmount>333.33</ram:LineTotalAmount>
        </ram:SpecifiedTradeSettlementLineMonetarySummation>
      </ram:SpecifiedLineTradeSettlement>
    </ram:IncludedSupplyChainTradeLineItem>
    <ram:ApplicableHeaderTradeAgreement>
      <ram:SellerTradeParty>
        <ram:Name>NordCloud Systems GmbH</ram:Name>
        <ram:PostalTradeAddress>
          <ram:PostcodeCode>20095</ram:PostcodeCode>
          <ram:LineOne>Moenckebergstrasse 11</ram:LineOne>
          <ram:CityName>Hamburg</ram:CityName>
          <ram:CountryID>DE</ram:CountryID>
        </ram:PostalTradeAddress>
        <ram:SpecifiedTaxRegistration>
          <ram:ID schemeID="VA">DE311223344</ram:ID>
        </ram:SpecifiedTaxRegistration>
      </ram:SellerTradeParty>
      <ram:BuyerTradeParty>
        <ram:Name>Veloce Logistics GmbH</ram:Name>
        <ram:PostalTradeAddress>
          <ram:PostcodeCode>80331</ram:PostcodeCode>
          <ram:LineOne>Sendlinger Strasse 20</ram:LineOne>
          <ram:CityName>Muenchen</ram:CityName>
          <ram:CountryID>DE</ram:CountryID>
        </ram:PostalTradeAddress>
      </ram:BuyerTradeParty>
    </ram:ApplicableHeaderTradeAgreement>
    <ram:ApplicableHeaderTradeDelivery />
    <ram:ApplicableHeaderTradeSettlement>
      <ram:InvoiceCurrencyCode>EUR</ram:InvoiceCurrencyCode>
      <ram:ApplicableTradeTax>
        <ram:CalculatedAmount>63.35</ram:CalculatedAmount>
        <ram:TypeCode>VAT</ram:TypeCode>
        <ram:BasisAmount>333.33</ram:BasisAmount>
        <ram:CategoryCode>S</ram:CategoryCode>
        <ram:RateApplicablePercent>19</ram:RateApplicablePercent>
      </ram:ApplicableTradeTax>
      <ram:SpecifiedTradeSettlementHeaderMonetarySummation>
        <ram:LineTotalAmount>333.33</ram:LineTotalAmount>
        <ram:TaxBasisTotalAmount>333.33</ram:TaxBasisTotalAmount>
        <ram:TaxTotalAmount currencyID="EUR">63.33</ram:TaxTotalAmount>
        <ram:GrandTotalAmount>396.68</ram:GrandTotalAmount>
        <ram:DuePayableAmount>396.68</ram:DuePayableAmount>
      </ram:SpecifiedTradeSettlementHeaderMonetarySummation>
    </ram:ApplicableHeaderTradeSettlement>
  </rsm:SupplyChainTradeTransaction>
</rsm:CrossIndustryInvoice>`},{id:"broken-xrechnung-de",label:"Broken German XRechnung 3.0 (UBL)",badge:"FAIL · BR-DE-15 / IBAN",description:"German XRechnung 3.0 UBL 2.1 invoice missing Leitweg-ID (BR-DE-15), incomplete seller contact (BR-DE-2), and invalid IBAN Mod-97 checksum (BR-IBAN-01).",forceGermanXRechnung:!0,xml:`<?xml version="1.0" encoding="UTF-8"?>
<ubl:Invoice
  xmlns:ubl="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2"
  xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2"
  xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2">
  <cbc:CustomizationID>urn:cen.eu:en16931:2017#compliant#urn:xeinkauf.de:kosit:xrechnung_3.0</cbc:CustomizationID>
  <cbc:ProfileID>urn:fdc:peppol.eu:2017:poacc:billing:01:1.0</cbc:ProfileID>
  <cbc:ID>XR-2026-0091</cbc:ID>
  <cbc:IssueDate>2026-04-18</cbc:IssueDate>
  <cbc:DueDate>2026-05-02</cbc:DueDate>
  <cbc:InvoiceTypeCode>380</cbc:InvoiceTypeCode>
  <cbc:DocumentCurrencyCode>EUR</cbc:DocumentCurrencyCode>
  <cac:AccountingSupplierParty>
    <cac:Party>
      <cac:PostalAddress>
        <cbc:StreetName>Friedrichstrasse 114</cbc:StreetName>
        <cbc:CityName>Berlin</cbc:CityName>
        <cbc:PostalZone>10117</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>DE</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>DE284756190</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>SpreeData Consulting GmbH</cbc:RegistrationName>
      </cac:PartyLegalEntity>
      <cac:Contact>
        <cbc:Name>Marcus Weber</cbc:Name>
      </cac:Contact>
    </cac:Party>
  </cac:AccountingSupplierParty>
  <cac:AccountingCustomerParty>
    <cac:Party>
      <cac:PostalAddress>
        <cbc:StreetName>Rathausplatz 1</cbc:StreetName>
        <cbc:CityName>Bonn</cbc:CityName>
        <cbc:PostalZone>53111</cbc:PostalZone>
        <cac:Country>
          <cbc:IdentificationCode>DE</cbc:IdentificationCode>
        </cac:Country>
      </cac:PostalAddress>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>Bundesamt fuer Digitalisierung</cbc:RegistrationName>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingCustomerParty>
  <cac:PaymentMeans>
    <cbc:PaymentMeansCode>58</cbc:PaymentMeansCode>
    <cac:PayeeFinancialAccount>
      <cbc:ID>DE00370400440532013000</cbc:ID>
    </cac:PayeeFinancialAccount>
  </cac:PaymentMeans>
  <cac:TaxTotal>
    <cbc:TaxAmount currencyID="EUR">475.00</cbc:TaxAmount>
    <cac:TaxSubtotal>
      <cbc:TaxableAmount currencyID="EUR">2500.00</cbc:TaxableAmount>
      <cbc:TaxAmount currencyID="EUR">475.00</cbc:TaxAmount>
      <cac:TaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>19</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:TaxCategory>
    </cac:TaxSubtotal>
  </cac:TaxTotal>
  <cac:LegalMonetaryTotal>
    <cbc:LineExtensionAmount currencyID="EUR">2500.00</cbc:LineExtensionAmount>
    <cbc:TaxExclusiveAmount currencyID="EUR">2500.00</cbc:TaxExclusiveAmount>
    <cbc:TaxInclusiveAmount currencyID="EUR">2975.00</cbc:TaxInclusiveAmount>
    <cbc:PayableAmount currencyID="EUR">2975.00</cbc:PayableAmount>
  </cac:LegalMonetaryTotal>
  <cac:InvoiceLine>
    <cbc:ID>1</cbc:ID>
    <cbc:InvoicedQuantity unitCode="DAY">2.5</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">2500.00</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Name>Security Architecture Audit (BSI Grundschutz)</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>19</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>VAT</cbc:ID>
        </cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="EUR">1000.00</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
</ubl:Invoice>`}],ut={profile:"zugferd_en16931",invoiceNumber:"RE-2026-2001",issueDate:"2026-04-20",typeCode:"380",currencyCode:"EUR",buyerReference:"04011000-12345-03",seller:{name:"RheinWerk Software GmbH",vatId:"DE298765432",street:"Hohe Strasse 42",postalCode:"50667",city:"Koeln",countryCode:"DE",electronicAddress:"billing@rheinwerk-software.de",electronicAddressScheme:"EM",contact:{name:"Katrin Lindner",phone:"+49 221 9876540",email:"billing@rheinwerk-software.de"}},buyer:{name:"Mittelstand Maschinenbau AG",vatId:"DE198765431",street:"Industriestrasse 88",postalCode:"70565",city:"Stuttgart",countryCode:"DE",electronicAddress:"ap@mittelstand-ag.de",electronicAddressScheme:"EM"},payment:{meansCode:"58",iban:"DE89370400440532013000",bic:"COBADEFFXXX",paymentTerms:"Zahlbar innerhalb von 14 Tagen netto ohne Abzug.",dueDate:"2026-05-04"},lines:[{id:"1",name:"EN 16931 ERP Connector License (Annual)",quantity:1,unitCode:"C62",netPrice:"1490.00",taxCategoryCode:"S",taxRatePercent:19},{id:"2",name:"Onboarding & Validation Setup Workshop",quantity:4,unitCode:"HUR",netPrice:"165.00",taxCategoryCode:"S",taxRatePercent:19}]};function N(e){return e?String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;"):""}function mt(e){return JSON.stringify({generatedAt:new Date().toISOString(),engine:"FacturCheck Deterministic EN 16931 Engine v1.0.0",...e},null,2)}function pt(e,t="Uploaded Invoice XML"){const n=e.valid?"#047857":"#be123c",a=e.valid?"#ecfdf5":"#fff1f2",i=e.valid?"COMPLIANT (PASS)":"NON-COMPLIANT (FAIL)",r=e.invoice,c=(d,p)=>d==null?"—":`${T(d)}${p?` ${p}`:""}`,o=e.issues.length===0?`<p style="color:#047857;font-weight:600;padding:14px;background:#ecfdf5;border:1px solid #a7f3d0;border-radius:6px;">All ${e.rulesEvaluated} deterministic rules passed with zero errors and zero warnings.</p>`:`<table style="width:100%;border-collapse:collapse;font-size:13px;">
          <thead>
            <tr style="background:#f1f5f9;text-align:left;border-bottom:2px solid #cbd5e1;">
              <th style="padding:10px 8px;">Rule</th>
              <th style="padding:10px 8px;">Term</th>
              <th style="padding:10px 8px;">Severity</th>
              <th style="padding:10px 8px;">Diagnostic &amp; Fix Hint</th>
            </tr>
          </thead>
          <tbody>
            ${e.issues.map(d=>`<tr style="border-bottom:1px solid #e2e8f0;vertical-align:top;">
                  <td style="padding:10px 8px;font-family:monospace;font-weight:700;white-space:nowrap;">${N(d.ruleId)}</td>
                  <td style="padding:10px 8px;font-family:monospace;white-space:nowrap;">${N(d.btTerm)}</td>
                  <td style="padding:10px 8px;">
                    <span style="display:inline-block;padding:2px 8px;border-radius:4px;font-size:11px;font-weight:700;text-transform:uppercase;background:${d.severity==="error"?"#ffe4e6":"#fef3c7"};color:${d.severity==="error"?"#be123c":"#b45309"};">${N(d.severity)}</span>
                  </td>
                  <td style="padding:10px 8px;">
                    <div style="font-weight:600;color:#0f172a;margin-bottom:4px;">${N(d.message)}</div>
                    <div style="font-size:12px;color:#475569;margin-bottom:4px;">
                      <strong>Expected:</strong> <code>${N(d.expected)}</code> &nbsp;|&nbsp;
                      <strong>Actual:</strong> <code>${N(d.actual)}</code>
                    </div>
                    <div style="font-size:12px;color:#0f4c81;background:#f8fafc;padding:6px 8px;border-left:3px solid #0f4c81;">
                      <strong>Fix:</strong> ${N(d.fixHint)}
                    </div>
                  </td>
                </tr>`).join("")}
          </tbody>
        </table>`;return`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>FacturCheck Compliance Report — ${N((r==null?void 0:r.invoiceNumber)??t)}</title>
</head>
<body style="font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:#0f172a;background:#f8fafc;margin:0;padding:32px;">
  <div style="max-width:960px;margin:0 auto;background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;padding:28px;">
    <div style="display:flex;justify-content:space-between;align-items:flex-start;border-bottom:1px solid #e2e8f0;padding-bottom:16px;margin-bottom:20px;">
      <div>
        <div style="font-size:12px;font-weight:700;letter-spacing:0.08em;color:#475569;text-transform:uppercase;">FacturCheck · Deterministic EN 16931 Audit Report</div>
        <h1 style="margin:6px 0 4px;font-size:22px;">${N((r==null?void 0:r.invoiceNumber)??t)}</h1>
        <div style="font-size:13px;color:#64748b;">Generated locally (zero data uploaded) · ${N(new Date().toISOString())}</div>
      </div>
      <div style="padding:8px 14px;border-radius:6px;font-weight:700;font-size:13px;background:${a};color:${n};border:1px solid ${n};">
        ${i}
      </div>
    </div>

    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-bottom:24px;">
      <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:6px;padding:12px;">
        <div style="font-size:11px;color:#64748b;text-transform:uppercase;">Syntax / Profile</div>
        <div style="font-weight:700;font-size:14px;margin-top:4px;">${N(e.syntax)} · ${N(e.profile)}</div>
      </div>
      <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:6px;padding:12px;">
        <div style="font-size:11px;color:#64748b;text-transform:uppercase;">Errors / Warnings</div>
        <div style="font-weight:700;font-size:14px;margin-top:4px;">${e.errorCount} errors · ${e.warningCount} warnings</div>
      </div>
      <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:6px;padding:12px;">
        <div style="font-size:11px;color:#64748b;text-transform:uppercase;">German XRechnung</div>
        <div style="font-weight:700;font-size:14px;margin-top:4px;">${e.germanXRechnungApplied?"BR-DE-* Enforced":"Standard EN 16931"}</div>
      </div>
      <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:6px;padding:12px;">
        <div style="font-size:11px;color:#64748b;text-transform:uppercase;">Grand Total (BT-112)</div>
        <div style="font-weight:700;font-size:14px;margin-top:4px;font-family:monospace;">${N(c(r==null?void 0:r.totals.grandTotalAmountCents,r==null?void 0:r.currencyCode))}</div>
      </div>
    </div>

    ${r?`<div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:24px;font-size:13px;">
            <div style="border:1px solid #e2e8f0;border-radius:6px;padding:12px;">
              <div style="font-weight:700;margin-bottom:6px;color:#334155;">Parties &amp; Identifiers</div>
              <div><strong>Seller (BT-27):</strong> ${N(r.seller.name??"—")} (${N(r.seller.countryCode??"—")})</div>
              <div><strong>Seller VAT (BT-31):</strong> <code>${N(r.seller.vatId??"—")}</code></div>
              <div><strong>Buyer (BT-44):</strong> ${N(r.buyer.name??"—")} (${N(r.buyer.countryCode??"—")})</div>
              <div><strong>Buyer Ref / Leitweg (BT-10):</strong> <code>${N(r.buyerReference??"—")}</code></div>
              <div><strong>IBAN (BT-84):</strong> <code>${N(r.payment.iban??"—")}</code></div>
            </div>
            <div style="border:1px solid #e2e8f0;border-radius:6px;padding:12px;">
              <div style="font-weight:700;margin-bottom:6px;color:#334155;">Monetary Summary (Integer Cents)</div>
              <div><strong>Lines Net (BT-106):</strong> <code>${N(c(r.totals.lineExtensionAmountCents,r.currencyCode))}</code></div>
              <div><strong>Tax Basis (BT-109):</strong> <code>${N(c(r.totals.taxBasisTotalAmountCents,r.currencyCode))}</code></div>
              <div><strong>Total VAT (BT-110):</strong> <code>${N(c(r.totals.taxTotalAmountCents,r.currencyCode))}</code></div>
              <div><strong>Grand Total (BT-112):</strong> <code>${N(c(r.totals.grandTotalAmountCents,r.currencyCode))}</code></div>
              <div><strong>Amount Due (BT-115):</strong> <code>${N(c(r.totals.duePayableAmountCents,r.currencyCode))}</code></div>
            </div>
          </div>`:""}

    <h2 style="font-size:16px;margin:0 0 12px;">Rule Diagnostics (${e.issues.length})</h2>
    ${o}
  </div>
</body>
</html>`}function m(e){return e==null?"":String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Me(){return JSON.parse(JSON.stringify(ut))}const ne=Ce[0],ye=Me(),Tt=we(ye),s={activeTab:"validate",xmlInput:ne.xml,activeSampleId:ne.id,forceGermanXRechnung:ne.forceGermanXRechnung,validationResult:fe(ne.xml,{germanXRechnung:ne.forceGermanXRechnung}),ruleSearch:"",ruleCategory:"all",generatorMode:"form",generatorInput:ye,generatorJsonText:JSON.stringify(ye,null,2),generatorError:null,generatedOutput:Tt,toastMessage:null};let me;function z(e){s.toastMessage=e,me!==void 0&&window.clearTimeout(me),ge(),me=window.setTimeout(()=>{s.toastMessage=null,ge()},2600)}function ge(){const e=document.getElementById("fc-toast");if(e&&e.remove(),!s.toastMessage)return;const t=document.createElement("div");t.id="fc-toast",t.className="toast",t.textContent=s.toastMessage,document.body.appendChild(t)}async function pe(e,t){try{await navigator.clipboard.writeText(e),z(`Copied ${t} to clipboard`)}catch{z(`Clipboard access unavailable — select and copy ${t} manually`)}}function Te(e,t,n){const a=new Blob([e],{type:n}),i=URL.createObjectURL(a),r=document.createElement("a");r.href=i,r.download=t,document.body.appendChild(r),r.click(),r.remove(),URL.revokeObjectURL(i),z(`Downloaded ${t}`)}function ve(e,t){var n;try{(n=window.lkTrack)==null||n.call(window,e,t)}catch{}}function ae(){s.validationResult=fe(s.xmlInput,{germanXRechnung:s.forceGermanXRechnung}),ve("facturcheck_validate_run",{valid:s.validationResult.valid,syntax:s.validationResult.syntax,errorCount:s.validationResult.errorCount,germanXRechnung:s.forceGermanXRechnung})}function Ee(){try{if(s.generatorMode==="json"){const e=JSON.parse(s.generatorJsonText);s.generatorInput=e}else s.generatorJsonText=JSON.stringify(s.generatorInput,null,2);s.generatedOutput=we(s.generatorInput),s.generatorError=null,ve("facturcheck_generate_run",{profile:s.generatorInput.profile??"zugferd_en16931",valid:s.generatedOutput.validation.valid,lineCount:s.generatorInput.lines.length})}catch(e){s.generatorError=e instanceof Error?e.message:String(e)}}function j(e,t){return e==null?"—":`${T(e)}${t?` ${t}`:""}`}function yt(){const e=s.validationResult,t=e.invoice,n=Qe({query:s.ruleSearch||void 0,category:s.ruleCategory});return`
    <div class="split-grid">
      <section class="panel">
        <div class="panel-header">
          <div>
            <h2 class="panel-title">1. Input EN 16931 / ZUGFeRD / XRechnung XML</h2>
            <p class="panel-subtitle">Supports UN/CEFACT CII (ZUGFeRD 2.3 / Factur-X 1.07) &amp; OASIS UBL 2.1 (XRechnung 3.0 / Peppol BIS 3.0)</p>
          </div>
          <button class="btn btn-sm" id="btn-clear-xml" type="button">Clear</button>
        </div>

        <div class="sample-strip">
          ${Ce.map(a=>`
            <button
              type="button"
              class="sample-card ${s.activeSampleId===a.id?"active":""}"
              data-sample-id="${a.id}"
            >
              <span class="sample-card-badge ${a.id==="valid-zugferd"?"badge-pass":"badge-err"}">${m(a.badge)}</span>
              <div class="sample-card-title">${m(a.label)}</div>
            </button>`).join("")}
        </div>

        <div class="dropzone" id="xml-dropzone">
          <div>
            <strong>Drop an .xml e-invoice here</strong> or pick a local file.
            <span style="color:var(--text-muted);font-size:12px;">Processed strictly in browser memory.</span>
          </div>
          <label class="btn btn-sm" style="cursor:pointer;">
            Browse .xml
            <input type="file" id="xml-file-input" accept=".xml,text/xml,application/xml" style="display:none;" />
          </label>
        </div>

        <textarea
          id="xml-editor"
          class="xml-textarea"
          spellcheck="false"
          placeholder="Paste UN/CEFACT CII or OASIS UBL 2.1 XML here..."
        >${m(s.xmlInput)}</textarea>

        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-top:12px;">
          <label class="checkbox-row">
            <input type="checkbox" id="toggle-german-xr" ${s.forceGermanXRechnung?"checked":""} />
            Enforce German XRechnung (BR-DE-1 / 2 / 15 / 17 / 21 / 23-a)
          </label>
          <button class="btn btn-primary" id="btn-run-validate" type="button">Validate Now</button>
        </div>
      </section>

      <section class="panel">
        <div class="panel-header">
          <div>
            <h2 class="panel-title">2. Deterministic Compliance Report</h2>
            <p class="panel-subtitle">Pure integer-cent arithmetic · XXE-hardened parser · Zero LLM tokens</p>
          </div>
          <div class="btn-row">
            <button class="btn btn-sm" id="btn-export-json" type="button">Export JSON</button>
            <button class="btn btn-sm" id="btn-export-html" type="button">Export HTML</button>
          </div>
        </div>

        <div class="status-banner ${e.valid?"pass":"fail"}">
          <div>
            <div class="status-headline">${e.valid?"COMPLIANT — 0 Blocking Errors":`NON-COMPLIANT — ${e.errorCount} Blocking Error${e.errorCount===1?"":"s"}`}</div>
            <div class="status-meta">
              ${e.rulesEvaluated} deterministic rules checked · ${e.warningCount} warning${e.warningCount===1?"":"s"} · ${e.germanXRechnungApplied?"German XRechnung (BR-DE-*) active":"Standard EN 16931 core"}
            </div>
          </div>
          <span class="sample-card-badge ${e.valid?"badge-pass":"badge-err"}" style="font-size:12px;">
            ${e.valid?"PASS":"FAIL"}
          </span>
        </div>

        <div class="kpi-grid">
          <div class="kpi-box">
            <div class="kpi-label">Syntax</div>
            <div class="kpi-value mono">${m(e.syntax)}</div>
          </div>
          <div class="kpi-box">
            <div class="kpi-label">Profile</div>
            <div class="kpi-value mono">${m(e.profile)}</div>
          </div>
          <div class="kpi-box">
            <div class="kpi-label">Errors / Warnings</div>
            <div class="kpi-value mono">${e.errorCount} / ${e.warningCount}</div>
          </div>
          <div class="kpi-box">
            <div class="kpi-label">Payable (BT-115)</div>
            <div class="kpi-value mono">${m(j(t==null?void 0:t.totals.duePayableAmountCents,t==null?void 0:t.currencyCode))}</div>
          </div>
        </div>

        ${t&&t.syntax!=="UNKNOWN"?`<div class="ledger-grid">
                <div class="ledger-card">
                  <h4>Document &amp; Parties</h4>
                  <div class="kv-row"><span class="kv-key">Invoice # (BT-1)</span><span class="kv-val mono">${m(t.invoiceNumber??"—")}</span></div>
                  <div class="kv-row"><span class="kv-key">Issue Date (BT-2)</span><span class="kv-val mono">${m(t.issueDate??"—")}</span></div>
                  <div class="kv-row"><span class="kv-key">Type / Currency</span><span class="kv-val mono">${m(t.typeCode??"—")} · ${m(t.currencyCode??"—")}</span></div>
                  <div class="kv-row"><span class="kv-key">Buyer Ref (BT-10)</span><span class="kv-val mono">${m(t.buyerReference??"—")}</span></div>
                  <div class="kv-row"><span class="kv-key">Seller (BT-27)</span><span class="kv-val">${m(t.seller.name??"—")} (${m(t.seller.countryCode??"—")})</span></div>
                  <div class="kv-row"><span class="kv-key">Buyer (BT-44)</span><span class="kv-val">${m(t.buyer.name??"—")} (${m(t.buyer.countryCode??"—")})</span></div>
                  <div class="kv-row"><span class="kv-key">IBAN (BT-84)</span><span class="kv-val mono">${m(t.payment.iban??"—")}</span></div>
                </div>
                <div class="ledger-card">
                  <h4>Integer-Cent Monetary Waterfall</h4>
                  <div class="kv-row"><span class="kv-key">Lines Sum (BT-106)</span><span class="kv-val mono">${m(j(t.totals.lineExtensionAmountCents,t.currencyCode))}</span></div>
                  <div class="kv-row"><span class="kv-key">Allowances (BT-107)</span><span class="kv-val mono">${m(j(t.totals.allowanceTotalAmountCents??0,t.currencyCode))}</span></div>
                  <div class="kv-row"><span class="kv-key">Charges (BT-108)</span><span class="kv-val mono">${m(j(t.totals.chargeTotalAmountCents??0,t.currencyCode))}</span></div>
                  <div class="kv-row"><span class="kv-key">Tax Basis (BT-109)</span><span class="kv-val mono">${m(j(t.totals.taxBasisTotalAmountCents,t.currencyCode))}</span></div>
                  <div class="kv-row"><span class="kv-key">Total VAT (BT-110)</span><span class="kv-val mono">${m(j(t.totals.taxTotalAmountCents,t.currencyCode))}</span></div>
                  <div class="kv-row"><span class="kv-key">Grand Total (BT-112)</span><span class="kv-val mono">${m(j(t.totals.grandTotalAmountCents,t.currencyCode))}</span></div>
                  <div class="kv-row"><span class="kv-key">Lines / Tax Groups</span><span class="kv-val mono">${t.lines.length} lines · ${t.taxBreakdowns.length} BG-23</span></div>
                </div>
              </div>`:""}

        <div class="section-heading" style="margin-top:4px;">Diagnostics (${e.issues.length})</div>
        ${e.issues.length===0?`<div style="padding:14px;border-radius:6px;background:var(--pass-bg);border:1px solid var(--pass-border);color:var(--pass-fg);font-weight:600;">
                All evaluated EN 16931 rules passed. Ready for ZUGFeRD / Factur-X / XRechnung submission.
              </div>`:`<div class="issue-list">
                ${e.issues.map(a=>`
                  <article class="issue-card ${a.severity}">
                    <div class="issue-top">
                      <span class="sample-card-badge ${a.severity==="error"?"badge-err":"badge-warn"}">${m(a.severity.toUpperCase())}</span>
                      <span class="issue-rule">${m(a.ruleId)}</span>
                      <span class="issue-bt">${m(a.btTerm)}</span>
                      ${a.location?`<span style="font-size:11px;color:var(--text-muted);">${m(a.location)}</span>`:""}
                    </div>
                    <div class="issue-msg">${m(a.message)}</div>
                    <div class="issue-diff">
                      <div class="diff-cell"><strong>Expected:</strong> <span class="mono">${m(a.expected)}</span></div>
                      <div class="diff-cell"><strong>Actual:</strong> <span class="mono">${m(a.actual)}</span></div>
                    </div>
                    <div class="issue-fix"><strong>Fix Hint:</strong> ${m(a.fixHint)}</div>
                  </article>`).join("")}
              </div>`}
      </section>
    </div>

    <section class="panel">
      <div class="panel-header">
        <div>
          <h2 class="panel-title">EN 16931 &amp; German XRechnung Rule Quick Reference (${n.length} / ${le.length})</h2>
          <p class="panel-subtitle">Search any rule ID (e.g. BR-CO-15, BR-S-08, BR-DE-15) or business term (BT-10, BT-84, BT-112)</p>
        </div>
        <div class="btn-row">
          <input
            type="text"
            id="rule-search-input"
            class="search-input"
            style="width:230px;"
            placeholder="Filter rule ID, BT term, keyword..."
            value="${m(s.ruleSearch)}"
          />
          <select id="rule-category-select" class="search-input" style="width:175px;">
            <option value="all" ${s.ruleCategory==="all"?"selected":""}>All Categories</option>
            <option value="mandatory" ${s.ruleCategory==="mandatory"?"selected":""}>Mandatory (BR-01..21)</option>
            <option value="calculation" ${s.ruleCategory==="calculation"?"selected":""}>Arithmetic (BR-CO-*)</option>
            <option value="vat" ${s.ruleCategory==="vat"?"selected":""}>VAT Breakdown (BR-S/Z)</option>
            <option value="german_xrechnung" ${s.ruleCategory==="german_xrechnung"?"selected":""}>German XRechnung (BR-DE-*)</option>
            <option value="format" ${s.ruleCategory==="format"?"selected":""}>ISO / IBAN / Dates</option>
            <option value="security" ${s.ruleCategory==="security"?"selected":""}>XML Security (XXE)</option>
          </select>
        </div>
      </div>

      <div class="rule-table-wrap">
        <table class="rule-table">
          <thead>
            <tr>
              <th style="width:110px;">Rule ID</th>
              <th style="width:120px;">BT / BG</th>
              <th style="width:140px;">Standard</th>
              <th>Rule Specification &amp; Fix Guidance</th>
            </tr>
          </thead>
          <tbody>
            ${n.map(a=>`<tr>
                  <td class="mono" style="font-weight:700;">${m(a.ruleId)}</td>
                  <td class="mono">${m(a.btTerms.join(", "))}</td>
                  <td><span class="sample-card-badge badge-neutral">${m(a.standard)}</span></td>
                  <td>
                    <div style="font-weight:600;color:var(--text-primary);">${m(a.title)}</div>
                    <div style="color:var(--text-secondary);margin:2px 0;">${m(a.description)}</div>
                    ${a.formula?`<div class="mono" style="font-size:11.5px;color:var(--brand-navy);">Formula: ${m(a.formula)}</div>`:""}
                    <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">Fix: ${m(a.fixGuidance)}</div>
                  </td>
                </tr>`).join("")}
          </tbody>
        </table>
      </div>
    </section>
  `}function gt(){var n,a,i,r,c,o,d;const e=s.generatorInput,t=s.generatedOutput;return`
    <div class="split-grid">
      <section class="panel">
        <div class="panel-header">
          <div>
            <h2 class="panel-title">1. Invoice Specification (ZUGFeRD 2.3 / Factur-X 1.07 / XRechnung 3.0 CII)</h2>
            <p class="panel-subtitle">Exact integer-cent aggregation &amp; XML-escaped output, auto-verified on generation</p>
          </div>
          <div class="btn-row">
            <button type="button" class="btn btn-sm ${s.generatorMode==="form"?"btn-primary":""}" id="btn-gen-mode-form">Form</button>
            <button type="button" class="btn btn-sm ${s.generatorMode==="json"?"btn-primary":""}" id="btn-gen-mode-json">Raw JSON</button>
          </div>
        </div>

        ${s.generatorMode==="json"?`
          <textarea id="gen-json-editor" class="xml-textarea" style="min-height:520px;" spellcheck="false">${m(s.generatorJsonText)}</textarea>
          <div class="btn-row" style="margin-top:12px;justify-content:flex-end;">
            <button type="button" class="btn" id="btn-gen-reset">Reset Default</button>
            <button type="button" class="btn btn-primary" id="btn-gen-run">Generate &amp; Self-Validate XML</button>
          </div>
        `:`
          <div class="form-grid">
            <div class="field">
              <label>Profile (BT-24)</label>
              <select data-gen-field="profile">
                <option value="zugferd_en16931" ${(e.profile??"zugferd_en16931")==="zugferd_en16931"?"selected":""}>ZUGFeRD 2.3 / Factur-X 1.07 (EN 16931)</option>
                <option value="xrechnung_3_0" ${e.profile==="xrechnung_3_0"?"selected":""}>German XRechnung 3.0 (CII)</option>
              </select>
            </div>
            <div class="field">
              <label>Invoice Number (BT-1)</label>
              <input type="text" data-gen-field="invoiceNumber" value="${m(e.invoiceNumber)}" />
            </div>
            <div class="field">
              <label>Issue Date (BT-2, YYYY-MM-DD)</label>
              <input type="text" data-gen-field="issueDate" value="${m(e.issueDate)}" />
            </div>
            <div class="field">
              <label>Currency (BT-5) &amp; Type (BT-3)</label>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
                <input type="text" data-gen-field="currencyCode" value="${m(e.currencyCode??"EUR")}" />
                <input type="text" data-gen-field="typeCode" value="${m(e.typeCode??"380")}" />
              </div>
            </div>
            <div class="field full">
              <label>Buyer Reference / Leitweg-ID (BT-10 — mandatory for German XRechnung)</label>
              <input type="text" data-gen-field="buyerReference" value="${m(e.buyerReference??"")}" />
            </div>
          </div>

          <div class="section-heading">Seller (BG-4 / BG-6)</div>
          <div class="form-grid">
            <div class="field">
              <label>Seller Legal Name (BT-27)</label>
              <input type="text" data-gen-field="seller.name" value="${m(e.seller.name)}" />
            </div>
            <div class="field">
              <label>Seller VAT ID (BT-31)</label>
              <input type="text" data-gen-field="seller.vatId" value="${m(e.seller.vatId??"")}" />
            </div>
            <div class="field">
              <label>City / Country (BT-37 / BT-40)</label>
              <div style="display:grid;grid-template-columns:2fr 1fr;gap:8px;">
                <input type="text" data-gen-field="seller.city" value="${m(e.seller.city??"")}" />
                <input type="text" data-gen-field="seller.countryCode" value="${m(e.seller.countryCode)}" />
              </div>
            </div>
            <div class="field">
              <label>Contact Name (BT-41)</label>
              <input type="text" data-gen-field="seller.contact.name" value="${m(((n=e.seller.contact)==null?void 0:n.name)??"")}" />
            </div>
            <div class="field">
              <label>Contact Phone (BT-42)</label>
              <input type="text" data-gen-field="seller.contact.phone" value="${m(((a=e.seller.contact)==null?void 0:a.phone)??"")}" />
            </div>
            <div class="field">
              <label>Contact Email (BT-43)</label>
              <input type="text" data-gen-field="seller.contact.email" value="${m(((i=e.seller.contact)==null?void 0:i.email)??"")}" />
            </div>
          </div>

          <div class="section-heading">Buyer (BG-7) &amp; Payment (BG-16)</div>
          <div class="form-grid">
            <div class="field">
              <label>Buyer Legal Name (BT-44)</label>
              <input type="text" data-gen-field="buyer.name" value="${m(e.buyer.name)}" />
            </div>
            <div class="field">
              <label>Buyer City / Country (BT-52 / BT-55)</label>
              <div style="display:grid;grid-template-columns:2fr 1fr;gap:8px;">
                <input type="text" data-gen-field="buyer.city" value="${m(e.buyer.city??"")}" />
                <input type="text" data-gen-field="buyer.countryCode" value="${m(e.buyer.countryCode)}" />
              </div>
            </div>
            <div class="field">
              <label>Payee IBAN (BT-84)</label>
              <input type="text" data-gen-field="payment.iban" value="${m(((r=e.payment)==null?void 0:r.iban)??"")}" />
            </div>
            <div class="field">
              <label>Due Date (BT-9) &amp; Payment Code (BT-81)</label>
              <div style="display:grid;grid-template-columns:2fr 1fr;gap:8px;">
                <input type="text" data-gen-field="payment.dueDate" value="${m(((c=e.payment)==null?void 0:c.dueDate)??"")}" />
                <input type="text" data-gen-field="payment.meansCode" value="${m(((o=e.payment)==null?void 0:o.meansCode)??"58")}" />
              </div>
            </div>
            <div class="field full">
              <label>Payment Terms (BT-20)</label>
              <input type="text" data-gen-field="payment.paymentTerms" value="${m(((d=e.payment)==null?void 0:d.paymentTerms)??"")}" />
            </div>
          </div>

          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:16px;">
            <div class="section-heading" style="margin:0;border:none;">Line Items (BG-25)</div>
            <button type="button" class="btn btn-sm" id="btn-add-line">+ Add Line</button>
          </div>
          <div style="margin-top:8px;">
            ${e.lines.map((p,g)=>`
              <div class="line-row-card">
                <div class="form-grid">
                  <div class="field full">
                    <label>Line #${g+1} Item Name (BT-153)</label>
                    <input type="text" data-line-idx="${g}" data-line-field="name" value="${m(p.name)}" />
                  </div>
                  <div class="field">
                    <label>Qty (BT-129) &amp; Unit (BT-130)</label>
                    <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
                      <input type="text" data-line-idx="${g}" data-line-field="quantity" value="${m(p.quantity)}" />
                      <input type="text" data-line-idx="${g}" data-line-field="unitCode" value="${m(p.unitCode??"C62")}" />
                    </div>
                  </div>
                  <div class="field">
                    <label>Net Price (BT-146) &amp; VAT % (BT-152)</label>
                    <div style="display:grid;grid-template-columns:1.2fr 0.8fr auto;gap:6px;align-items:center;">
                      <input type="text" data-line-idx="${g}" data-line-field="netPrice" value="${m(p.netPrice)}" />
                      <input type="text" data-line-idx="${g}" data-line-field="taxRatePercent" value="${m(p.taxRatePercent)}" />
                      ${e.lines.length>1?`<button type="button" class="btn btn-sm btn-danger" data-remove-line="${g}">×</button>`:""}
                    </div>
                  </div>
                </div>
              </div>`).join("")}
          </div>

          <div class="btn-row" style="margin-top:14px;justify-content:flex-end;">
            <button type="button" class="btn" id="btn-gen-reset">Reset Default</button>
            <button type="button" class="btn btn-primary" id="btn-gen-run">Generate &amp; Self-Validate XML</button>
          </div>
        `}
      </section>

      <section class="panel">
        <div class="panel-header">
          <div>
            <h2 class="panel-title">2. Generated EN 16931 CII XML</h2>
            <p class="panel-subtitle">Ready to embed into ZUGFeRD / Factur-X PDF/A-3 or transmit as XRechnung CII</p>
          </div>
          <div class="btn-row">
            <button type="button" class="btn btn-sm" id="btn-copy-gen-xml">Copy XML</button>
            <button type="button" class="btn btn-sm" id="btn-download-gen-xml">Download .xml</button>
            <button type="button" class="btn btn-sm btn-primary" id="btn-send-to-validator">Inspect in Validator</button>
          </div>
        </div>

        ${s.generatorError?`<div class="status-banner fail">
                <div>
                  <div class="status-headline">Generation Error</div>
                  <div class="status-meta">${m(s.generatorError)}</div>
                </div>
              </div>`:t?`
            <div class="status-banner ${t.validation.valid?"pass":"fail"}">
              <div>
                <div class="status-headline">
                  ${t.validation.valid?"SELF-CHECK PASSED — 100% EN 16931 Compliant":`SELF-CHECK FOUND ${t.validation.errorCount} ISSUE(S)`}
                </div>
                <div class="status-meta">
                  Net ${m(t.totals.taxBasisTotalAmount)} + VAT ${m(t.totals.taxTotalAmount)} = Grand Total ${m(t.totals.grandTotalAmount)} ${m(e.currencyCode??"EUR")}
                </div>
              </div>
              <span class="sample-card-badge ${t.validation.valid?"badge-pass":"badge-err"}">${t.validation.valid?"PASS":"CHECK"}</span>
            </div>

            ${t.validation.issues.length>0?`<div class="issue-list" style="margin-bottom:12px;">
                    ${t.validation.issues.map(p=>`<div class="issue-card ${p.severity}" style="padding:8px 10px;">
                          <strong class="mono">${m(p.ruleId)} (${m(p.btTerm)}):</strong> ${m(p.message)}
                        </div>`).join("")}
                  </div>`:""}

            <textarea class="xml-textarea" style="min-height:460px;" readonly>${m(t.xml)}</textarea>
          `:""}
      </section>
    </div>
  `}function ft(){const e=window.FACTURCHECK_CONFIG??{},t=e.proCheckoutUrl??"https://pancake.waffo.ai/store/lightkit-tools-4la6al85/product/PROD_183pvTdyBO3YSaxe8RvHmq?type=subscription&currency=USD",n=e.teamCheckoutUrl??"https://pancake.waffo.ai/store/lightkit-tools-4la6al85/product/PROD_7VGM3lJvEY0uP3cDnU4rHy?type=subscription&currency=USD",a=e.hostedMcpEndpoint??"https://mcp.facturcheck.dev/v1/mcp",i=e.supportEmail??"support@lightkittools.site",r=e.mcpRepoUrl??e.docsUrl??"https://github.com/Zhangxiancheng63/facturcheck-mcp",c=JSON.stringify({mcpServers:{facturcheck:{command:"node",args:["/ABSOLUTE/PATH/TO/einvoice-en16931/dist-mcp/mcp/server.js"]}}},null,2),o=JSON.stringify({mcpServers:{"facturcheck-en16931":{command:"node",args:["dist-mcp/mcp/server.js"],cwd:"/ABSOLUTE/PATH/TO/einvoice-en16931"}}},null,2);return`
    <div class="split-grid">
      <section class="panel">
        <div class="panel-header">
          <div>
            <h2 class="panel-title">Local stdio MCP Server (Claude Desktop / Cursor / Codex)</h2>
            <p class="panel-subtitle">Give your AI coding or finance agent deterministic EN 16931 invoice tooling with zero external API calls</p>
          </div>
          <span class="sample-card-badge badge-pass">FREE · LOCAL STDIO</span>
        </div>

        <p style="margin-top:0;color:var(--text-secondary);">
          Build once with <code class="mono">npm run build</code> (or clone <a href="${m(r)}" target="_blank" rel="noopener noreferrer" style="color:var(--brand-navy);">facturcheck-mcp</a>), then paste one of the configurations below into your MCP client:
        </p>

        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:12px;">
          <strong style="font-size:12.5px;">Claude Desktop (<code>claude_desktop_config.json</code>)</strong>
          <button type="button" class="btn btn-sm" id="btn-copy-claude-mcp">Copy JSON</button>
        </div>
        <pre class="code-block">${m(c)}</pre>

        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:16px;">
          <strong style="font-size:12.5px;">Cursor (<code>.cursor/mcp.json</code>)</strong>
          <button type="button" class="btn btn-sm" id="btn-copy-cursor-mcp">Copy JSON</button>
        </div>
        <pre class="code-block">${m(o)}</pre>
      </section>

      <section class="panel">
        <div class="panel-header">
          <div>
            <h2 class="panel-title">Registered Deterministic MCP Tools (3)</h2>
            <p class="panel-subtitle">Shared kernel with this browser app — identical integer-cent rule verdicts</p>
          </div>
        </div>

        <div class="issue-list">
          <div class="issue-card" style="border-left-color:var(--brand-navy);">
            <div class="issue-top">
              <span class="issue-rule">validate_en16931_xml</span>
              <span class="issue-bt">CII + UBL 2.1</span>
            </div>
            <div class="issue-msg">Validates XML against 32+ EN 16931 &amp; German BR-DE-* rules with XXE blocking.</div>
            <div style="font-size:12px;color:var(--text-muted);">
              Args: <code>{ xml: string, germanXRechnung?: boolean }</code>
            </div>
          </div>

          <div class="issue-card" style="border-left-color:var(--brand-navy);">
            <div class="issue-top">
              <span class="issue-rule">generate_zugferd_xml</span>
              <span class="issue-bt">ZUGFeRD 2.3 / XRechnung CII</span>
            </div>
            <div class="issue-msg">Generates standards-compliant, XML-escaped CII invoices from clean JSON and self-validates them.</div>
            <div style="font-size:12px;color:var(--text-muted);">
              Args: <code>{ invoiceNumber, issueDate, seller, buyer, lines, profile?, payment? }</code>
            </div>
          </div>

          <div class="issue-card" style="border-left-color:var(--brand-navy);">
            <div class="issue-top">
              <span class="issue-rule">explain_en16931_rule</span>
              <span class="issue-bt">Rule Dictionary</span>
            </div>
            <div class="issue-msg">Looks up exact BT/BG term mappings, formulas, XML paths, and remediation steps for any rule ID.</div>
            <div style="font-size:12px;color:var(--text-muted);">
              Args: <code>{ ruleId?: string, query?: string, category?: string }</code>
            </div>
          </div>
        </div>

        <div style="margin-top:14px;padding:12px;border-radius:6px;background:var(--bg-subtle);border:1px solid var(--border-subtle);font-size:12.5px;color:var(--text-secondary);">
          <strong>Hosted Streamable HTTP MCP Endpoint (Pro):</strong>
          <div class="mono" style="margin-top:4px;color:var(--brand-navy);">${m(a)}</div>
        </div>
      </section>
    </div>

    <section class="panel">
      <div class="panel-header">
        <div>
          <h2 class="panel-title">Commercial Plans — Pro API, Hosted MCP &amp; PDF/A-3 Pipeline</h2>
          <p class="panel-subtitle">Checkout links are read at runtime from <code>public/config.js</code> for zero-rebuild deployment</p>
        </div>
        <span style="font-size:12px;color:var(--text-muted);">Questions? <a href="mailto:${m(i)}" style="color:var(--brand-navy);">${m(i)}</a></span>
      </div>

      <div class="pricing-grid">
        <div class="price-card">
          <div>
            <span class="sample-card-badge badge-neutral">OPEN LOCAL</span>
            <h3 style="margin:8px 0 4px;">Browser &amp; Local MCP</h3>
            <div class="price-tag">$0 <span>/ month</span></div>
            <ul class="feature-list">
              <li>100% browser-local EN 16931 &amp; XRechnung validation</li>
              <li>Deterministic ZUGFeRD 2.3 / Factur-X 1.07 XML generator</li>
              <li>Local stdio MCP server for Claude &amp; Cursor</li>
              <li>JSON &amp; HTML compliance audit report export</li>
            </ul>
          </div>
          <button type="button" class="btn" id="btn-back-validate">Use Free Validator</button>
        </div>

        <div class="price-card featured">
          <div>
            <span class="sample-card-badge badge-pass">MOST POPULAR</span>
            <h3 style="margin:8px 0 4px;">Pro API &amp; Hosted MCP</h3>
            <div class="price-tag">$29 <span>/ month</span></div>
            <ul class="feature-list">
              <li>High-throughput REST batch validation API (EU-hosted)</li>
              <li>Hosted Streamable HTTP MCP endpoint with API keys</li>
              <li>CI/CD GitHub Action gate for ERP &amp; billing pipelines</li>
              <li>Priority KoSIT XRechnung &amp; Factur-X rule updates</li>
            </ul>
          </div>
          <a
            class="btn btn-primary"
            style="justify-content:center;"
            href="${m(t)}"
            data-checkout-plan="pro"
            target="_blank"
            rel="noopener noreferrer"
          >
            Subscribe to Pro ($29/mo)
          </a>
        </div>

        <div class="price-card">
          <div>
            <span class="sample-card-badge badge-neutral">FINANCE &amp; ERP TEAMS</span>
            <h3 style="margin:8px 0 4px;">Team &amp; PDF/A-3</h3>
            <div class="price-tag">$49 <span>/ month</span></div>
            <ul class="feature-list">
              <li>Everything in Pro API &amp; Hosted MCP</li>
              <li>ZUGFeRD / Factur-X PDF/A-3 XML extraction &amp; embedding</li>
              <li>Signed audit trail bundles for tax &amp; Peppol compliance</li>
              <li>5 team seats + priority engineering support</li>
            </ul>
          </div>
          <a
            class="btn"
            style="justify-content:center;"
            href="${m(n)}"
            data-checkout-plan="team"
            target="_blank"
            rel="noopener noreferrer"
          >
            Subscribe to Team &amp; PDF/A-3 ($49/mo)
          </a>
        </div>
      </div>
    </section>
  `}function Ct(e,t,n){const a=t.split(".");let i=e;for(let r=0;r<a.length-1;r++){const c=a[r];(!i[c]||typeof i[c]!="object")&&(i[c]={}),i=i[c]}i[a[a.length-1]]=n}function vt(){var e,t,n,a,i,r,c,o,d,p,g,P,v,x,E;if(document.querySelectorAll("[data-tab]").forEach(f=>{f.addEventListener("click",()=>{const y=f.dataset.tab;s.activeTab=y,k()})}),s.activeTab==="validate"){document.querySelectorAll("[data-sample-id]").forEach(D=>{D.addEventListener("click",()=>{const I=Ce.find(F=>F.id===D.dataset.sampleId);I&&(s.activeSampleId=I.id,s.xmlInput=I.xml,s.forceGermanXRechnung=I.forceGermanXRechnung,ae(),k())})});const f=document.getElementById("xml-editor");f==null||f.addEventListener("input",()=>{s.xmlInput=f.value,s.activeSampleId=null});const y=document.getElementById("toggle-german-xr");y==null||y.addEventListener("change",()=>{s.forceGermanXRechnung=y.checked,ae(),k()}),(e=document.getElementById("btn-run-validate"))==null||e.addEventListener("click",()=>{ae(),k(),z(s.validationResult.valid?"Validation passed (0 errors)":`Found ${s.validationResult.errorCount} error(s)`)}),(t=document.getElementById("btn-clear-xml"))==null||t.addEventListener("click",()=>{s.xmlInput="",s.activeSampleId=null,ae(),k()}),(n=document.getElementById("btn-export-json"))==null||n.addEventListener("click",()=>{var I;const D=((I=s.validationResult.invoice)==null?void 0:I.invoiceNumber)??"invoice";Te(mt(s.validationResult),`facturcheck-report-${D.replace(/[^a-zA-Z0-9_-]/g,"_")}.json`,"application/json")}),(a=document.getElementById("btn-export-html"))==null||a.addEventListener("click",()=>{var I;const D=((I=s.validationResult.invoice)==null?void 0:I.invoiceNumber)??"invoice";Te(pt(s.validationResult,D),`facturcheck-report-${D.replace(/[^a-zA-Z0-9_-]/g,"_")}.html`,"text/html")});const b=document.getElementById("xml-file-input"),S=D=>{const I=new FileReader;I.onload=()=>{s.xmlInput=String(I.result??""),s.activeSampleId=null,ae(),k(),z(`Loaded ${D.name} locally`)},I.readAsText(D)};b==null||b.addEventListener("change",()=>{var I;const D=(I=b.files)==null?void 0:I[0];D&&S(D)});const B=document.getElementById("xml-dropzone");B==null||B.addEventListener("dragover",D=>{D.preventDefault(),B.classList.add("dragover")}),B==null||B.addEventListener("dragleave",()=>B.classList.remove("dragover")),B==null||B.addEventListener("drop",D=>{var F,V;D.preventDefault(),B.classList.remove("dragover");const I=(V=(F=D.dataTransfer)==null?void 0:F.files)==null?void 0:V[0];I&&S(I)});const U=document.getElementById("rule-search-input");U==null||U.addEventListener("input",()=>{s.ruleSearch=U.value;const D=U.selectionStart??s.ruleSearch.length;k();const I=document.getElementById("rule-search-input");I&&(I.focus(),I.setSelectionRange(D,D))});const X=document.getElementById("rule-category-select");X==null||X.addEventListener("change",()=>{s.ruleCategory=X.value,k()})}if(s.activeTab==="generate"){(i=document.getElementById("btn-gen-mode-form"))==null||i.addEventListener("click",()=>{if(s.generatorMode==="json")try{s.generatorInput=JSON.parse(s.generatorJsonText),s.generatorError=null}catch(y){s.generatorError=`Invalid JSON: ${y instanceof Error?y.message:String(y)}`,k();return}s.generatorMode="form",k()}),(r=document.getElementById("btn-gen-mode-json"))==null||r.addEventListener("click",()=>{s.generatorJsonText=JSON.stringify(s.generatorInput,null,2),s.generatorMode="json",k()});const f=document.getElementById("gen-json-editor");f==null||f.addEventListener("input",()=>{s.generatorJsonText=f.value}),document.querySelectorAll("[data-gen-field]").forEach(y=>{y.addEventListener("input",()=>{const b=y.dataset.genField;Ct(s.generatorInput,b,y.value)})}),document.querySelectorAll("[data-line-idx]").forEach(y=>{y.addEventListener("input",()=>{const b=Number(y.dataset.lineIdx),S=y.dataset.lineField,B=s.generatorInput.lines[b];B&&(B[S]=y.value)})}),(c=document.getElementById("btn-add-line"))==null||c.addEventListener("click",()=>{s.generatorInput.lines.push({id:String(s.generatorInput.lines.length+1),name:"Additional Service Item",quantity:1,unitCode:"C62",netPrice:"100.00",taxCategoryCode:"S",taxRatePercent:19}),k()}),document.querySelectorAll("[data-remove-line]").forEach(y=>{y.addEventListener("click",()=>{const b=Number(y.dataset.removeLine);s.generatorInput.lines.length>1&&(s.generatorInput.lines.splice(b,1),k())})}),(o=document.getElementById("btn-gen-reset"))==null||o.addEventListener("click",()=>{s.generatorInput=Me(),s.generatorJsonText=JSON.stringify(s.generatorInput,null,2),Ee(),k(),z("Reset to default ZUGFeRD 2.3 template")}),(d=document.getElementById("btn-gen-run"))==null||d.addEventListener("click",()=>{Ee(),k(),s.generatorError||z("Generated & self-validated EN 16931 CII XML")}),(p=document.getElementById("btn-copy-gen-xml"))==null||p.addEventListener("click",()=>{var y;(y=s.generatedOutput)!=null&&y.xml&&pe(s.generatedOutput.xml,"generated XML")}),(g=document.getElementById("btn-download-gen-xml"))==null||g.addEventListener("click",()=>{var y;if((y=s.generatedOutput)!=null&&y.xml){const b=s.generatorInput.invoiceNumber||"invoice";Te(s.generatedOutput.xml,`${b.replace(/[^a-zA-Z0-9_-]/g,"_")}-en16931-cii.xml`,"application/xml")}}),(P=document.getElementById("btn-send-to-validator"))==null||P.addEventListener("click",()=>{var y;(y=s.generatedOutput)!=null&&y.xml&&(s.xmlInput=s.generatedOutput.xml,s.activeSampleId=null,s.forceGermanXRechnung=s.generatorInput.profile==="xrechnung_3_0",ae(),s.activeTab="validate",k(),z("Loaded generated XML into Validator"))})}s.activeTab==="mcp"&&((v=document.getElementById("btn-copy-claude-mcp"))==null||v.addEventListener("click",()=>{const f=JSON.stringify({mcpServers:{facturcheck:{command:"node",args:["/ABSOLUTE/PATH/TO/einvoice-en16931/dist-mcp/mcp/server.js"]}}},null,2);pe(f,"Claude Desktop MCP config")}),(x=document.getElementById("btn-copy-cursor-mcp"))==null||x.addEventListener("click",()=>{const f=JSON.stringify({mcpServers:{"facturcheck-en16931":{command:"node",args:["dist-mcp/mcp/server.js"],cwd:"/ABSOLUTE/PATH/TO/einvoice-en16931"}}},null,2);pe(f,"Cursor MCP config")}),(E=document.getElementById("btn-back-validate"))==null||E.addEventListener("click",()=>{s.activeTab="validate",k()}),document.querySelectorAll("[data-checkout-plan]").forEach(f=>{f.addEventListener("click",()=>{const y=f.dataset.checkoutPlan;y&&ve("facturcheck_checkout_click",y)})}))}function k(){const e=document.getElementById("app");e&&(e.innerHTML=`
    <div class="trust-strip">
      <span class="trust-pill"><span class="trust-dot"></span>100% Browser-Local Execution (Zero Invoice Data Uploaded · GDPR Compliant)</span>
      <span class="trust-pill">Deterministic Integer-Cent Engine · Zero LLM Calls</span>
      <span class="trust-pill">XXE-Hardened XML Parser · EN 16931 / ZUGFeRD 2.3 / Factur-X 1.07 / XRechnung 3.0</span>
    </div>

    <header class="topbar">
      <div class="topbar-inner">
        <div class="brand">
          <div class="brand-mark">FC</div>
          <div>
            <h1 class="brand-title">FacturCheck</h1>
            <div class="brand-sub">EU EN 16931 · ZUGFeRD 2.3 · Factur-X 1.07 · XRechnung 3.0 Validator, Generator &amp; MCP</div>
          </div>
        </div>
        <nav class="tabs" role="tablist" aria-label="FacturCheck sections">
          <button type="button" class="tab-btn ${s.activeTab==="validate"?"active":""}" data-tab="validate">Validate XML</button>
          <button type="button" class="tab-btn ${s.activeTab==="generate"?"active":""}" data-tab="generate">Generate ZUGFeRD XML</button>
          <button type="button" class="tab-btn ${s.activeTab==="mcp"?"active":""}" data-tab="mcp">MCP &amp; Pro API</button>
        </nav>
      </div>
    </header>

    <main class="container">
      ${s.activeTab==="validate"?yt():s.activeTab==="generate"?gt():ft()}
    </main>
  `,vt(),ge())}k();
