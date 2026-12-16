# VOLUME 09 — Quality Gates, Pre-Launch Checklist & Master Roadmap
## วิศวกรรมคุณภาพ เกณฑ์ทดสอบอัตโนมัติ และแผนแม่บทการพัฒนา 5 ระยะ (Documentation Only)

> **หมายเหตุสำคัญ:** เอกสารเล่มนี้เป็น **แม่บทกำกับคุณภาพและลำดับขั้นการพัฒนา** (ไม่มีการแก้ไขโค้ดจริงในขั้นตอนนี้) เพื่อให้ทีมพัฒนาหรือ AI Engineer นำไปปฏิบัติตามทีละระยะได้อย่างแม่นยำ

---

## 1. Automated Verification Gates (`Vitest` + `Playwright`)

### 1.1 Vitest Mathematical & Structural Gates (`npm run test:unit`)
1. **Color Contrast Matrix Gate:** คำนวณ WCAG 2.2 และ APCA ($L^c$) ครบ **36 คู่สี** (`4 Reading Themes` × `9 Domain Accents`) ต้องผ่าน $L^c \ge 75$ สำหรับ Body Text
2. **Thai Tokenizer & BM25 Gate:** ทดสอบ `Intl.Segmenter('th')` กับข้อความไทยติดกันยาวและคำศัพท์วิชาการ ตรวจความแม่นยำในการค้นหาและ Ranking
3. **Psychometric & FSRS Math Gate:** ทดสอบ `estimateThetaEAP` และ FSRS-4.5 Interval Formula กับชุดข้อมูลอ้างอิงที่ทราบคำตอบแน่นอน
4. **Build-Time Knowledge Integrity Gate:** ตรวจว่าไม่มี Broken Wiki-link `[[missing]]`, ไม่มีเนื้อหาที่ขาด `epistemicStatus`, และ `lexicon.json` มีครบ 6 ชั้น

### 1.2 Playwright Zero-External-Network E2E Gate (`npm run test`)
- เปิดทุก Route หลัก (`/`, `/articles/[slug]`, `/concepts/[slug]`, `/lexicon`, `/constellation`, `/compare`, `/learning`, `/my-learning`, `/search`, `/timeline`)
- ดักฟัง Network Request ทั้งหมด: **Build ต้องล้มเหลวทันทีหากพบ HTTP Request ที่ออกไปนอก `localhost` / `127.0.0.1`**

### 1.3 Hard Performance Budgets
- `LCP < 1.2s` | `CLS = 0.00` | `INP < 50ms` | `External Runtime API Calls = 0`

---

## 2. ARCHRON 15-Point Pre-Launch Governance Checklist
1. ขอบเขตของระบบสื่อสารตรงความจริง ไม่เกินเลยวิชาชีพ
2. มี `epistemicStatus` 4 ระดับชัดเจนในทุกเนื้อหา
3. แยกการเรียนรู้/สำรวจตนเองออกจากการวินิจฉัยและตีตราอย่างเด็ดขาด
4. อ้างอิงแหล่งปฐมภูมิตรวจสอบย้อนกลับได้ (`/sources`)
5. ปลอด Dark Patterns, Urgency Timer และ Pop-up กดดัน
6. นโยบายความเป็นส่วนตัว Local-First / Zero-Server PII ชัดเจน
7. เครื่องมือวัดผลแสดงคำเตือนขอบเขตและค่า $SE(\theta)$
8. ไม่นำข้อมูลผู้ใช้ไปโฆษณาหรือขายต่อ
9. ผ่านการตรวจ Thai-First Readability (`letter-spacing: 0`, `line-height: 1.75–1.85`)
10. ผ่านการตรวจ Contrast APCA / WCAG ครบทั้ง 4 ธีม
11. ผ่าน Keyboard Navigation และ Focus Visible
12. รองรับ `prefers-reduced-motion`
13. ผ่าน Playwright Zero-External-Network Gate (`connect-src 'self'`)
14. มีช่องทางรับข้อเสนอแนะและแก้ไขข้อผิดพลาดทางวิชาการ (`/support`)
15. มี Version & Change Log ของคลังความรู้ตรวจสอบย้อนหลังได้

---

## 3. Master Implementation Roadmap (5 Phases — Blueprint)

| ระยะ | ชื่อระยะ | เป้าหมายและไฟล์เป้าหมายใน `Archron Protokalia` | เกณฑ์ผ่าน (Exit Gate) |
| :-: | :--- | :--- | :--- |
| **Phase 1** | **Color, Gestalt & Thai Typography** | แปลง `src/app/globals.css` & `src/design-system/` เป็น `oklch`, คุม Chromatic Budget $\le 5\%$, ตั้ง Thai Glyph Guard | ผ่าน Vitest Contrast 36 คู่ + `CLS = 0.00` |
| **Phase 2** | **Build-Time Compiler & Lexicon** | สร้าง `scripts/build-knowledge.ts` คอมไพล์ MDX + Lexicon 6 ชั้น + `graph.json` + `search-index.json` + `search.worker.ts` | ค้นหาไทย `< 15ms`, 0 Broken Links |
| **Phase 3** | **Pedagogy & Micro-Labs** | สร้าง FSRS-4.5 Engine, Socratic Gate, Metacognitive JOL Calibration, และ Interactive Micro-Labs 5 ชุดใน `/learning` | ผ่าน Vitest FSRS Math + ใช้งานออฟไลน์ได้ |
| **Phase 4** | **IRT/TIRT Psychometric Engine** | สร้าง `irt-eap.ts` Worker + Calibrated Item Banks + Non-Diagnostic Report UI พร้อม $SE(\theta)$ | คำนวณ `< 5ms`, ผ่าน Governance Audit |
| **Phase 5** | **Retire Supabase & Sovereign Lock** | ถอด `@supabase/supabase-js`, `@clerk/nextjs`, `@aws-sdk/client-s3`, `resend`, `/api/*`, เปิด Static Export + WebCrypto `.archron-vault` + PWA + CSP | `next build` ผ่าน + Playwright ตรวจพบ **0 External Requests** |
