import zlib from 'node:zlib';

// =========================================================================
// Pure Node.js OOXML (.xlsx) Generator with Styling & Excel Dropdowns
// Produces 100% spec-compliant Excel workbooks readable by Microsoft Excel,
// Google Sheets, LibreOffice Calc, and SheetJS without external binaries.
// =========================================================================

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) {
      c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    }
    table[i] = c >>> 0;
  }
  return table;
})();

function crc32(buf) {
  let crc = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    crc = CRC_TABLE[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function escapeXml(val) {
  return String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function colIndexToLetter(index) {
  let n = index + 1;
  let letters = '';
  while (n > 0) {
    const rem = (n - 1) % 26;
    letters = String.fromCharCode(65 + rem) + letters;
    n = Math.floor((n - 1) / 26);
  }
  return letters;
}

function createZipBuffer(entries) {
  const localChunks = [];
  const centralChunks = [];
  let offset = 0;

  for (const entry of entries) {
    const nameBuf = Buffer.from(entry.name, 'utf8');
    const rawBuf = Buffer.isBuffer(entry.content)
      ? entry.content
      : Buffer.from(entry.content, 'utf8');
    const compBuf = zlib.deflateRawSync(rawBuf);
    const crc = crc32(rawBuf);

    // Local File Header (30 bytes + filename)
    const localHeader = Buffer.alloc(30);
    localHeader.writeUInt32LE(0x04034b50, 0); // signature
    localHeader.writeUInt16LE(20, 4);         // version needed
    localHeader.writeUInt16LE(0x0800, 6);     // UTF-8 flag
    localHeader.writeUInt16LE(8, 8);          // deflate
    localHeader.writeUInt16LE(0, 10);         // mod time
    localHeader.writeUInt16LE(0, 12);         // mod date
    localHeader.writeUInt32LE(crc, 14);
    localHeader.writeUInt32LE(compBuf.length, 18);
    localHeader.writeUInt32LE(rawBuf.length, 22);
    localHeader.writeUInt16LE(nameBuf.length, 26);
    localHeader.writeUInt16LE(0, 28);         // extra length

    localChunks.push(localHeader, nameBuf, compBuf);

    // Central Directory Header (46 bytes + filename)
    const centralHeader = Buffer.alloc(46);
    centralHeader.writeUInt32LE(0x02014b50, 0);
    centralHeader.writeUInt16LE(20, 4);       // version made by
    centralHeader.writeUInt16LE(20, 6);       // version needed
    centralHeader.writeUInt16LE(0x0800, 8);   // UTF-8 flag
    centralHeader.writeUInt16LE(8, 10);       // deflate
    centralHeader.writeUInt16LE(0, 12);       // mod time
    centralHeader.writeUInt16LE(0, 14);       // mod date
    centralHeader.writeUInt32LE(crc, 16);
    centralHeader.writeUInt32LE(compBuf.length, 20);
    centralHeader.writeUInt32LE(rawBuf.length, 24);
    centralHeader.writeUInt16LE(nameBuf.length, 28);
    centralHeader.writeUInt16LE(0, 30);       // extra len
    centralHeader.writeUInt16LE(0, 32);       // comment len
    centralHeader.writeUInt16LE(0, 34);       // disk start
    centralHeader.writeUInt16LE(0, 36);       // internal attrs
    centralHeader.writeUInt32LE(0, 38);       // external attrs
    centralHeader.writeUInt32LE(offset, 42);  // local header offset

    centralChunks.push(centralHeader, nameBuf);
    offset += localHeader.length + nameBuf.length + compBuf.length;
  }

  const centralDirBuf = Buffer.concat(centralChunks);
  const endRecord = Buffer.alloc(22);
  endRecord.writeUInt32LE(0x06054b50, 0);
  endRecord.writeUInt16LE(0, 4);
  endRecord.writeUInt16LE(0, 6);
  endRecord.writeUInt16LE(entries.length, 8);
  endRecord.writeUInt16LE(entries.length, 10);
  endRecord.writeUInt32LE(centralDirBuf.length, 12);
  endRecord.writeUInt32LE(offset, 16);
  endRecord.writeUInt16LE(0, 20);

  return Buffer.concat([...localChunks, centralDirBuf, endRecord]);
}

function buildStylesXml() {
  // Style IDs (cellXfs):
  // 0: Default body (TH Sarabun New 14pt, left aligned)
  // 1: Navy Header (Bold white text on #142B4A fill, thin borders, center)
  // 2: Sub-section / Royal Blue Header (Bold white text on #2563EB fill)
  // 3: Body cell with thin border (left aligned, wrapText)
  // 4: Body numeric / center cell with thin border
  // 5: Soft highlight note/example cell (#EFF6FF fill, thin border)
  // 6: Title banner (Bold Navy 16pt)
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <fonts count="4">
    <font><sz val="14"/><color rgb="FF1E293B"/><name val="TH Sarabun New"/></font>
    <font><b/><sz val="14"/><color rgb="FFFFFFFF"/><name val="TH Sarabun New"/></font>
    <font><b/><sz val="14"/><color rgb="FF142B4A"/><name val="TH Sarabun New"/></font>
    <font><b/><sz val="18"/><color rgb="FF142B4A"/><name val="TH Sarabun New"/></font>
  </fonts>
  <fills count="5">
    <fill><patternFill patternType="none"/></fill>
    <fill><patternFill patternType="gray125"/></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FF142B4A"/><bgColor indexed="64"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FF2563EB"/><bgColor indexed="64"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFEFF6FF"/><bgColor indexed="64"/></patternFill></fill>
  </fills>
  <borders count="2">
    <border><left/><right/><top/><bottom/><diagonal/></border>
    <border>
      <left style="thin"><color rgb="FFCBD5E1"/></left>
      <right style="thin"><color rgb="FFCBD5E1"/></right>
      <top style="thin"><color rgb="FFCBD5E1"/></top>
      <bottom style="thin"><color rgb="FFCBD5E1"/></bottom>
      <diagonal/>
    </border>
  </borders>
  <cellStyleXfs count="1">
    <xf numFmtId="0" fontId="0" fillId="0" borderId="0"/>
  </cellStyleXfs>
  <cellXfs count="7">
    <xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>
    <xf numFmtId="0" fontId="1" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1">
      <alignment horizontal="center" vertical="center" wrapText="1"/>
    </xf>
    <xf numFmtId="0" fontId="1" fillId="3" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1">
      <alignment horizontal="center" vertical="center" wrapText="1"/>
    </xf>
    <xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1" applyAlignment="1">
      <alignment horizontal="left" vertical="center" wrapText="1"/>
    </xf>
    <xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1" applyAlignment="1">
      <alignment horizontal="center" vertical="center" wrapText="1"/>
    </xf>
    <xf numFmtId="0" fontId="2" fillId="4" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1">
      <alignment horizontal="left" vertical="center" wrapText="1"/>
    </xf>
    <xf numFmtId="0" fontId="3" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1">
      <alignment horizontal="left" vertical="center"/>
    </xf>
  </cellXfs>
  <cellStyles count="1">
    <cellStyle name="Normal" xfId="0" builtinId="0"/>
  </cellStyles>
</styleSheet>`;
}

function buildWorksheetXml({ rows, colWidths = [], freezeTopRow = false, dataValidations = [] }) {
  const colsXml = colWidths.length
    ? `<cols>${colWidths
        .map(
          (w, idx) =>
            `<col min="${idx + 1}" max="${idx + 1}" width="${w}" customWidth="1"/>`
        )
        .join('')}</cols>`
    : '';

  const sheetViewsXml = freezeTopRow
    ? `<sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>`
    : `<sheetViews><sheetView workbookViewId="0"/></sheetViews>`;

  const sheetDataXml = rows
    .map((rowObj, rIdx) => {
      const rowNum = rIdx + 1;
      const heightAttr = rowObj.height ? ` ht="${rowObj.height}" customHeight="1"` : '';
      const cellsXml = rowObj.cells
        .map((cell, cIdx) => {
          const ref = `${colIndexToLetter(cIdx)}${rowNum}`;
          const styleAttr = cell.s !== undefined ? ` s="${cell.s}"` : '';
          if (cell.v === '' || cell.v === null || cell.v === undefined) {
            return `<c r="${ref}"${styleAttr}/>`;
          }
          if (typeof cell.v === 'number' && !Number.isNaN(cell.v)) {
            return `<c r="${ref}"${styleAttr}><v>${cell.v}</v></c>`;
          }
          return `<c r="${ref}" t="inlineStr"${styleAttr}><is><t xml:space="preserve">${escapeXml(cell.v)}</t></is></c>`;
        })
        .join('');
      return `<row r="${rowNum}"${heightAttr}>${cellsXml}</row>`;
    })
    .join('');

  const dvXml = dataValidations.length
    ? `<dataValidations count="${dataValidations.length}">${dataValidations
        .map(
          (dv) =>
            `<dataValidation type="list" allowBlank="${dv.allowBlank ? '1' : '0'}" showInputMessage="1" showErrorMessage="1" promptTitle="${escapeXml(
              dv.promptTitle || 'เลือกค่าจากรายการ'
            )}" prompt="${escapeXml(
              dv.prompt || 'กรุณาเลือกสถานะที่ระบบรองรับ'
            )}" errorTitle="ข้อมูลไม่ถูกต้อง" error="${escapeXml(
              dv.error || 'กรุณาเลือกค่าจากรายการ Dropdown ที่กำหนด'
            )}" sqref="${dv.sqref}"><formula1>${escapeXml(dv.formula1)}</formula1></dataValidation>`
        )
        .join('')}</dataValidations>`
    : '';

  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  ${sheetViewsXml}
  <sheetFormatPr defaultRowHeight="22"/>
  ${colsXml}
  <sheetData>${sheetDataXml}</sheetData>
  ${dvXml}
</worksheet>`;
}

/**
 * Build a complete, styled .xlsx workbook Buffer for TBL REG Grades/Training Import
 * with 3 sheets:
 *   1. ข้อมูลนำเข้า (with Excel Dropdown validation on Status column)
 *   2. คำแนะนำการกรอกข้อมูล (instructions + allowed status values)
 *   3. รหัสอ้างอิงระบบ (live employees & courses from DB)
 */
export function buildGradesImportTemplateXlsx({ employees = [], courses = [], sampleRows = [], allowedStatuses = [] }) {
  const statusList = allowedStatuses.length
    ? allowedStatuses
    : ['ผ่าน', 'ไม่ผ่าน', 'เรียนสำเร็จ', 'กำลังอบรม', 'ยังไม่เรียน', 'ไม่ผ่านเกณฑ์'];

  // Sheet 1: ข้อมูลนำเข้า
  const importHeaders = [
    'รหัสพนักงาน *',
    'ชื่อ-นามสกุล (อ้างอิง)',
    'รหัสหลักสูตร *',
    'ชื่อหลักสูตร (อ้างอิง)',
    'คะแนน Pre-Test (0-100) *',
    'คะแนน Post-Test (0-100) *',
    'สถานะ *',
    'วันที่สอบ (YYYY-MM-DD) *',
    'ชั่วโมงเรียน',
    'หมายเหตุ'
  ];

  const sheet1Rows = [
    {
      height: 30,
      cells: importHeaders.map((h) => ({ v: h, s: 1 }))
    },
    ...sampleRows.map((row) => ({
      height: 24,
      cells: [
        { v: row.empId, s: 4 },
        { v: row.name || '', s: 3 },
        { v: row.courseCode, s: 4 },
        { v: row.courseName || '', s: 3 },
        { v: Number(row.preTest), s: 4 },
        { v: Number(row.postTest), s: 4 },
        { v: row.statusLabel, s: 4 },
        { v: row.testDate, s: 4 },
        { v: Number(row.trainingHours) || 8, s: 4 },
        { v: row.note || '', s: 3 }
      ]
    }))
  ];

  const sheet1Xml = buildWorksheetXml({
    rows: sheet1Rows,
    colWidths: [18, 26, 18, 42, 22, 22, 18, 24, 15, 32],
    freezeTopRow: true,
    dataValidations: [
      {
        sqref: 'G2:G500',
        allowBlank: false,
        promptTitle: 'เลือกสถานะ',
        prompt: `เลือกจากรายการ: ${statusList.join(', ')}`,
        error: `สถานะต้องเป็นหนึ่งใน: ${statusList.join(', ')}`,
        formula1: `'คำแนะนำการกรอกข้อมูล'!$B$15:$B$${14 + statusList.length}`
      }
    ]
  });

  // Sheet 2: คำแนะนำการกรอกข้อมูล
  const sheet2Rows = [
    { height: 32, cells: [{ v: 'คู่มือการใช้งาน Template นำเข้าข้อมูลผลการเรียน (TBL REG)', s: 6 }] },
    { height: 24, cells: [{ v: 'กรุณากรอกข้อมูลในชีต "ข้อมูลนำเข้า" โดยคงชื่อหัวคอลัมน์ในแถวที่ 1 ไว้ตามเดิม', s: 5 }, { v: '', s: 5 }, { v: '', s: 5 }] },
    { height: 12, cells: [{ v: '' }] },
    {
      height: 28,
      cells: [
        { v: 'คอลัมน์', s: 1 },
        { v: 'ความจำเป็น', s: 1 },
        { v: 'คำอธิบายและรูปแบบที่ถูกต้อง', s: 1 }
      ]
    },
    { height: 24, cells: [{ v: 'รหัสพนักงาน', s: 5 }, { v: 'จำเป็น (*)', s: 4 }, { v: 'ต้องตรงกับรหัสพนักงานที่มีอยู่ในระบบ (ดูได้จากชีต "รหัสอ้างอิงระบบ") เช่น EMP001', s: 3 }] },
    { height: 24, cells: [{ v: 'ชื่อ-นามสกุล (อ้างอิง)', s: 5 }, { v: 'ไม่บังคับ', s: 4 }, { v: 'ช่วยให้อ่านง่าย หากเว้นว่างระบบจะดึงชื่อจริงจากฐานข้อมูลให้อัตโนมัติ', s: 3 }] },
    { height: 24, cells: [{ v: 'รหัสหลักสูตร', s: 5 }, { v: 'จำเป็น (*)', s: 4 }, { v: 'ต้องตรงกับรหัสหลักสูตรในระบบ (ดูได้จากชีต "รหัสอ้างอิงระบบ") เช่น DRV-101, TRN-101', s: 3 }] },
    { height: 24, cells: [{ v: 'ชื่อหลักสูตร (อ้างอิง)', s: 5 }, { v: 'ไม่บังคับ', s: 4 }, { v: 'ระบบจะเชื่อมโยงชื่อหลักสูตรจริงจากรหัสหลักสูตรอัตโนมัติ', s: 3 }] },
    { height: 24, cells: [{ v: 'คะแนน Pre-Test / Post-Test', s: 5 }, { v: 'จำเป็น (*)', s: 4 }, { v: 'กรอกตัวเลขในช่วง 0 ถึง 100 เท่านั้น (เกณฑ์ผ่านมาตรฐาน Post-Test >= 70)', s: 3 }] },
    { height: 24, cells: [{ v: 'สถานะ', s: 5 }, { v: 'จำเป็น (*)', s: 4 }, { v: 'เลือกจาก Dropdown ในคอลัมน์ G (รายการสถานะที่ระบบรองรับอยู่ด้านล่าง)', s: 3 }] },
    { height: 24, cells: [{ v: 'วันที่สอบ', s: 5 }, { v: 'จำเป็น (*)', s: 4 }, { v: 'รูปแบบ YYYY-MM-DD (ค.ศ.) เช่น 2026-11-24 หรือ DD/MM/YYYY', s: 3 }] },
    { height: 24, cells: [{ v: 'เงื่อนไขเพิ่มใหม่ / แก้ไข', s: 5 }, { v: 'อัตโนมัติ', s: 4 }, { v: 'ระบบใช้ "รหัสพนักงาน + รหัสหลักสูตร" ตรวจสอบ หากยังไม่มีจะเป็น "เพิ่มใหม่" หากมีอยู่แล้วและข้อมูลเปลี่ยนจะเป็น "แก้ไข"', s: 3 }] },
    { height: 14, cells: [{ v: '' }] },
    {
      height: 28,
      cells: [
        { v: 'ลำดับ', s: 2 },
        { v: 'รายการสถานะที่ระบบรองรับ (Dropdown)', s: 2 },
        { v: 'คำอธิบายการจับคู่สถานะในระบบ', s: 2 }
      ]
    },
    ...statusList.map((st, idx) => {
      const descMap = {
        'ผ่าน': 'ผลการทดสอบผ่านเกณฑ์ (Passed)',
        'ไม่ผ่าน': 'ผลการทดสอบไม่ผ่านเกณฑ์ (Failed)',
        'เรียนสำเร็จ': 'อบรมและทดสอบสำเร็จ (Passed)',
        'กำลังอบรม': 'อยู่ระหว่างการอบรม/เรียน (In Progress)',
        'ยังไม่เรียน': 'ยังไม่ได้เริ่มอบรม (Not Started)',
        'ไม่ผ่านเกณฑ์': 'ไม่ผ่านเกณฑ์การประเมิน (Failed)'
      };
      return {
        height: 24,
        cells: [
          { v: idx + 1, s: 4 },
          { v: st, s: 4 },
          { v: descMap[st] || 'สถานะมาตรฐานระบบ TBL REG', s: 3 }
        ]
      };
    })
  ];

  const sheet2Xml = buildWorksheetXml({
    rows: sheet2Rows,
    colWidths: [28, 34, 72],
    freezeTopRow: false
  });

  // Sheet 3: รหัสอ้างอิงระบบ (Employees & Courses)
  const maxRefLen = Math.max(employees.length, courses.length, 1);
  const sheet3Rows = [
    {
      height: 28,
      cells: [
        { v: 'รหัสพนักงาน', s: 1 },
        { v: 'ชื่อ-นามสกุล', s: 1 },
        { v: 'แผนก / สังกัด', s: 1 },
        { v: '', s: 0 },
        { v: 'รหัสหลักสูตร', s: 2 },
        { v: 'ชื่อหลักสูตร', s: 2 },
        { v: 'ชั่วโมงเรียนมาตรฐาน', s: 2 }
      ]
    }
  ];

  for (let i = 0; i < maxRefLen; i++) {
    const emp = employees[i];
    const course = courses[i];
    sheet3Rows.push({
      height: 22,
      cells: [
        { v: emp ? emp.empId : '', s: emp ? 4 : 0 },
        { v: emp ? emp.name : '', s: emp ? 3 : 0 },
        { v: emp ? emp.dept : '', s: emp ? 3 : 0 },
        { v: '', s: 0 },
        { v: course ? course.code : '', s: course ? 4 : 0 },
        { v: course ? course.name : '', s: course ? 3 : 0 },
        { v: course ? Number(course.totalHours) || 8 : '', s: course ? 4 : 0 }
      ]
    });
  }

  const sheet3Xml = buildWorksheetXml({
    rows: sheet3Rows,
    colWidths: [16, 28, 30, 4, 16, 46, 20],
    freezeTopRow: true
  });

  const contentTypesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>
  <Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>
  <Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
  <Override PartName="/xl/worksheets/sheet2.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
  <Override PartName="/xl/worksheets/sheet3.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
</Types>`;

  const rootRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
</Relationships>`;

  const workbookXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <sheets>
    <sheet name="ข้อมูลนำเข้า" sheetId="1" r:id="rId1"/>
    <sheet name="คำแนะนำการกรอกข้อมูล" sheetId="2" r:id="rId2"/>
    <sheet name="รหัสอ้างอิงระบบ" sheetId="3" r:id="rId3"/>
  </sheets>
</workbook>`;

  const workbookRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet2.xml"/>
  <Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet3.xml"/>
  <Relationship Id="rId4" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>`;

  return createZipBuffer([
    { name: '[Content_Types].xml', content: contentTypesXml },
    { name: '_rels/.rels', content: rootRelsXml },
    { name: 'xl/workbook.xml', content: workbookXml },
    { name: 'xl/_rels/workbook.xml.rels', content: workbookRelsXml },
    { name: 'xl/styles.xml', content: buildStylesXml() },
    { name: 'xl/worksheets/sheet1.xml', content: sheet1Xml },
    { name: 'xl/worksheets/sheet2.xml', content: sheet2Xml },
    { name: 'xl/worksheets/sheet3.xml', content: sheet3Xml }
  ]);
}


/**
 * Build the SINGLE SHARED .xlsx Template Workbook used by BOTH:
 *   1. หน้าจัดการการลงทะเบียน (Registration Management)
 *   2. หน้าจัดการสถานะการอบรม (Training Status Management)
 *
 * File Name: TBL_REG_Shared_Registration_Status_Template.xlsx
 * Exact 11 Columns:
 *   ลำดับ | รหัสพนักงาน | ชื่อ-นามสกุลพนักงาน | รหัสหลักสูตร | ชื่อหลักสูตร |
 *   สถานะการลงทะเบียน | สถานะการเรียนรู้ | วันที่ลงทะเบียน | วันที่เรียนเสร็จ | วันหมดอายุ | หมายเหตุ
 */
export function buildSharedRegStatusTemplateXlsx({
  employees = [],
  courses = [],
  sampleRows = []
}) {
  const regStatuses = ['ลงทะเบียน', 'ไม่ลงทะเบียน'];
  const learningStatuses = ['กำลังเรียน', 'ยังไม่เรียน', 'เรียนเสร็จ'];

  // Sheet 1: ข้อมูลนำเข้า (exact 11 columns matching TBL_REG_Shared_Registration_Status_Template.xlsx)
  const importHeaders = [
    'ลำดับ',
    'รหัสพนักงาน',
    'ชื่อ-นามสกุลพนักงาน',
    'รหัสหลักสูตร',
    'ชื่อหลักสูตร',
    'สถานะการลงทะเบียน',
    'สถานะการเรียนรู้',
    'วันที่ลงทะเบียน',
    'วันที่เรียนเสร็จ',
    'วันหมดอายุ',
    'หมายเหตุ'
  ];

  const sheet1Rows = [
    {
      height: 30,
      cells: importHeaders.map((h) => ({ v: h, s: 1 }))
    },
    ...sampleRows.map((row, idx) => ({
      height: 24,
      cells: [
        { v: row.seq ?? idx + 1, s: 4 },
        { v: row.empId || '', s: 4 },
        { v: row.employeeName || '', s: 3 },
        { v: row.courseCode || '', s: 4 },
        { v: row.courseName || '', s: 3 },
        { v: row.registrationStatus || '', s: 4 },
        { v: row.learningStatus || '', s: 4 },
        { v: row.registrationDate || '', s: 4 },
        { v: row.completedDate || '', s: 4 },
        { v: row.expiryDate || '', s: 4 },
        { v: row.note || '', s: 3 }
      ]
    }))
  ];

  // Add empty styled template rows for convenient filling
  for (let i = 0; i < 15; i++) {
    sheet1Rows.push({
      height: 22,
      cells: [
        { v: '', s: 4 },
        { v: '', s: 4 },
        { v: '', s: 3 },
        { v: '', s: 4 },
        { v: '', s: 3 },
        { v: '', s: 4 },
        { v: '', s: 4 },
        { v: '', s: 4 },
        { v: '', s: 4 },
        { v: '', s: 4 },
        { v: '', s: 3 }
      ]
    });
  }

  const sheet1Xml = buildWorksheetXml({
    rows: sheet1Rows,
    colWidths: [10, 18, 28, 18, 42, 22, 20, 18, 18, 18, 30],
    freezeTopRow: true,
    dataValidations: [
      {
        sqref: 'F2:F500',
        formula1: `"${regStatuses.join(',')}"`,
        allowBlank: true,
        promptTitle: 'สถานะการลงทะเบียน',
        prompt: `เลือกค่าจากรายการ: ${regStatuses.join(' / ')}`,
        error: `กรุณาเลือกเฉพาะค่าที่กำหนด: ${regStatuses.join(' หรือ ')}`
      },
      {
        sqref: 'G2:G500',
        formula1: `"${learningStatuses.join(',')}"`,
        allowBlank: true,
        promptTitle: 'สถานะการเรียนรู้',
        prompt: `เลือกค่าจากรายการ: ${learningStatuses.join(' / ')}`,
        error: `กรุณาเลือกเฉพาะค่าที่กำหนด: ${learningStatuses.join(', ')}`
      }
    ]
  });

  // Sheet 2: คำแนะนำการกรอกข้อมูล
  const guideRows = [
    {
      height: 30,
      cells: [
        { v: 'คู่มือการใช้งาน Template กลาง (ใช้ร่วมกันระหว่างหน้าจัดการการลงทะเบียน และหน้าจัดการสถานะการอบรม)', s: 1 },
        { v: '', s: 1 },
        { v: '', s: 1 },
        { v: '', s: 1 }
      ]
    },
    {
      height: 24,
      cells: [
        { v: 'คอลัมน์', s: 2 },
        { v: 'ขอบเขตที่ใช้งาน', s: 2 },
        { v: 'รูปแบบ / ค่าที่รองรับ', s: 2 },
        { v: 'คำอธิบาย', s: 2 }
      ]
    },
    {
      height: 24,
      cells: [
        { v: 'ลำดับ', s: 3 },
        { v: 'อ้างอิง', s: 4 },
        { v: 'ตัวเลข 1, 2, 3...', s: 3 },
        { v: 'ลำดับรายการในไฟล์ (ไม่บังคับกรอก)', s: 3 }
      ]
    },
    {
      height: 24,
      cells: [
        { v: 'รหัสพนักงาน', s: 3 },
        { v: 'จำเป็นทั้ง 2 หน้า', s: 4 },
        { v: 'เช่น EMP001, EMP002', s: 3 },
        { v: 'ต้องมีอยู่ในฐานข้อมูลพนักงานจริง (ใช้คู่กับรหัสหลักสูตรเพื่อป้องกันข้อมูลซ้ำ)', s: 3 }
      ]
    },
    {
      height: 24,
      cells: [
        { v: 'ชื่อ-นามสกุลพนักงาน', s: 3 },
        { v: 'อ้างอิง', s: 4 },
        { v: 'ข้อความ', s: 3 },
        { v: 'ระบบจะอ้างอิงชื่อจริงจากฐานข้อมูลพนักงานอัตโนมัติตามรหัสพนักงาน', s: 3 }
      ]
    },
    {
      height: 24,
      cells: [
        { v: 'รหัสหลักสูตร', s: 3 },
        { v: 'จำเป็นทั้ง 2 หน้า', s: 4 },
        { v: 'เช่น TRN-101, SEC-101', s: 3 },
        { v: 'ต้องมีอยู่ในฐานข้อมูลหลักสูตรของระบบ (ดูรายการในชีต "รหัสอ้างอิงระบบ")', s: 3 }
      ]
    },
    {
      height: 24,
      cells: [
        { v: 'ชื่อหลักสูตร', s: 3 },
        { v: 'อ้างอิง', s: 4 },
        { v: 'ข้อความ', s: 3 },
        { v: 'ระบบจะอ้างอิงชื่อหลักสูตรจริงจากรหัสหลักสูตรอัตโนมัติ', s: 3 }
      ]
    },
    {
      height: 26,
      cells: [
        { v: 'สถานะการลงทะเบียน', s: 3 },
        { v: 'หน้าจัดการการลงทะเบียน (จำเป็น)', s: 4 },
        { v: 'ลงทะเบียน / ไม่ลงทะเบียน', s: 3 },
        { v: 'เลือกจาก Dropdown ในช่อง F — เมื่อนำเข้าในหน้าลงทะเบียนจะไม่แก้ไขข้อมูลสถานะการอบรม', s: 3 }
      ]
    },
    {
      height: 26,
      cells: [
        { v: 'สถานะการเรียนรู้', s: 3 },
        { v: 'หน้าจัดการสถานะการอบรม (จำเป็น)', s: 4 },
        { v: 'กำลังเรียน / ยังไม่เรียน / เรียนเสร็จ', s: 3 },
        { v: 'เลือกจาก Dropdown ในช่อง G — เมื่อนำเข้าในหน้าสถานะอบรมจะไม่แก้ไขข้อมูลการลงทะเบียน', s: 3 }
      ]
    },
    {
      height: 24,
      cells: [
        { v: 'วันที่ลงทะเบียน', s: 3 },
        { v: 'หน้าจัดการการลงทะเบียน', s: 4 },
        { v: 'YYYY-MM-DD (เช่น 2026-11-20)', s: 3 },
        { v: 'วันที่พนักงานลงทะเบียนเข้าอบรม (ปี ค.ศ.)', s: 3 }
      ]
    },
    {
      height: 24,
      cells: [
        { v: 'วันที่เรียนเสร็จ', s: 3 },
        { v: 'หน้าจัดการสถานะการอบรม', s: 4 },
        { v: 'YYYY-MM-DD (เช่น 2026-11-25)', s: 3 },
        { v: 'วันที่เรียนจบหลักสูตร (กรณีสถานะเป็น เรียนเสร็จ)', s: 3 }
      ]
    },
    {
      height: 24,
      cells: [
        { v: 'วันหมดอายุ', s: 3 },
        { v: 'หน้าจัดการสถานะการอบรม', s: 4 },
        { v: 'YYYY-MM-DD (เช่น 2027-11-25)', s: 3 },
        { v: 'วันหมดอายุใบรับรอง/ผลการอบรม (ต้องไม่น้อยกว่าวันที่เรียนเสร็จ)', s: 3 }
      ]
    },
    {
      height: 24,
      cells: [
        { v: 'หมายเหตุ', s: 3 },
        { v: 'ไม่บังคับ', s: 4 },
        { v: 'ข้อความอิสระ', s: 3 },
        { v: 'บันทึกเพิ่มเติมเฉพาะรายการนั้น', s: 3 }
      ]
    },
    { height: 14, cells: [{ v: '', s: 0 }] },
    {
      height: 26,
      cells: [
        { v: 'หลักการแยกขอบเขตข้อมูลอัตโนมัติ (Non-Destructive Import)', s: 5 },
        { v: '1. นำเข้าในหน้าจัดการการลงทะเบียน → อัปเดตเฉพาะฐานข้อมูลการลงทะเบียน ไม่ลบ/แก้ไขข้อมูลสถานะการเรียนรู้', s: 5 },
        { v: '2. นำเข้าในหน้าจัดการสถานะการอบรม → อัปเดตเฉพาะฐานข้อมูลสถานะการอบรม ไม่ลบ/แก้ไขข้อมูลการลงทะเบียน', s: 5 },
        { v: '3. จับคู่ด้วย (รหัสพนักงาน + รหัสหลักสูตร) เพื่อป้องกันรายการซ้ำทุกกรณี', s: 5 }
      ]
    }
  ];

  const sheet2Xml = buildWorksheetXml({
    rows: guideRows,
    colWidths: [24, 30, 34, 56],
    freezeTopRow: true
  });

  // Sheet 3: รหัสอ้างอิงระบบ
  const sheet3Rows = [
    {
      height: 28,
      cells: [
        { v: 'รหัสพนักงาน (Employee ID)', s: 1 },
        { v: 'ชื่อ-นามสกุล', s: 1 },
        { v: 'แผนก / หน่วยงาน', s: 1 },
        { v: '', s: 0 },
        { v: 'รหัสหลักสูตร (Course Code)', s: 1 },
        { v: 'ชื่อหลักสูตร', s: 1 },
        { v: 'ชั่วโมงเรียนมาตรฐาน', s: 1 }
      ]
    }
  ];

  const maxLen = Math.max(employees.length, courses.length);
  for (let i = 0; i < maxLen; i++) {
    const emp = employees[i];
    const course = courses[i];
    sheet3Rows.push({
      height: 22,
      cells: [
        { v: emp ? emp.empId : '', s: emp ? 4 : 0 },
        { v: emp ? emp.name : '', s: emp ? 3 : 0 },
        { v: emp ? emp.dept : '', s: emp ? 3 : 0 },
        { v: '', s: 0 },
        { v: course ? course.code : '', s: course ? 4 : 0 },
        { v: course ? course.name : '', s: course ? 3 : 0 },
        { v: course ? Number(course.totalHours) || 12 : '', s: course ? 4 : 0 }
      ]
    });
  }

  const sheet3Xml = buildWorksheetXml({
    rows: sheet3Rows,
    colWidths: [18, 28, 30, 4, 18, 46, 20],
    freezeTopRow: true
  });

  const contentTypesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>
  <Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>
  <Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
  <Override PartName="/xl/worksheets/sheet2.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
  <Override PartName="/xl/worksheets/sheet3.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
</Types>`;

  const rootRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
</Relationships>`;

  const workbookXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <sheets>
    <sheet name="ข้อมูลนำเข้า" sheetId="1" r:id="rId1"/>
    <sheet name="คำแนะนำการกรอกข้อมูล" sheetId="2" r:id="rId2"/>
    <sheet name="รหัสอ้างอิงระบบ" sheetId="3" r:id="rId3"/>
  </sheets>
</workbook>`;

  const workbookRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet2.xml"/>
  <Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet3.xml"/>
  <Relationship Id="rId4" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>`;

  return createZipBuffer([
    { name: '[Content_Types].xml', content: contentTypesXml },
    { name: '_rels/.rels', content: rootRelsXml },
    { name: 'xl/workbook.xml', content: workbookXml },
    { name: 'xl/_rels/workbook.xml.rels', content: workbookRelsXml },
    { name: 'xl/styles.xml', content: buildStylesXml() },
    { name: 'xl/worksheets/sheet1.xml', content: sheet1Xml },
    { name: 'xl/worksheets/sheet2.xml', content: sheet2Xml },
    { name: 'xl/worksheets/sheet3.xml', content: sheet3Xml }
  ]);
}
