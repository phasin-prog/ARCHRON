# VOLUME 01 — Philosophy, Epistemology & Institutional Governance
## ปรัชญา ญาณวิทยา และรัฐธรรมนูญธรรมาภิบาลแห่ง Archron Protokalia

> **บทนำ:** เว็บแอปที่ไร้ปรัชญาเป็นฐานจะกลายเป็นเพียง "กล่องแสดงข้อความ" ที่ไหลตามกระแส UX ชั่วคราว เล่มนี้วางรากฐานว่า *เหตุใด* กฎทุกข้อใน Archron Protokalia จึงต้องสอดคล้องกับสัจพจน์ทางปรัชญาและธรรมาภิบาลระดับสถาบัน

---

## 1. แก่นธรรมาภิบาล 8 เสาหลัก (`ARCHRON_GOVERNANCE.md`)

`Archron Protokalia` ดำเนินการภายใต้คติพจน์สูงสุด:
> **Intellectual Integrity, Human Dignity, and Social Responsibility.**

1. **Personal Ethics & Intellectual Humility:** ระบบ UI ห้ามวางตัวเป็นผู้หยั่งรู้ (Oracle) ต้องแสดงความไม่แน่นอนของความรู้และขอบเขตของเครื่องมือเสมอ
2. **Academic & Intellectual Ethics:** แยกข้อเท็จจริงเชิงประจักษ์ การตีความ สมมติฐาน และการสังเคราะห์ออกจากกันอย่างโปร่งใส พร้อมพิกัดอ้างอิง (`/sources`)
3. **Professional Ethics (Non-Diagnostic Boundary):** ห้ามใช้ Typology, Enneagram หรือแบบวัดบุคลิกภาพใด ๆ เพื่อวินิจฉัยโรค คัดเลือกพนักงาน หรือตัดสินคุณค่าของมนุษย์
4. **Human Rights & Human Dignity:** เคารพความเป็นส่วนตัวและสิทธิในการไม่เปิดเผยตนเอง ข้อมูลการสำรวจตนเองทั้งหมดอยู่บนเครื่องผู้ใช้เท่านั้น
5. **Business Ethics & Transparency:** ไม่มี Dark Patterns, ไม่มี Paywall หลอก, ไม่มี Pop-up กดดันความกลัวเพื่อขายของ
6. **Social Responsibility:** ป้องกันการตีตรา (Anti-Stigmatization) และการเหมารวมกลุ่มคน
7. **Rule of Law & PDPA:** เมื่อไม่มี Cloud Database (ถอด Supabase ออกถาวร) ระบบบรรลุ **Zero Server-Side PII Exposure** โดยสถาปัตยกรรม
8. **Institutional Governance:** มี Test Gates อัตโนมัติและ Pre-Launch Checklist 15 ข้อกำกับทุก Release

---

## 2. การแปลงสัจพจน์ปรัชญาเป็นกฎหมายวิศวกรรม UI (Philosophical Axioms → Code Laws)

| นักปรัชญา / แหล่งอ้างอิง (`UADP_Corpus`) | แก่นความคิดทางปรัชญา | กฎวิศวกรรมใน Archron Protokalia | ทำไมถึงเลือกแนวทางนี้ (Rationale) |
| :--- | :--- | :--- | :--- |
| **Maurice Merleau-Ponty** (*Phenomenology of Perception*) | มนุษย์ไม่ได้รับรู้แบบสมองลอยในโหล แต่รับรู้ผ่านกายที่ดำรงอยู่ในโลก (*Lebenswelt*) | โหมดอ่าน (`/articles/[slug]`) ต้องให้สัมผัสเหมือนหน้ากระดาษพิพิธภัณฑ์ (`paper`, `sepia`, `white`, `dark`) ซ่อน Chrome รบกวนสายตา | การอ่านเชิงลึกต้องลดแรงเสียดทานทางประสาทสัมผัส ไม่ใช่แข่งกับแถบแจ้งเตือนและ SaaS Card ที่แย่งความสนใจ |
| **Ludwig Wittgenstein** (*Remarks on Colour*, *Philosophical Investigations*) | ความหมายของคำและสีอยู่ใน "ไวยากรณ์เชิงตรรกะ" ของการใช้งานร่วมกัน | ระบบ Tag, Taxonomy, 17 Knowledge Icons (`SYMBOLS.md`) และ 9 Domain Accents ต้องมี Grammar เดียวกันทั้งเว็บ | หากสีม่วงแปลว่า "จิตวิทยา" ในหน้าหนึ่ง แต่แปลว่า "ปุ่มโปรโมชัน" ในอีกหน้าหนึ่ง ไวยากรณ์การรับรู้จะพังทลาย |
| **John Locke** (*Essay*, Book II Ch. VIII) | แยก *Primary Qualities* (คุณสมบัติเชิงโครงสร้าง) จาก *Secondary Qualities* (ผัสสะในผู้รับรู้) | แยก **Structural/Semantic Tokens** (Spacing, Measure, Contrast Target, Epistemic Tier) ออกจาก **Theme Surface Tokens** (`paper`/`dark`) | ทำให้เปลี่ยนธีมหรือปรับการเข้าถึง (Accessibility) ได้โดยโครงสร้างความหมายและลำดับชั้นข้อมูลไม่เพี้ยน |
| **J. W. von Goethe** (*Theory of Colours*) | การมองเห็นเกิดจากขั้วตึงเครียดของแสงและความมืด (*Polarity*) | ห้ามใช้ Pure Black `#000000` และ Pure White `#FFFFFF` คู่กันในโหมดอ่านปกติ ใช้ Polarity ที่ถนอมเรตินา | Pure Black บน Pure White ก่อ Halation Effect ในคนสายตาเอียงและทำให้กล้ามเนื้อตาล้าเร็วเมื่ออ่านยาว |
| **Aristotle** (*De Anima*, *De Sensu*) | สีคือ *Proper Sensible* ที่ปรากฏเมื่อตัวกลางโปร่งใสทำงานอย่างสมดุล | พื้นผิว 8 ชั้น (`VOS.md`) ต้องเป็นตัวกลางที่ขับเน้นตัวบท ไม่ใช่ของประดับ | วัตถุประสงค์ของเว็บคือ "ความเข้าใจ" ไม่ใช่ "การโชว์เอฟเฟกต์ CSS" |
| **Frank Jackson** (*Epiphenomenal Qualia*) & **Mazviita Chirimuuta** (*Outside Color*) | ประสบการณ์รับรู้เชิงคุณภาพ (*Qualia*) เกิดจากปฏิสัมพันธ์เชิงนิเวศระหว่างผู้สังเกตกับบริบท | ระบบสีและการเคลื่อนไหวปรับตามบริบทศาสตร์ (9 Domains) และจังหวะการอ่านของผู้ใช้ | ผสานศาสตร์ของการรับรู้เข้ากับประสบการณ์จริง ไม่ปล่อยให้เว็บแข็งทื่อเป็น PDF นิ่ง ๆ |

---

## 3. ระบบกำกับสถานะความรู้ 4 ระดับ (Mandatory 4-Level Epistemic Status Tagging)

เพื่อไม่ให้ผู้อ่านสับสนระหว่าง "ข้อเท็จจริงที่พิสูจน์แล้ว" กับ "ข้อเสนอเชิงทฤษฎีหรือการตีความ" ทุกหน่วยความรู้ในระบบ (บทความ, มโนทัศน์, รายการ Lexicon, การ์ดทบทวน) ต้องติดแท็กสถานะ 1 ใน 4 ระดับนี้เสมอ:

| `epistemicStatus` | ความหมายทางญาณวิทยา | การแสดงผลใน UI (EDS Layer 05) |
| :--- | :--- | :--- |
| `established_knowledge` | ความรู้ที่มีหลักฐานเชิงประจักษ์ซ้ำได้หรือฉันทามติวิชาการรองรับ | Badge สีสงบ + ลิงก์อ้างอิงต้นฉบับปฐมภูมิ |
| `research_interpretation` | การตีความเชิงวิเคราะห์จากงานวิจัย (อาจมีข้อจำกัดของกลุ่มตัวอย่าง/บริบท) | Badge + ระบุขอบเขตและข้อจำกัดของงานวิจัย |
| `theoretical_proposition` | ข้อเสนอทางทฤษฎีหรือแบบจำลองที่ยังเปิดกว้างต่อการพิสูจน์/คัดค้าน | Badge + แสดงข้อโต้แย้งคู่ขนาน (Counter-Arguments) |
| `archron_synthesis` | องค์ความรู้ที่ ARCHRON สังเคราะห์เชื่อมโยงข้ามศาสตร์ขึ้นเอง | Badge เฉพาะ + ระบุสายใยแนวคิดตั้งต้นอย่างโปร่งใส |

### ทำไมถึงเลือกใช้ระบบ 4 ระดับนี้? (Rationale)
1. **ป้องกัน Dogmatism:** เว็บความรู้จำนวนมากนำทฤษฎีจิตวิเคราะห์หรือปรัชญามาเล่าปะปนกับประสาทวิทยาศาสตร์ราวกับมีความแน่นอนเท่ากันหมด การติดแท็ก 4 ระดับฝึกให้ผู้อ่านมี **Epistemic Vigilance (ความตื่นรู้ทางญาณวิทยา)**
2. **สอนคนทำเว็บด้วย:** นักพัฒนาที่ทำ Schema Validation (`Zod`) จะเข้าใจว่าการบังคับ Type `EpistemicStatus` ตอน Build-Time คือการฝังจริยธรรมวิชาการลงใน Data Structure โดยตรง

---

## 4. กฎบัตรต่อต้าน Dark Patterns (Anti-Dark-Pattern Charter)
- **ห้าม** ใช้ Countdown Timer, Pop-up ดักหน้าจอ, หรือข้อความข่มขู่ความกลัว (Fear Appeal)
- **ห้าม** ใช้ Infinite Scroll ที่ออกแบบมาเพื่อกักขังสมาธิ (Attention Extraction)
- **ห้าม** ใช้ Notification Badge สีแดงกระตุ้นความรู้สึกผิดเมื่อไม่ได้เข้าเรียน
- **ต้อง** มีจุดจบที่ชัดเจนของชุดความรู้ (Bounded Learning Units) เพื่อคืนอำนาจการตัดสินใจให้ผู้ใช้ (*Autonomy*)
