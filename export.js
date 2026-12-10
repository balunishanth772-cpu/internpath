const zlib = require('zlib');

// --- CRC32 for ZIP/XLSX ---
const CRC_TABLE = new Uint32Array(256);
for (let i = 0; i < 256; i++) {
  let c = i;
  for (let k = 0; k < 8; k++) {
    c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  }
  CRC_TABLE[i] = c >>> 0;
}

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function buildZip(entries) {
  const localParts = [];
  const centralParts = [];
  let offset = 0;

  for (const entry of entries) {
    const nameBuf = Buffer.from(entry.name, 'utf8');
    const rawBuf = Buffer.isBuffer(entry.data)
      ? entry.data
      : Buffer.from(String(entry.data), 'utf8');
    const compressed = zlib.deflateRawSync(rawBuf);
    const crc = crc32(rawBuf);

    // Local file header (30 bytes + filename)
    const localHeader = Buffer.alloc(30);
    localHeader.writeUInt32LE(0x04034b50, 0); // signature
    localHeader.writeUInt16LE(20, 4); // version needed
    localHeader.writeUInt16LE(0, 6); // flags
    localHeader.writeUInt16LE(8, 8); // compression: deflate
    localHeader.writeUInt16LE(0, 10); // mod time
    localHeader.writeUInt16LE(0x5421, 12); // mod date
    localHeader.writeUInt32LE(crc, 14);
    localHeader.writeUInt32LE(compressed.length, 18);
    localHeader.writeUInt32LE(rawBuf.length, 22);
    localHeader.writeUInt16LE(nameBuf.length, 26);
    localHeader.writeUInt16LE(0, 28); // extra len

    localParts.push(localHeader, nameBuf, compressed);

    // Central directory header (46 bytes + filename)
    const centralHeader = Buffer.alloc(46);
    centralHeader.writeUInt32LE(0x02014b50, 0);
    centralHeader.writeUInt16LE(20, 4); // version made by
    centralHeader.writeUInt16LE(20, 6); // version needed
    centralHeader.writeUInt16LE(0, 8); // flags
    centralHeader.writeUInt16LE(8, 10); // deflate
    centralHeader.writeUInt16LE(0, 12); // mod time
    centralHeader.writeUInt16LE(0x5421, 14); // mod date
    centralHeader.writeUInt32LE(crc, 16);
    centralHeader.writeUInt32LE(compressed.length, 20);
    centralHeader.writeUInt32LE(rawBuf.length, 24);
    centralHeader.writeUInt16LE(nameBuf.length, 28);
    centralHeader.writeUInt16LE(0, 30); // extra
    centralHeader.writeUInt16LE(0, 32); // comment
    centralHeader.writeUInt16LE(0, 34); // disk start
    centralHeader.writeUInt16LE(0, 36); // internal attrs
    centralHeader.writeUInt32LE(0, 38); // external attrs
    centralHeader.writeUInt32LE(offset, 42);

    centralParts.push(centralHeader, nameBuf);
    offset += localHeader.length + nameBuf.length + compressed.length;
  }

  const centralDir = Buffer.concat(centralParts);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(0, 4);
  eocd.writeUInt16LE(0, 6);
  eocd.writeUInt16LE(entries.length, 8);
  eocd.writeUInt16LE(entries.length, 10);
  eocd.writeUInt32LE(centralDir.length, 12);
  eocd.writeUInt32LE(offset, 16);
  eocd.writeUInt16LE(0, 20);

  return Buffer.concat([...localParts, centralDir, eocd]);
}

function escapeXml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function colLetter(colIdx) {
  let s = '';
  let n = colIdx + 1;
  while (n > 0) {
    const rem = (n - 1) % 26;
    s = String.fromCharCode(65 + rem) + s;
    n = Math.floor((n - 1) / 26);
  }
  return s;
}

function generateExcelBuffer(records) {
  const headers = [
    'Register Number',
    'Student Name',
    'Email',
    'Department',
    'Degree / Year',
    'Mobile',
    'Internship Title',
    'Company',
    'Domain / Category',
    'Mode',
    'Paid Status',
    'Stipend',
    'Duration',
    'Internshala URL',
    'Status',
    'Current Streak (Days)',
    'Total Daily Reports',
    'Admin Remarks',
  ];

  const rows = [headers];
  for (const r of records) {
    rows.push([
      r.registerNumber || '',
      r.fullName || '',
      r.email || '',
      r.department || '',
      `${r.degree || ''} ${r.academicYear || ''}`.trim(),
      r.mobileNumber || '',
      r.internshipTitle || 'Not Submitted',
      r.companyName || '-',
      r.category || '-',
      r.mode || '-',
      r.paidStatus || '-',
      r.stipend || '-',
      r.duration || '-',
      r.internshalaUrl || '-',
      r.applicationStatus || 'Not Submitted',
      String(r.currentStreak ?? 0),
      String(r.totalReports ?? 0),
      r.adminRemarks || '',
    ]);
  }

  let sheetRowsXml = '';
  rows.forEach((row, rIdx) => {
    const styleIdx = rIdx === 0 ? '1' : '0';
    let cellsXml = '';
    row.forEach((val, cIdx) => {
      const ref = `${colLetter(cIdx)}${rIdx + 1}`;
      if (rIdx > 0 && (cIdx === 15 || cIdx === 16)) {
        cellsXml += `<c r="${ref}" t="n"><v>${Number(val) || 0}</v></c>`;
      } else {
        cellsXml += `<c r="${ref}" t="inlineStr" s="${styleIdx}"><is><t>${escapeXml(val)}</t></is></c>`;
      }
    });
    sheetRowsXml += `<row r="${rIdx + 1}">${cellsXml}</row>`;
  });

  const colsXml = headers
    .map((_, i) => `<col min="${i + 1}" max="${i + 1}" width="${i === 6 || i === 13 ? 28 : 18}" customWidth="1"/>`)
    .join('');

  const sheetXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <cols>${colsXml}</cols>
  <sheetData>${sheetRowsXml}</sheetData>
</worksheet>`;

  const stylesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <fonts count="2">
    <font><sz val="11"/><name val="Calibri"/></font>
    <font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font>
  </fonts>
  <fills count="3">
    <fill><patternFill patternType="none"/></fill>
    <fill><patternFill patternType="gray125"/></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FF4F46E5"/></patternFill></fill>
  </fills>
  <borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders>
  <cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>
  <cellXfs count="2">
    <xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>
    <xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1"/>
  </cellXfs>
</styleSheet>`;

  const workbookXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <sheets><sheet name="InternPath Students" sheetId="1" r:id="rId1"/></sheets>
</workbook>`;

  const workbookRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>`;

  const rootRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
</Relationships>`;

  const contentTypesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>
  <Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
  <Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>
</Types>`;

  return buildZip([
    { name: '[Content_Types].xml', data: contentTypesXml },
    { name: '_rels/.rels', data: rootRelsXml },
    { name: 'xl/workbook.xml', data: workbookXml },
    { name: 'xl/_rels/workbook.xml.rels', data: workbookRelsXml },
    { name: 'xl/styles.xml', data: stylesXml },
    { name: 'xl/worksheets/sheet1.xml', data: sheetXml },
  ]);
}

// --- Pure Node PDF 1.4 Landscape Table Generator ---
function pdfEscape(str) {
  return String(str ?? '')
    .replace(/[^\x20-\x7E]/g, ' ')
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function truncateText(str, maxLen) {
  const s = String(str ?? '').trim();
  if (s.length <= maxLen) return s;
  return `${s.slice(0, Math.max(1, maxLen - 3))}...`;
}

function generatePdfBuffer(records) {
  const pageWidth = 842; // A4 Landscape
  const pageHeight = 595;
  const marginX = 32;
  const startY = 550;
  const rowHeight = 22;
  const rowsPerPage = 19;

  const cols = [
    { label: 'Reg No', x: marginX, max: 13 },
    { label: 'Student Name', x: marginX + 82, max: 18 },
    { label: 'Dept', x: marginX + 190, max: 12 },
    { label: 'Internship Title', x: marginX + 266, max: 26 },
    { label: 'Company', x: marginX + 426, max: 18 },
    { label: 'Domain', x: marginX + 534, max: 16 },
    { label: 'Status', x: marginX + 634, max: 12 },
    { label: 'Streak', x: marginX + 710, max: 7 },
    { label: 'Reports', x: marginX + 754, max: 7 },
  ];

  const chunks = [];
  if (records.length === 0) {
    chunks.push([]);
  } else {
    for (let i = 0; i < records.length; i += rowsPerPage) {
      chunks.push(records.slice(i, i + rowsPerPage));
    }
  }

  const pageStreams = chunks.map((pageRows, pageIdx) => {
    const cmds = [];
    // Header Banner
    cmds.push('0.31 0.27 0.90 rg');
    cmds.push(`${marginX} ${startY - 6} ${pageWidth - marginX * 2} 32 re f`);

    cmds.push('BT /F2 13 Tf 1 1 1 rg');
    cmds.push(`${marginX + 10} ${startY + 6} Td (InternPath - Student Internship Directory) Tj ET`);

    cmds.push('BT /F1 9 Tf 0.90 0.92 1 rg');
    cmds.push(
      `${pageWidth - marginX - 245} ${startY + 6} Td (Admin: Nishanth BL | 25UINT033 | Page ${pageIdx + 1}/${chunks.length}) Tj ET`
    );

    const metaY = startY - 22;
    cmds.push('BT /F1 8.5 Tf 0.35 0.38 0.45 rg');
    cmds.push(
      `${marginX} ${metaY} Td (Generated: ${pdfEscape(new Date().toLocaleString())} | Total Records: ${records.length}) Tj ET`
    );

    // Table Header Bar
    const tableTopY = metaY - 22;
    cmds.push('0.93 0.94 0.98 rg');
    cmds.push(`${marginX} ${tableTopY - 5} ${pageWidth - marginX * 2} 20 re f`);

    cmds.push('BT /F2 8.5 Tf 0.12 0.14 0.24 rg');
    for (const c of cols) {
      cmds.push(`1 0 0 1 ${c.x + 4} ${tableTopY + 2} Tm (${pdfEscape(c.label)}) Tj`);
    }
    cmds.push('ET');

    if (pageRows.length === 0) {
      cmds.push('BT /F1 10 Tf 0.4 0.4 0.45 rg');
      cmds.push(`1 0 0 1 ${marginX + 10} ${tableTopY - 30} Tm (No student records match the current filter.) Tj ET`);
    } else {
      pageRows.forEach((r, idx) => {
        const y = tableTopY - (idx + 1) * rowHeight;
        if (idx % 2 === 1) {
          cmds.push('0.97 0.98 0.99 rg');
          cmds.push(`${marginX} ${y - 5} ${pageWidth - marginX * 2} ${rowHeight} re f`);
        }
        cmds.push('0.88 0.90 0.94 RG 0.5 w');
        cmds.push(`${marginX} ${y - 5} m ${pageWidth - marginX} ${y - 5} l S`);

        const values = [
          r.registerNumber || '-',
          r.fullName || '-',
          r.department || '-',
          r.internshipTitle || 'Not Submitted',
          r.companyName || '-',
          r.category || '-',
          r.applicationStatus || 'Pending',
          `${r.currentStreak ?? 0}d`,
          `${r.totalReports ?? 0}`,
        ];

        cmds.push('BT /F1 8 Tf 0.12 0.14 0.20 rg');
        cols.forEach((c, ci) => {
          const text = pdfEscape(truncateText(values[ci], c.max));
          cmds.push(`1 0 0 1 ${c.x + 4} ${y + 2} Tm (${text}) Tj`);
        });
        cmds.push('ET');
      });
    }

    return cmds.join('\n');
  });

  // Assemble PDF objects
  // 1: Catalog, 2: Pages, 3: Font Regular (Helvetica), 4: Font Bold (Helvetica-Bold)
  // For each page i: pageObj = 5 + i*2, contentObj = 6 + i*2
  const objects = [];
  const pageRefs = [];
  pageStreams.forEach((_, idx) => {
    pageRefs.push(`${5 + idx * 2} 0 R`);
  });

  objects.push('1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj');
  objects.push(`2 0 obj << /Type /Pages /Kids [${pageRefs.join(' ')}] /Count ${pageStreams.length} >> endobj`);
  objects.push('3 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj');
  objects.push('4 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >> endobj');

  pageStreams.forEach((stream, idx) => {
    const pageId = 5 + idx * 2;
    const contentId = 6 + idx * 2;
    const streamBuf = Buffer.from(stream, 'utf8');
    objects.push(
      `${pageId} 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageWidth} ${pageHeight}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${contentId} 0 R >> endobj`
    );
    objects.push(
      `${contentId} 0 obj << /Length ${streamBuf.length} >>\nstream\n${stream}\nendstream endobj`
    );
  });

  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  for (const obj of objects) {
    offsets.push(Buffer.byteLength(pdf, 'utf8'));
    pdf += `${obj}\n`;
  }
  const xrefOffset = Buffer.byteLength(pdf, 'utf8');
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer << /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  return Buffer.from(pdf, 'utf8');
}

module.exports = {
  buildZip,
  generateExcelBuffer,
  generatePdfBuffer,
};
