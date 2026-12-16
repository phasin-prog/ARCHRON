# VOLUME 10 - Icon & Semiotic Bible
## มหาคัมภีร์สัญวิทยา เรขาคณิตทางสายตา และระบบไอคอนเชิงสถาบันของ Archron Protokalia

> **คติพจน์:** *"Never choose a symbol because it looks beautiful. Choose it because it expresses knowledge."*
> อย่าเลือกสัญลักษณ์เพียงเพราะมันดูสวยงาม แต่จงเลือกเพราะมันถ่ายทอดคุณค่าและความหมายทางปัญญาได้อย่างแม่นยำ
>
> **หมายเหตุฉบับนี้:** เอกสารต้นฉบับได้รับผ่านคำสั่งงาน (2026-12-16) - ไฟล์นี้บันทึกสาระสำคัญและการแปลงเป็นโค้ดจริงไว้ครบถ้วน usable; ข้อความเต็มต้นฉบับอยู่ในประวัติคำสั่งงาน

---

## PART 1 - ปรัชญาสัญวิทยาและลำดับชั้น 5 ระดับ

- **Peirce Triad:** Icon (รูปเหมือน - หนังสือ = Book, แว่น = Search) · Index (ดรรชนีทิศทาง - ลูกศร, ชั่วโมงทราย) · Symbol (กติกาเชิงปัญญา - Crystal = มโนทัศน์, Orbit = ทฤษฎี, Labyrinth = ปรัมปรา)
- **Wittgenstein Grammar:** `1 สัญลักษณ์ = 1 ความหมายทั้งระบบ (Zero Polysemy Drift)` - ห้ามใช้รูปเดียวกันแทนสองความหมาย (เช่น Bookmark ส่วนตัว ≠ SourceRef บรรณานุกรม)
- **Tier 1** Brand Crest (Open Book / Spiral of Becoming) · **Tier 2** Epistemic & Source Glyphs (แยกด้วยรูปทรง ไม่ใช่สี) · **Tier 3** Knowledge Objects + 9 Disciplines · **Tier 4** Academy/Lexicon/Lab/Vault · **Tier 5** Navigation & Controls (hit area ≥44×44)
- **Anti-patterns:** ห้าม Emoji เป็นไอคอน, ห้าม Icon Fonts/CDN (ขัด Zero-API), สไตล์ *Archival Engraving Stroke-First* (`fill="none"`, `currentColor`)

## PART 2 - เรขาคณิตทางสายตา

- Canvas `24×24`, Safe Padding `2px` (Live Area 20×20)
- Keylines: วงกลม Ø20 · สี่เหลี่ยม 18×18 · แนวตั้ง 16×20 · แนวนอน 20×16
- Optical stroke: 16px→1.85-2.0 · 20px→1.65-1.75 · **24px→1.5 (canonical)** · 32-48px→1.25-1.35 · 64px+→1.0-1.15 - ในโค้ดจริงชดเชยผ่าน `stroke-width` ต่อ `.ds-icon-*` ใน `icons.css`
- จับคู่ไทย: ไอคอนกลางแกนพยัญชนะ (`inline-flex items-center`), gap 6px (ปุ่ม/badge) / 8px (หัวข้อ/เมนู), letter-spacing ไทย = 0

## PART 3 - Semantic Icon Registry (แปลงเป็นโค้ดแล้วที่ `src/components/icons.tsx`)

- **หมวด A สถานะความรู้ (Shape-Coded):** `PrimarySourceIcon` = วงกลม+จุดกลาง+ติ๊ก 4 ทิศ (EpistemicAnchor) · `InterpretationIcon` = แว่นขยายทับเอกสาร · `PropositionOrbitIcon` = วงโคจรเส้นประเปิดช่อง (ใหม่) · `SynthesisIcon` = สามเหลี่ยมประสานจุดยอด จุดกลาง
- **หมวด B วัตถุความรู้:** Concept=Crystal (ผลึกหกเหลี่ยม+เส้น facet), Person=Bust บนแท่น, School=Temple (หน้าจั่ว+เสา), Book=หนังสือเปิด, Library=กล่องคลังสันหนังสือ, Collection=ชั้นซ้อน, SourceRef=เอกสาร+ริบบิ้นมุม (แยกจาก Bookmark ส่วนตัวชัด), KnowledgeHub=โหนดกลาง+4 โหนดรอบ
- **หมวด C 9 สาขา:** Psychology=กระจกเงาครึ่งวง, Philosophy=ตราชั่ง, History=นาฬิกาทราย, Religion=วงซ้อน+แกน, Mythology=เขาวงกต, Anthropology=เสา+สามบุคคล, Linguistics=ม้วนคัมภีร์, Neuroscience=โหนดแอกซอน 3 แขนง (ใหม่ `NeuroscienceIcon`), AI=Lattice Grid
- **หมวด D ชุดใหม่ (Tier 4):** `EtymologyRootIcon`, `PolysemySplitIcon`, `ParadigmCollisionIcon`, `AvoidRenderingIcon`, `DialecticalOppositeIcon`, `SocraticGateIcon`, `FsrsLoopIcon`, `CalibrationCurveIcon`, `MicroLabIcon`, `UncertaintyBandIcon`, `LocalVaultIcon`, `OfflineReadyIcon`, `ZeroApiShieldIcon`
- **หมวด E deprecated:** `LoginIcon`/`LogoutIcon`/`NotificationIcon` ยังคง export ไว้ไม่ให้โค้ดเดิมพัง แต่ห้ามใช้ใน UI ใหม่ (Phase 5 ถอด Cloud Auth แล้วแทนด้วย LocalVault) - ห้าม Badge แดงเร่งเร้า
- **หมวด F สถานะ:** Idle stroke ประมาณ · Hover เปลี่ยนโทนสี 120ms · Active เติม fill (BookmarkActive) · Disabled opacity .38 · Reduced-motion ปิด transition

## PART 4 - สีและการเข้าถึง

- ไอคอนมีป้ายกำกับ: WCAG ≥3:1 และ APCA $L^c \ge 45$ · ไอคอนเดี่ยว: APCA $L^c \ge 60$ ทุกธีม
- Hit area ของปุ่มครอบไอคอนเดี่ยว ≥44×44 เสมอ (ตัวไอคอน 20-24px ได้)
- ไอคอนคู่ข้อความ = `aria-hidden`; ไอคอนปุ่มเดี่ยว = ปุ่มต้องมี `aria-label` ไทยระบุการกระทำ

## PART 5 - สัญญา SVG Zero-API

- ทุกไอคอนเป็น React component รับ `{ className = "ds-icon ds-icon-md", style }`, `viewBox 24`, `fill none`, `stroke currentColor`, round cap/join (factory `define()` ในไฟล์เดียวกันคือการบังคับสัญญานี้เชิงโครงสร้าง)
- ไม่มี `<title>/<desc>/id/width/height` แข็งบน root, พิกัดทศนิยม ≤2 ตำแหน่ง, เป้าหมาย <1KB gzipped/ไอคอน, โหลด 0 external requests

## PART 6 - เกณฑ์ตรวจอัตโนมัติ

- Vitest: ทุกไอคอนมี viewBox/currentColor/canonical stroke, ห้าม hex hardcode ในไฟล์ไอคอน, glyph คู่ที่เคยซ้ำต้อง path ต่างกัน, ไอคอนหมวด D ครบตามทะเบียน - อยู่ใน `tests/unit/design-system/gestalt-icon-leading.test.ts`
- Playwright: ปุ่มไอคอนเดี่ยวต้อง ≥44×44 + aria-label ไม่ว่าง, ห้าม network ออกนอกเครื่องโหลดฟอนต์/sprite/emoji

## การแปลงเป็นโค้ดรอบนี้ (2026-12-16)

เขียน `src/components/icons.tsx` ใหม่ทั้งไฟล์ (~110 exports: ชุดเดิม 94 ชื่อคงไว้ครบ + ใหม่ 15) ด้วย factory `define()` อันเดียว, keyline ตาม PART 2, stroke canonical 1.5 + optical compensation ใน `icons.css`, ลงทะเบียนหน้า `/icons` ครบทุกตัวและถ่ายภาพยืนยันที่ 320/1024/1440
