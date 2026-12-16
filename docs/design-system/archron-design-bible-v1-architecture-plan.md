# ARCHRON Design Bible & Design System v1.0 - Architecture & Phased Implementation Plan

**เอกสารฉบับที่:** DS-ARCH-001  
**เวอร์ชัน:** 1.0  
**สถานะ:** Constitutional Architecture Plan (Milestone M1 / R1)  
**ขอบเขต:** สถาปัตยกรรมระบบออกแบบ, ข้อกำหนด Design Bible v1.0 ครบ 16 หมวด, แผนการดำเนินงาน Phase 1-6 และกลยุทธ์การย้ายระบบแบบไม่กระทบโค้ดหลัก (Non-Intrusive Migration)  
**สแตกเป้าหมาย:** Next.js `16.3.0-preview.5` (App Router · `reactCompiler: true` · Turbopack) · React `19.2.7` · Tailwind CSS v4 (`4.3.2`) · TypeScript `6.0.2` (`erasableSyntaxOnly: true` · `strict: true`) · ESLint `9` · Vitest `4.1.9`  
**อัตลักษณ์:** **ARCHRON** - *School of Human Inquiry* · *"Nature gives us Being. Choice writes our Story."*

---

## สารบัญ (Table of Contents)

- [§01. Design Philosophy (ปรัชญาการออกแบบ)](#01-design-philosophy-ปรัชญาการออกแบบ)
- [§02. Brand Visual System (ระบบอัตลักษณ์ทางภาพของแบรนด์)](#02-brand-visual-system-ระบบอัตลักษณ์ทางภาพของแบรนด์)
- [§03. Color System (ระบบสีและการควบคุมอัตราส่วน)](#03-color-system-ระบบสีและการควบคุมอัตราส่วน)
- [§04. Typography System (ระบบตัวอักษรไทย-ละติน)](#04-typography-system-ระบบตัวอักษรไทย-ละติน)
- [§05. Leading & Text Composition (ระยะบรรทัดและการจัดเรียงข้อความ)](#05-leading--text-composition-ระยะบรรทัดและการจัดเรียงข้อความ)
- [§06. Gestalt Design System (หลักการจัดกลุ่มทางการรับรู้แบบ Gestalt)](#06-gestalt-design-system-หลักการจัดกลุ่มทางการรับรู้แบบ-gestalt)
- [§07. Layout & Grid System (ระบบกริดและเทมเพลตหน้า)](#07-layout--grid-system-ระบบกริดและเทมเพลตหน้า)
- [§08. Component Library & Specifications (คลังคอมโพเนนต์และสเปกมาตรฐาน)](#08-component-library--specifications-คลังคอมโพเนนต์และสเปกมาตรฐาน)
- [§09. Reading Experience (ประสบการณ์การอ่านเชิงวิชาการ)](#09-reading-experience-ประสบการณ์การอ่านเชิงวิชาการ)
- [§10. Interaction & Motion (ปฏิสัมพันธ์และระบบการเคลื่อนไหว)](#10-interaction--motion-ปฏิสัมพันธ์และระบบการเคลื่อนไหว)
- [§11. Accessibility WCAG 2.2 AA (การเข้าถึงและความเปรียบต่างของสี)](#11-accessibility-wcag-22-aa-การเข้าถึงและความเปรียบต่างของสี)
- [§12. Responsive Design (การออกแบบรองรับทุกขนาดหน้าจอ)](#12-responsive-design-การออกแบบรองรับทุกขนาดหน้าจอ)
- [§13. Design Tokens (สัญญาโทเค็นระดับ CSS และ TypeScript)](#13-design-tokens-สัญญาโทเค็นระดับ-css-และ-typescript)
- [§14. Recommended Component Architecture (สถาปัตยกรรมคอมโพเนนต์สำหรับ Next.js 16 / React 19 / Tailwind v4)](#14-recommended-component-architecture-สถาปัตยกรรมคอมโพเนนต์สำหรับ-nextjs-16--react-19--tailwind-v4)
- [§15. Implementation Roadmap Phase 1-6 (แผนการพัฒนา 6 ระยะ)](#15-implementation-roadmap-phase-16-แผนการพัฒนา-6-ระยะ)
- [§16. Migration Strategy from Current `src/app/globals.css` & `src/app/layout.tsx` (กลยุทธ์การย้ายระบบแบบไร้รอยต่อ)](#16-migration-strategy-from-current-srcappglobalscss--srcapplayouttsx-กลยุทธ์การย้ายระบบแบบไร้รอยต่อ)

---

## §01. Design Philosophy (ปรัชญาการออกแบบ)

ARCHRON คือคลังความรู้ภาษาไทยว่าด้วยจิตใจมนุษย์ ปรัชญา ประวัติศาสตร์ ภาษา และมานุษยวิทยา โครงสร้างทางสายตาจึงต้องทำหน้าที่เป็น **"ห้องสมุดแห่งการใคร่ครวญทางปัญญา (Classical Library of Inquiry)"** ที่ประสานความชัดเจนเชิงโครงสร้างเข้ากับความสงบของการอ่านเชิงลึก

### 1.1 แนวคิดหลักทางสถาปัตยกรรมภาพ (Design Concept)
1. **Academic Editorial:** การจัดวางหน้ากระดาษแบบวารสารวิชาการและสารานุกรมสากล แยกองค์ประกอบสาระ ข้อเท็จจริง หลักฐานอ้างอิง และการตีความอย่างเป็นระบบ (สอดคล้องกับ **Editorial DNA System** ใน `docs/EDS.md`)
2. **Swiss Design:** โครงสร้างกริดคณิตศาสตร์ที่แม่นยำ ช่องว่างที่มีระเบียบ และการสื่อสารลำดับชั้นผ่านสัดส่วนตัวอักษรและระยะห่างโดยไม่ต้องพึ่งของตกแต่ง
3. **Bauhaus:** รูปทรงเรขาคณิตพื้นฐานที่รับใช้หน้าที่ใช้สอย (*Form follows function*) ตัดทอนส่วนเกินทางสายตาทั้งหมด
4. **Classical Library:** พื้นผิวสีกระดาษนวล (`#F7F6F2`) หมึกถ่าน (`#20201E`) และทองสำริดหม่น (`#9A8057` / `#76613F`) ที่เอื้อต่อการอ่านต่อเนื่องยาวนานโดยไม่ล้าสายตา
5. **Modern Minimalism:** อินเทอร์เฟซที่ถอยฉากหลังให้เนื้อหาอยู่แถวหน้า หลีกเลี่ยงเสียงรบกวนทางสายตา (Visual Noise)

> **จุดยืนต้านความสับสนเชิงประเภท (Anti-SaaS & Anti-Course-Platform Posture):**  
> ห้ามออกแบบ ARCHRON ให้มีหน้าตาคล้าย **Dashboard ของบริษัท SaaS** (การ์ด metric สีสันฉูดฉาด, KPI widget แน่นขนัด, gradient button, glassmorphic floating card) หรือ **แพลตฟอร์มขายคอร์สออนไลน์** (ป้ายโปรโมชัน, progress bar เชิงเกมมิฟิเคชันเร่งเร้า, CTA รุกเร้าการซื้อ) ทุกองค์ประกอบต้องรักษาศักดิ์ศรีทางวิชาการและความเงียบสงบของการศึกษา

### 1.2 หลักการแกนกลาง 7 ประการ (7 Core Principles)
| ลำดับ | หลักการ (Principle) | นิยามเชิงสถาปัตยกรรมและการนำไปใช้ใน ARCHRON |
|---|---|---|
| 1 | **Content First** | เนื้อหาความรู้และแหล่งอ้างอิงคือจุดศูนย์กลาง พื้นที่ 70% เป็นพื้นหลังเรียบสงบเพื่อให้ข้อความเด่นชัดที่สุด |
| 2 | **Clarity** | ลำดับชั้นข้อมูล (Identity → Context → Relationship → Content → Evidence → Navigation) ชัดเจน อ่านโครงสร้างออกภายในเสี้ยววินาที |
| 3 | **Consistency** | หน้าทุกประเภทใช้โทเค็น สัดส่วน 4px และกฎพันธุกรรมเดียวกัน ผู้อ่านคาดเดาจังหวะหน้าเว็บได้ล่วงหน้า |
| 4 | **Restraint** | จำกัดสีแต้มแบรนด์ (Brand Accent) ไม่เกิน 2% จำกัดจำนวนฟอนต์ไม่เกิน 3 Families ต่อหน้าทั่วไป และไม่ใช้เงาหนัก |
| 5 | **Accessibility** | ผ่านมาตรฐาน **WCAG 2.2 AA** ทุกพื้นผิวการอ่าน รองรับคีย์บอร์ดเต็มรูปแบบ Touch Target `>= 44×44px` และ `prefers-reduced-motion` |
| 6 | **Modularity** | โทเค็น CSS/TS และคอมโพเนนต์แยกชั้นชัดเจน เปลี่ยนธีมการอ่านหรือย้ายหน้าเป็นราย Route ได้โดยไม่เกิดผลกระทบข้างเคียง |
| 7 | **Longevity** | *"Design evolves. The DNA remains."* ใช้ระบบโทเค็นมาตรฐาน CSS Custom Properties และฟอนต์คลาสสิกที่ไม่ตกยุคตามกระแสแฟชั่นระยะสั้น |

### 1.3 บุคลิกภาพทางสายตา 5 มิติ (5 Visual Personality Pillars)
1. **สงบ ไม่เร่งเร้า** - ไม่มีแอนิเมชันกระพริบ ตัวนับถอยหลัง หรือสีฉูดฉาดดึงความสนใจเกินจำเป็น
2. **มีระเบียบ แต่ไม่แข็งกระด้าง** - ใช้กริด 4/8/12 คอลัมน์และจังหวะ 4px ควบคู่กับพื้นที่ว่างหายใจและสัดส่วนความสูงบรรทัดที่โปร่งสบาย
3. **จริงจัง แต่ไม่เข้าถึงยาก** - ภาษาไทยเป็นหลัก ถ่ายทอดศัพท์วิชาการด้วยคำอธิบายและบริบทที่ชัดเจน
4. **มีความเป็นวิชาการ แต่ไม่ดูเหมือนตำราเก่า** - ผสานโครงสร้างบรรณานุกรม/เชิงอรรถเข้ากับปฏิสัมพันธ์สมัยใหม่ เช่น แผนที่แนวคิดและโหมดการอ่าน
5. **ทันสมัยโดยไม่ไล่ตามกระแส** - ปฏิเสธ Neo-brutalism, Heavy Glassmorphism, 3D Glow ที่ไร้หน้าที่ทางความหมาย

---

## §02. Brand Visual System (ระบบอัตลักษณ์ทางภาพของแบรนด์)

### 2.1 การใช้โลโก้และ Wordmark (Logo Usage Rules)
- **Wordmark เป็นหลัก:** ใช้คำว่า **ARCHRON** เป็นอัตลักษณ์หลัก ควบคู่เครื่องหมายเรขาคณิต `ArchronMark` ใน `src/components/icons.tsx`
- **ข้อห้ามเด็ดขาด (Strict Prohibitions):** ห้ามใส่เงาตกกระทบ (Drop Shadow), ห้ามไล่สี (Gradient), ห้ามใส่ Effect เรืองแสง, ห้ามบีบ ยืด หรือเอียงสัดส่วน
- **พื้นที่ว่างปลอดภัย (Clear Space):** ต้องเว้นพื้นที่รอบโลโก้/Wordmark ทุกด้านอย่างน้อย **1 เท่าของความสูงตัวพิมพ์ใหญ่ (`1x` cap-height)** โดยไม่มีข้อความหรือเส้นขอบอื่นรุกล้ำ
- **4 รูปแบบมาตรฐาน (Logo Variants):**
  1. **Primary Wordmark:** สำหรับส่วนหัวหลัก (Header) และหน้าปกเอกสาร - ตัวพิมพ์โปร่งมีน้ำหนักสม่ำเสมอ
  2. **Compact Wordmark:** สำหรับแถบนำทางมือถือ, Reading Mode แบบย่อ และ Header ขนาดเล็ก
  3. **Monochrome Logo:** รุ่นสีเดียว (`#20201E` บนพื้นสว่าง หรือ `#E7E5DF` บนพื้นมืด) สำหรับงานพิมพ์ PDF, ลายน้ำ และพื้นผิวธีมการอ่าน
  4. **Favicon / App Icon:** สัญลักษณ์ `ArchronMark` แบบเส้นตรงชัดเจนที่ขนาด 16×16px, 32×32px และ 180×180px

### 2.2 องค์ประกอบกราฟิกแบรนด์ (Brand Graphic Language)
องค์ประกอบกราฟิกที่อนุญาตให้ใช้เพื่อจัดโครงสร้างและสื่อความหมายทางวิชาการ:
- **เส้นบาง (Hairline Rules):** เส้น `1px solid var(--color-line)` (`#E4E1D9`) เพื่อแบ่งบริบทโดยไม่ขังกรอบแน่น
- **กรอบสี่เหลี่ยม (Rectangular Frames):** กรอบมุมคมเล็ก (`2px-6px`) สำหรับสาระสังเคราะห์, หมายเหตุอ้างอิง และการ์ดข้อมูล
- **เส้นกริดและหมายเลขหมวดหมู่ (Grid & Category Numbering):** การกำกับเลขหมวดหมู่ด้วยฟอนต์ Monospace (`IBM Plex Mono`) เช่น `01`, `02`, `[1]`
- **เส้นแบ่งเนื้อหา (Section Dividers):** เส้นคั่นบางพร้อมระยะห่าง `3em` เพื่อแสดงจุดเปลี่ยนแนวคิด
- **รูปทรงเรขาคณิตพื้นฐาน (Basic Geometry):** วงกลม เส้นตรง สี่เหลี่ยม สำหรับไดอะแกรมแนวคิดและแผนที่ความเชื่อมโยง (`constellation`)

### 2.3 สิ่งที่ต้องหลีกเลี่ยง (Explicit Anti-Patterns & การปรับสอดคล้องกับโค้ดเดิม)
- **ห้ามใช้:** ภาพตกแต่งที่ไม่มีหน้าที่ทางความหมาย, Gradient สีฉูดฉาด, Glassmorphism (`backdrop-filter: blur(...)` ซ้อนหลายชั้น), เงาหนัก (`box-shadow` ฟุ้งเข้ม), ไอคอนการ์ตูน และภาพ Stock ที่ไม่สัมพันธ์กับเนื้อหา
- **หมายเหตุการปรับสอดคล้องกับโค้ดปัจจุบันใน `src/app/globals.css`:**  
  โค้ดเดิมยังมี `.glass-nav.is-scrolled` ที่ใช้ `backdrop-filter: blur(16px) saturate(140%)`, `.archron-card:hover` ที่สร้าง `box-shadow: 0 4px 20px ...` และ `src/components/reading/reading-dock.tsx` ที่ใช้ `shadow-[0_8px_24px_-8px_rgba(0,0,0,0.6)] backdrop-blur` - ในสถาปัตยกรรม Design Bible v1.0 ระยะ Phase 2-4 จะทยอยแทนที่ด้วยพื้นผิวทึบที่โปร่งใสสะอาดตา (`#F7F6F2` / `#FFFFFF`) และเส้นขอบ `--color-line` / `--color-bronze` โดยไม่มีเงาหนักหรือ Glassmorphism (ดูแผนใน §16)

---

## §03. Color System (ระบบสีและการควบคุมอัตราส่วน)

### 3.1 ชุดสีหลัก (Primary Palette)
| ชื่อโทเค็น | CSS Variable | ค่าสี Hex | บทบาทหน้าที่ |
|---|---|---|---|
| **Ink** | `--color-ink` | `#20201E` | ข้อความหัวข้อหลัก และตัวอักษรอ่านหลักบนพื้น Paper |
| **Paper** | `--color-paper` | `#F7F6F2` | พื้นหลังหลักของทั้งระบบ (Warm Academic Paper) |
| **White** | `--color-white` | `#FFFFFF` | พื้นผิวการ์ด (Card Surface), Input, และ Reading Theme "White" |
| **Graphite** | `--color-graphite` | `#454541` | ข้อความรอง, Metadata ที่ต้องอ่านชัดเจน (>= 4.5:1), คำอธิบายประกอบ |
| **Stone** | `--color-stone` | `#8C8981` | องค์ประกอบ UI เชิงโครงสร้าง, ไอคอนสถานะรอง, ตัวคั่น (ใช้สำหรับตัวอักษรขนาดใหญ่/UI >= 3:1 เท่านั้น; ห้ามใช้กับตัวอักษรปกติขนาดเล็กบน Paper/White) |
| **Line** | `--color-line` | `#E4E1D9` | เส้นขอบการ์ด (`1px solid`), เส้นแบ่ง Section, ตาราง |
| **Bronze** | `--color-bronze` | `#9A8057` | Brand Accent หลักสำหรับองค์ประกอบ UI, เส้นขอบ Focus/Highlight และ Accent text ในธีม Dark (`4.64:1`) |
| **Bronze Dark** | `--color-bronze-dark` | `#76613F` | Brand Accent สำหรับลิงก์, ข้อความเน้น และพื้นหลังปุ่มหลักข้อความขาวบนธีมสว่าง (`>= 5.47:1` บน Paper) |
| **Input Border** | `--color-input-border` | `#D8D5CD` | เส้นขอบมาตรฐานสำหรับ Form Inputs (`1px solid #D8D5CD` ตามสเปก §08) |

### 3.2 สีสื่อความหมาย (Functional Colors - ใช้เฉพาะจุดสื่อความหมาย)
| บทบาท | CSS Variable | ค่าสี Hex | ขอบเขตการใช้งานที่อนุญาต |
|---|---|---|---|
| **Success** | `--color-success` | `#47745B` | สถานะเผยแพร่แล้ว, ผ่านการตรวจสอบ, ข้อความยืนยัน (`4.96:1` บน Paper) |
| **Warning** | `--color-warning` | `#A77B35` | ไอคอนคำเตือน/กรอบแจ้งข้อควรระวัง (UI/Large `3.51:1` บน Paper; ข้อความคำเตือนให้ใช้ `#76613F` หรือ `#20201E`) |
| **Danger** | `--color-danger` | `#A34F4A` | ข้อผิดพลาดในการบันทึก/ตรวจสอบ, การลบข้อมูล (`5.14:1` บน Paper) |
| **Information** | `--color-info` | `#526F8A` | กล่องข้อมูลอ้างอิง/หมายเหตุบรรณาธิการ (`4.86:1` บน Paper) |
| **Disabled** | `--color-disabled` | `#B9B7B0` | องค์ประกอบที่ถูกปิดการใช้งาน (ได้รับการยกเว้น Contrast ตาม WCAG 2.2 SC 1.4.3 สำหรับ inactive UI) |

### 3.3 ธีมการอ่าน 4 แบบ (Reading Themes - เปลี่ยนเฉพาะพื้นที่อ่าน)
กฎสถาปัตยกรรมสำคัญ: **Reading Theme ต้องเปลี่ยนเฉพาะพื้นที่อ่าน (`.ds-reading-surface` / `[data-reading-theme]`)** โดยไม่เปลี่ยนสี Chrome ภายนอกของเว็บไซต์โดยพลการ เพื่อคงความมั่นคงทางอัตลักษณ์

| ธีม (`data-reading-theme`) | `--reader-bg` | `--reader-text` | `--reader-muted` | `--reader-border` | `--reader-accent` | `--reader-surface` | `color-scheme` |
|---|---|---|---|---|---|---|---|
| **Paper** (Default) | `#F7F6F2` | `#20201E` | `#454541` | `#E4E1D9` | `#76613F` | `#EFECE5` | `light` |
| **White** | `#FFFFFF` | `#252525` | `#454541` | `#E4E1D9` | `#76613F` | `#F7F6F2` | `light` |
| **Sepia** | `#F1E8D7` | `#463C30` | `#615545` | `#DDD0BA` | `#76613F` | `#E9DEC9` | `light` |
| **Dark** | `#191A1C` | `#E7E5DF` | `#A6A39B` | `#2E3034` | `#9A8057` | `#232528` | `dark` |

> **เหตุผลเชิงวิศวกรรมของ Accent ใน Dark Theme (`#9A8057`):**  
> บนพื้นมืด `#191A1C` สี Bronze `#9A8057` ให้ค่าความเปรียบต่าง `4.64:1` ซึ่งผ่าน WCAG 2.2 AA สำหรับข้อความปกติ ขณะที่บนพื้นสว่าง (`Paper`, `White`, `Sepia`) ใช้ `#76613F` (`5.47:1`, `5.91:1`, `4.86:1`) เพื่อให้ลิงก์และข้อความเน้นผ่านเกณฑ์ AA `>= 4.5:1` ทุกธีม

### 3.4 อัตราส่วนการใช้สี (Color Usage Ratio: 70 / 20 / 8 / 2)
- **70% Neutral Background:** `#F7F6F2` (Paper) หรือ `#FFFFFF` (White) เป็นพื้นที่หายใจหลัก
- **20% Text & Structural Elements:** `#20201E` (Ink), `#454541` (Graphite), และเส้น `#E4E1D9` (Line)
- **8% Secondary Surface:** พื้นผิวยกระดับเบาสำหรับ Panel, Blockquote, Table Header (`#EFECE5` / `#F7F6F2`)
- **2% Brand Accent:** `#9A8057` / `#76613F` สำหรับการนำทางสำคัญ, Active indicator, Focus ring, และ Primary CTA เท่านั้น (สอดคล้องกับ `docs/EDS.md` §11: สีแต้มห้ามยุ่งเกี่ยวกับพื้นหลังหลักหรือย่อหน้าเนื้อหาทั่วไป)

### 3.5 การปรับประสานกับระบบสีเดิมใน `src/app/globals.css`
ใน `src/app/globals.css` ปัจจุบันใช้แนวทาง "SEP-inspired 95-3-2" (`--color-bg: #F9F5F3`, SEP Cardinal Red `--color-accent: #8C1515`, และ 12 Discipline Identity Tokens `--token-01-psychology` ถึง `--token-12-civilization`) รวมถึง `doc/design-tokens.json` ที่ยังมีโทเค็น Midnight Blue (`#121826`) จากรุ่น VOS เดิม  
**แนวทางจัดการในสถาปัตยกรรมใหม่:**
1. **Canvas & Brand Accent:** ย้ายแกนกลางระบบสู่ Design Bible v1.0 (`#F7F6F2` Paper, `#20201E` Ink, `#9A8057` / `#76613F` Bronze) แทน Cardinal Red `#8C1515` เพื่อความสงบแบบ Classical Library และลดความคล้ายคลึงกับเว็บภายนอก
2. **12 Discipline Identity Tokens (`--token-01`..`--token-12`):** คงแนวคิดการใช้สีประจำแขนงวิชาไว้ได้เฉพาะในระดับ **Metadata Badge / Graph Node / Timeline Marker ขนาดเล็ก (ไม่เกินโควตา 2%)** ใน Phase 5 โดยต้องตรวจสอบ Contrast กับพื้น `#F7F6F2` และ `#191A1C` ให้ผ่านเกณฑ์ AA ก่อนใช้งานทุกตัว
3. **การแยกส่วนใน Phase 1:** Phase 1 ไม่แตะ `src/app/globals.css` เด็ดขาด (กฎ R3) และประกาศชุดสีใหม่แยกใน `src/design-system/tokens.css` และ `src/design-system/themes.css`

---

## §04. Typography System (ระบบตัวอักษรไทย-ละติน)

### 4.1 ชุดฟอนต์มาตรฐาน 5 ตระกูล (5 Font Families)
| บทบาท | ชื่อฟอนต์ | CSS Variable | หน้าที่และกฎการใช้งาน |
|---|---|---|---|
| **Thai Sans-serif** | `IBM Plex Sans Thai` | `--font-sans` (นำหน้า) | UI, การนำทาง, ป้ายกำกับ, Metadata และข้อความสั้นภาษาไทย |
| **Latin Sans-serif** | `IBM Plex Sans` | `--font-sans` (สำรองละติน) | ศัพท์เทคนิค/UI ภาษาอังกฤษคู่กับ `IBM Plex Sans Thai` |
| **Thai Serif** | `Noto Serif Thai` | `--font-serif` (นำหน้า) | หัวข้อบทความและเนื้อหาอ่านยาวภาษาไทย (Editorial Reading) |
| **Latin Serif** | `Source Serif 4` | `--font-serif` (สำรองละติน) | หัวข้อและคำศัพท์วิชาการภาษาอังกฤษในย่อหน้า Serif |
| **Monospace** | `IBM Plex Mono` | `--font-mono` | เลขหมวดหมู่, Code, DOI/ISBN, ปีศักราชบน Timeline |

> **กฎการจำกัดจำนวนฟอนต์ (Font Restraint):** ในหนึ่งหน้าเว็บทั่วไป **ต้องใช้ไม่เกิน 3 Font Families** (`--font-sans`, `--font-serif`, `--font-mono`) เพื่อรักษาความเรียบง่ายและจำกัดน้ำหนักการดาวน์โหลดเว็บฟอนต์

### 4.2 น้ำหนักตัวอักษร (Font Weights)
- **Regular (`400`):** เนื้อหาหลัก (Body Copy) และคำอธิบายทั่วไป
- **Medium (`500`):** แถบนำทาง (Navigation), ปุ่ม, และป้ายกำกับ (Labels)
- **Semibold (`600`):** หัวข้อระดับ H1-H4 และคำเน้นสำคัญ (`<strong>`)
- **Bold (`700`):** การเน้นความหมายเข้มข้นเฉพาะจุด (Strong Emphasis) และ Display ที่ต้องการน้ำหนักเด่น

### 4.3 มาตรวัดขนาดตัวอักษร (Type Scale - Desktop vs Mobile)
กำหนดจุดเปลี่ยน Breakpoint จาก Mobile/Tablet สู่ Desktop อย่างชัดเจนที่ **`@media (min-width: 1024px)`** เพื่อให้ CSS (`--type-*`) และ TypeScript (`TYPE_SCALE`) ตรงกันแบบ 1:1

| บทบาท (Role) | Semantic Var | Canonical Var | Desktop (`>= 1024px`) | Mobile (`< 1024px`) | Line Height | Letter Spacing |
|---|---|---|---|---|---|---|
| **Display** | `--type-display` | `--text-display` | `56px` (`3.5rem`) | `36px` (`2.25rem`) | `1.15` | `-0.035em` (ละติน) |
| **H1** | `--type-h1` | `--text-4xl` | `40px` (`2.5rem`) | `32px` (`2rem`) | `1.3` | `-0.025em` (ละติน) |
| **H2** | `--type-h2` | `--text-3xl` | `32px` (`2rem`) | `27px` (`1.6875rem`) | `1.4` | `-0.015em` |
| **H3** | `--type-h3` | `--text-2xl` | `25px` (`1.5625rem`) | `23px` (`1.4375rem`) | `1.45` | `-0.015em` |
| **H4** | `--type-h4` | `--text-xl` | `21px` (`1.3125rem`) | `20px` (`1.25rem`) | `1.5` | `0` |
| **Body Large** | `--type-body-lg` | `--text-lg` | `19px` (`1.1875rem`) | `18px` (`1.125rem`) | `1.85` | `0` |
| **Body** | `--type-body` | `--text-base` | `17px` (`1.0625rem`) | `16px` (`1rem`) | `1.8` | `0` |
| **Body Small** | `--type-body-sm` | `--text-sm` | `15px` (`0.9375rem`)* | `14px` (`0.875rem`) | `1.7` | `0` |
| **Caption** | `--type-caption` | `--text-caption` | `13px` (`0.8125rem`) | `12px` (`0.75rem`) | `1.5` | `0.01em` / `0` |
| **Micro** | `--type-micro` | `--text-micro` | `11px` (`0.6875rem`) | `11px` (`0.6875rem`) | `1.5` | `0.08em` (Uppercase EN) |

*\*หมายเหตุเชิงสัญญา Token:* ใน `:root` ตาม Design Bible v1.0 §14-16 กำหนด `--text-xs: 0.75rem` (`12px`), `--text-sm: 0.875rem` (`14px`), `--text-base: 1.0625rem` (`17px`), `--text-lg: 1.1875rem` (`19px`), `--text-xl: 1.3125rem` (`21px`), `--text-2xl: 1.5625rem` (`25px`), `--text-3xl: 2rem` (`32px`), `--text-4xl: 2.5rem` (`40px`), `--text-display: 3.5rem` (`56px`) ส่วน `--type-body-sm` บน Desktop ใช้ `0.9375rem` (`15px`) เพื่อตรงตามตาราง Type Scale §04 ทุกตัวเลข

### 4.4 ข้อควรระวังสำหรับอักษรไทย (Thai-Script Tracking Guard)
- **ปัญหาภาษาไทยกับ Negative Letter-Spacing:** อักษรไทยมีสระบน-ล่างและวรรณยุกต์ซ้อนชั้น หากใช้ `letter-spacing` ติดลบมากเกินไป (เช่น `-0.035em` หรือ `-0.025em`) จะทำให้ตัวอักษรเบียดชนกันและเกิดการซ้อนทับของสระ/วรรณยุกต์
- **กฎทางเทคนิค:**
  1. สำหรับข้อความเนื้อหาภาษาไทย (`:lang(th)`, `.ds-prose`, `.ds-body*`) กำหนด `letter-spacing: 0` เสมอ
  2. สำหรับหัวข้อภาษาไทย (`h1`-`h3` ภายใน `:lang(th)`) จำกัดการชดเชย Tracking หรือรีเซ็ตเป็น `0` เมื่อเป็นข้อความไทยล้วน และสงวน `-0.035em` / `-0.025em` ไว้สำหรับ Display/H1 อักษรละติน (`.ds-latin-display`)
  3. สำหรับ `Uppercase Label` (`0.08em`) ใช้กับป้ายภาษาอังกฤษ/รหัสหมวดหมู่เท่านั้น ไม่ใช้กับอักษรไทย (ภาษาไทยไม่มีตัวพิมพ์ใหญ่)

### 4.5 แผนการย้าย `next/font/google` ใน `src/app/layout.tsx` (สำหรับ Phase 3-4)
ปัจจุบัน `src/app/layout.tsx` โหลดฟอนต์ชุดเดิม 5 ตัว ได้แก่ `EB_Garamond`, `Crimson_Pro`, `Prompt`, `Figtree`, `Noto_Serif_Thai` (และ `globals.css` ยังอ้าง `JetBrains Mono` สำหรับ `--font-mono`) เมื่อเข้าสู่การย้ายระบบใน Phase 3/4 จะเปลี่ยนการโหลดใน `src/app/layout.tsx` ดังนี้:
- **ลบออก (Retire):** `EB_Garamond`, `Crimson_Pro`, `Prompt`, `Figtree`
- **คงไว้และปรับ Weights:** `Noto_Serif_Thai` (`subsets: ["thai", "latin"]`, `weight: ["400", "500", "600", "700"]`, `variable: "--font-noto-serif-thai"`)
- **เพิ่มใหม่ตาม Design Bible v1.0:**
  - `IBM_Plex_Sans_Thai` (`subsets: ["thai", "latin"]`, `weight: ["400", "500", "600", "700"]`, `variable: "--font-ibm-plex-sans-thai"`)
  - `IBM_Plex_Sans` (`subsets: ["latin"]`, `weight: ["400", "500", "600", "700"]`, `variable: "--font-ibm-plex-sans"`)
  - `Source_Serif_4` (`subsets: ["latin"]`, `weight: ["400", "500", "600", "700"]`, `style: ["normal", "italic"]`, `variable: "--font-source-serif-4"`)
  - `IBM_Plex_Mono` (`subsets: ["latin"]`, `weight: ["400", "500", "600"]`, `variable: "--font-ibm-plex-mono"`)
- **กลยุทธ์การลดขนาด Bundle:** ใช้ `display: "swap"` ทุกฟอนต์ และกำหนด `preload: true` เฉพาะฟอนต์หลักที่ใช้เหนือพับจอ (`IBM_Plex_Sans_Thai`, `Noto_Serif_Thai`, `Source_Serif_4`)

---

## §05. Leading & Text Composition (ระยะบรรทัดและการจัดเรียงข้อความ)

### 5.1 สัดส่วนความสูงบรรทัด (Line Height Scale)
| บทบาท | CSS Variable | ค่า Line Height | เหตุผลเชิงการอ่านภาษาไทย |
|---|---|---|---|
| **Display** | `--leading-tight` | `1.15` | พาดหัวใหญ่ 1-2 บรรทัด (เน้นอักษรละติน/พาดหัวสั้น; หากเป็นพาดหัวไทยหลายบรรทัดให้ขยับเป็น `1.25`-`1.3`) |
| **H1** | `--leading-h1` | `1.3` | รองรับสระบนและวรรณยุกต์ไทยไม่ให้ชนระหว่างบรรทัด |
| **H2** | `--leading-heading` | `1.4` | สมดุลระหว่างหัวข้อย่อยไทยกับอังกฤษ |
| **H3** | `--leading-h3` | `1.45` | ชัดเจนเมื่อหัวข้อขึ้นบรรทัดใหม่ |
| **H4** | `--leading-h4` | `1.5` | ใกล้เคียงบรรทัดเนื้อหาเพื่อความต่อเนื่อง |
| **Body Large** | `--leading-body-lg` | `1.85` | บทนำ/บทคัดย่อขนาด `19px` เพื่อการกวาดสายตาที่ผ่อนคลาย |
| **Body** | `--leading-body` | `1.8` | ค่ามาตรฐานบทความไทย (มีสระบน-ล่าง-วรรณยุกต์ต้องการพื้นที่แนวตั้งมากกว่าระบบ `1.5` ของภาษาอังกฤษ) |
| **Body Small** | `--leading-body-sm` | `1.7` | เชิงอรรถ, บรรณานุกรม, คำอธิบายประกอบ |
| **Caption / Metadata** | `--leading-caption` | `1.5` | ป้ายกำกับ, วันที่, ข้อมูลสั้น |

### 5.2 ระยะห่างระหว่างย่อหน้าและหัวข้อ (Paragraph & Composition Spacing)
- **Paragraph to Paragraph:** `1.2em` (`--paragraph-spacing: 1.2em`)
- **H2 to Body:** `1em` (`--spacing-h2-body: 1em`)
- **H3 to Body:** `0.7em` (`--spacing-h3-body: 0.7em`)
- **Paragraph to List (`ul`/`ol`):** `1em` (`--spacing-list-gap: 1em`)
- **Section Separation:** `3em` (`--spacing-section: 3em`)

### 5.3 ความกว้างคอลัมน์อ่านและแนวการจัดวาง (Reading Widths & Alignment)
| บริบทพื้นที่ | CSS Variable | ความกว้างสูงสุด (`max-width`) | หน้าที่ |
|---|---|---|---|
| **Article Body** | `--container-reading` | `720px` | ความยาวบรรทัดมาตรฐาน (~60-75 ตัวอักษรภาษาไทย/อังกฤษ) |
| **Long-form Reading** | `--container-longform` | `760px` | บทความขนาดยาวหรือโหมดอ่านเชิงลึกที่มีตาราง/สมการประกอบ |
| **Article Header** | `--container-article-header` | `880px` | ส่วนหัวบทความ ชื่อเรื่อง คำโปรย และ Metadata Header |
| **Main Content** | `--container-main` | `1200px` | คอนเทนเนอร์หลักของหน้าคลังความรู้และหน้าหมวดหมู่ |
| **Dashboard** | `--container-wide` | `1320px` | หน้าสารบัญขนาดใหญ่ แผนที่ความสัมพันธ์ หรือหน้า Studio |

- **Alignment:** บทความทั้งภาษาไทยและภาษาอังกฤษต้องจัด **ชิดซ้าย (`text-align: left`) เป็นหลัก** ห้ามใช้ `text-align: justify` เพราะภาษาไทยไม่มีการเว้นวรรคระหว่างคำ การจัดชิดขอบสองด้านจะสร้างช่องว่างหลวมผิดธรรมชาติและทำให้สระ/คำขาดช่วง

### 5.4 จังหวะแนวตั้งฐาน 4px (Vertical Rhythm - 4px Base Spacing Scale)
| โทเค็น | ค่าพิกเซล | การใช้งานมาตรฐาน |
|---|---|---|
| `--space-1` | `4px` | ระยะห่างระดับจุลภาคระหว่างไอคอนกับป้ายกำกับขนาดเล็ก |
| `--space-2` | `8px` | ระยะห่างภายใน Badge, Gap ระหว่างปุ่มย่อย |
| `--space-3` | `12px` | Padding มาตรฐานของ Input (`12px`), ระยะห่างรายการ Metadata |
| `--space-4` | `16px` | Padding ปุ่ม M, Gutter บน Mobile |
| `--space-5` | `20px` | Padding มาตรฐานของการ์ด (`20px`), Margin ขอบจอ Mobile |
| `--space-6` | `24px` | Gutter บน Tablet/Desktop, ช่องว่างระหว่าง Card Cluster |
| `--space-8` | `32px` | Margin ขอบจอ Tablet, ระยะห่างระหว่างบล็อกย่อย |
| `--space-10` | `40px` | ช่องว่างระหว่าง Meta Card กับเนื้อหาหลัก |
| `--space-12` | `48px` | Margin ขอบจอ Desktop, ระยะห่าง Section ปกติ |
| `--space-16` | `64px` | Margin ขอบจอ Wide (`1440px+`), ระยะห่าง Section หลัก |
| `--space-20` | `80px` | ระยะห่างส่วน Hero / Header ระดับหน้า |
| `--space-24` | `96px` | ระยะห่างปิดท้ายหน้าก่อน Footer |

---

## §06. Gestalt Design System (หลักการจัดกลุ่มทางการรับรู้แบบ Gestalt)

การออกแบบหน้าจอใน ARCHRON ต้องอ้างอิงหลักการรับรู้ทั้ง 8 ข้อของ Gestalt เพื่อจัดระเบียบความรู้โดยไม่เพิ่มขยะทางสายตา:

| หลักการ (Gestalt Law) | กฎการออกแบบที่เป็นรูปธรรมใน ARCHRON | ข้อห้าม (Anti-Pattern) |
|---|---|---|
| **1. Proximity (ความใกล้ชิด)** | องค์ประกอบที่สัมพันธ์กัน (เช่น ชื่อเรื่อง + คำอธิบายย่อ + ผู้เขียน) ใช้ช่องว่าง `--space-2` ถึง `--space-3` ส่วนกลุ่มที่ต่างกันคั่นด้วย `--space-6` ถึง `--space-12` | เว้นระยะห่างเท่ากันหมดจนแยกกลุ่มไม่ออก |
| **2. Similarity (ความคล้ายคลึง)** | การ์ดประเภทเดียวกันหรือลิงก์ระดับเดียวกันต้องใช้ Typographic Scale, น้ำหนักฟอนต์ และโครงสร้าง EDS เดียวกันเสมอ | สลับรูปทรงการ์ดหรือขนาดฟอนต์ในรายการเดียวกัน |
| **3. Figure-Ground (ภาพกับพื้น)** | พื้นหลัง Paper `#F7F6F2` ทำหน้าที่เป็น Ground 90%+ เพื่อให้ตัวอักษร `#20201E` และการ์ด `#FFFFFF` เป็น Figure ชัดเจน | ใช้ภาพพื้นหลัง, Gradient หรือ Blur ที่ทำให้ตัวอักษรจม |
| **4. Continuity (ความต่อเนื่อง)** | จัดแนวเส้นขอบซ้าย (Left Axis Alignment) ของหัวข้อ ย่อหน้า และรายการอ้างอิงให้ตรงกันเป็นเส้นเดียวตลอดบทความ | ย่อหน้าเยื้องซ้ายขวาไม่สม่ำเสมอหรือจัดกึ่งกลางสลับซ้าย |
| **5. Closure (การเติมเต็มรูปทรง)** | ใช้เส้นบาง 1 เส้น (`border-top` / `border-bottom`) และ Whitespace เพื่อบ่งบอกขอบเขต Section แทนการตีกรอบ 4 ด้านทุกกล่อง | ตีกรอบ `border: 1px solid` ล้อมทุกย่อหน้าและทุก Metadata item |
| **6. Common Region (อาณาเขตร่วม)** | ใช้พื้นผิวสีรอง (`--reader-surface` / `#FFFFFF`) หรือกรอบ 1 ชั้นเฉพาะกลุ่มข้อมูลที่มีความหมายร่วมกัน เช่น Meta Card หรือ Citation Box | ซ้อน Card ใน Panel ใน Box เกิน 2 ชั้น |
| **7. Connectedness (การเชื่อมโยง)** | ใช้เส้นโยงบาง (`1px`) ในแผนที่ Constellation, Timeline marker, และเส้นนำสายตาใน Breadcrumb เพื่อแสดงความสัมพันธ์เชิงเหตุผล | **ห้ามใช้สีอย่างเดียว** ในการแบ่งกลุ่มข้อมูลโดยไม่มีตำแหน่ง/เส้น/ป้ายกำกับรองรับ |
| **8. Prägnanz (ความเรียบง่ายที่สุด)** | **หนึ่งพื้นที่จุดสนใจหลักเดียว (Single Focal Point per Region)** ลดทอนรายละเอียดรองให้อยู่เบื้องหลัง (Secondary) จนกว่าผู้ใช้จะต้องการ | วาง Banner, Floating Dock, Popup, และ CTA แย่งความสนใจพร้อมกันในจุดเดียว |

---

## §07. Layout & Grid System (ระบบกริดและเทมเพลตหน้า)

### 7.1 กริดตอบสนอง 4 ระดับ (4-Tier Responsive Grid & Breakpoints)
| ระดับอุปกรณ์ | ช่วงความกว้างหน้าจอ | จำนวนคอลัมน์ | Gutter | Outer Margin | Breakpoint Token |
|---|---|---|---|---|---|
| **Mobile** | `0 - 639px` | `4 columns` | `16px` | `20px` | Default (Mobile-first) |
| **Tablet** | `640 - 1023px` | `8 columns` | `24px` | `32px` | `--bp-tablet: 640px` |
| **Desktop** | `1024 - 1439px` | `12 columns` | `24px` | `48px` | `--bp-desktop: 1024px` |
| **Wide** | `1440px+` | `12 columns` | `28px` | `64px` | `--bp-wide: 1440px` |

### 7.2 เทมเพลตหน้า 6 รูปแบบ (6 Page Templates & Route Mapping)
เชื่อมโยงกับ Route ทั้งหมดใน `AGENTS.md` และโครงสร้างจีโนม 6 ชั้นใน `docs/EDS.md`:

| เทมเพลต | โครงสร้างกริดและจุดประสงค์ | Route ที่ใช้งานในระบบ (`AGENTS.md`) | ลำดับ Editorial DNA (`EDS.md`) |
|---|---|---|---|
| **1. Home** | Hero สงบ (`--container-main`), แถบค้นหาหลัก, Continue Reading, Featured Guide, Latest Knowledge Grid (3 คอลัมน์บน Desktop) | `/` | Identity → Context → Content Preview → Navigation |
| **2. Library** | Header ดัชนี + แถบกรอง Multi-Faceted + รายการการ์ดแบบ 2-3 คอลัมน์ (12 cols split: 3 cols filter + 9 cols results หรือ full 12 cols grid) | `/articles`, `/concepts`, `/books`, `/schools`, `/thinkers`, `/themes`, `/reading-sets`, `/discover`, `/explore`, `/search`, `/sources`, `/external-links` | Identity → Context → Relationship (Tags) → Summary → Navigation |
| **3. Discipline** | พาดหัวแขนงวิชา, บทนำเชิงปรัชญา, แผนที่แนวคิดย่อย, รายการบทความและนักคิดในศาสตร์นั้น | `/disciplines`, `/disciplines/[slug]`, `/knowledge`, `/timeline`, `/compare` | Identity (Domain) → Context → Relationship → Content → Evidence |
| **4. Article** | คอลัมน์กลาง `720px`-`760px` (`880px` Header) พร้อมคอลัมน์ข้างซ้ายสำหรับ TOC และคอลัมน์ขวาสำหรับ Backlinks/Related บนจอ Desktop/Wide | `/articles/[slug]`, `/concepts/[slug]`, `/books/[slug]`, `/schools/[slug]`, `/thinkers/[slug]`, `/themes/[slug]`, `/manifesto`, `/faq`, `/guide`, `/support` | **ครบ 6 ชั้น:** Identity → Context → Relationship → Content → Evidence → Navigation |
| **5. Learning** | โครงสร้างเส้นทางการเรียนรู้แบบลำดับขั้น (`/reading-sets/[slug]`), กราฟเชื่อมโยง (`/constellation`), และความก้าวหน้า/ตราวิชาการ (`/profile`) | `/reading-sets/[slug]`, `/constellation`, `/profile`, `/studio/editor` | Identity → Prerequisite/Relationship → Guided Sequence → Study Evidence |
| **6. Reader** | พื้นผิวการอ่านแยกส่วน (`[data-reading-theme]`), แถบควบคุมการอ่าน (Font Size, Line Height, Width, Theme, Mode), และ Progress Bar โดยซ่อนส่วนรบกวนเมื่อเข้าโหมด Focus/Distraction-Free | โหมดอ่านเฉพาะทางภายใน `/articles/[slug]`, `/concepts/[slug]`, `/books/[slug]` | Content First + Evidence (Footnotes/Refs) + Reading Navigation |

---

## §08. Component Library & Specifications (คลังคอมโพเนนต์และสเปกมาตรฐาน)

### 8.1 หมวดหมู่คอมโพเนนต์ทั้ง 5 กลุ่ม (Component Categories)
1. **Navigation:** Header, Breadcrumb, Table of Contents (TOC), Pagination, Tabs, Backlinks Nav, Previous/Next Entry Nav
2. **Content:** Content Card (Light/Medium/Heavy density ตาม EDS), Meta Card, Citation / Reference List, Blockquote, Footnotes, Timeline Item, Comparative Matrix
3. **Reading:** Reading Surface, Reading Controls Panel, Reading Mode Switcher, Scroll/Section Progress Bar, Reading Dock
4. **Learning:** Concept Graph / Local Constellation, Reading Set Stepper, Seal Badge, Study Note / Annotation Drawer
5. **UI Primitives:** Button, Input, Select, Textarea, Checkbox/Radio/Switch, Badge/Tag, Modal/Dialog, Tooltip, Accordion, Toast

### 8.2 ข้อกำหนดเฉพาะของ UI Primitives หลัก (Exact Component Specifications)

#### Buttons
- **ขนาด (Sizes):**
  - **Small (`S`):** ความสูง `32px`, Horizontal Padding `12px` *(หมายเหตุ WCAG 2.2 AA: บนอุปกรณ์สัมผัสหรือปุ่มอิสระที่มีความสูง 32px ให้ขยาย Hit Area ด้วย pseudo-element/wrapper หรือใช้ Size M/L เพื่อรักษา Target `>= 44×44px` เมื่อเป็นปุ่มหลักบนมือถือ)*
  - **Medium (`M`):** ความสูง `40px`, Horizontal Padding `16px`
  - **Large (`L`):** ความสูง `48px`, Horizontal Padding `20px`
- **รูปทรงและพื้นผิว:** `border-radius: 4px` (`--radius-md`), **ห้ามใช้ Gradient เด็ดขาด**, Transition `150ms` (`--duration-fast`)
- **Variants:**
  - *Primary:* พื้น `--color-bronze-dark` (`#76613F`) ข้อความ `#FFFFFF` (Contrast `5.91:1` ผ่าน WCAG AA; หากใช้ `#9A8057` พื้นขาวจะเหลือ `3.75:1` จึงกำหนดให้ปุ่มทึบตัวอักษรขาวใช้ `#76613F` เพื่อความปลอดภัยระดับ AA)
  - *Secondary:* พื้นโปร่งใส, ขอบ `1px solid var(--color-line)`, ข้อความ `#20201E`
  - *Ghost / Link:* พื้นโปร่งใส, ข้อความ `#76613F` (บนสว่าง) หรือ `#9A8057` (บนมืด)

#### Cards
- **Padding:** `20px` (`--space-5`)
- **Border Radius:** `6px` (`--radius-lg`)
- **Border:** `1px solid var(--color-line)` (`#E4E1D9`)
- **Elevation / Shadow:** **`box-shadow: none` เป็นค่าเริ่มต้น (Default)** ไม่ใช้เงาฟุ้ง การตอบสนอง Hover ใช้การเปลี่ยนสีเส้นขอบเป็น `--color-bronze` (`#9A8057`) และขยับพื้นผิวเล็กน้อยโดยไม่ยกตัวเกินควร

#### Inputs (Text Input, Search, Select, Textarea)
- **Height:** `44px` (ผ่านเกณฑ์ Touch Target `>= 44px` โดยตรง)
- **Padding:** `12px` (`--space-3`)
- **Border:** `1px solid #D8D5CD` (`--color-input-border`)
- **Border Radius:** `4px` (`--radius-md`)
- **Font Size:** `16px` (`1rem` - ป้องกันปัญหา Auto-zoom บน iOS Safari และอ่านชัดเจน)
- **Focus State:** ขอบเปลี่ยนเป็น `--color-bronze-dark` (`#76613F`) พร้อม Focus Ring `2px` (`offset: 2px`)

#### Modal / Dialog
- **Max Width:** `560px`
- **Padding & Shape:** Padding `24px` (`--space-6`), Radius `6px` (`--radius-lg`), พื้นผิว `#FFFFFF` ขอบ `1px solid var(--color-line)`
- **Accessibility & Keyboard Support (บังคับ):**
  - ใช้ `role="dialog"` + `aria-modal="true"` + `aria-labelledby`
  - รองรับการปิดด้วยปุ่ม **`Escape`** และคลิก Backdrop (พร้อมปุ่มปิดขนาดอย่างน้อย `44×44px`)
  - **Focus Trap** ภายใน Modal ขณะเปิดอยู่ และ **คืน Focus กลับไปยัง Trigger Element** เมื่อปิด Modal

---

## §09. Reading Experience (ประสบการณ์การอ่านเชิงวิชาการ)

### 9.1 ค่าเริ่มต้นของการควบคุมการอ่าน (Reading Controls Defaults)
| ตัวควบคุม | Token / State | ค่าเริ่มต้น (Default) | ช่วงที่ปรับได้ (Phase 4) |
|---|---|---|---|
| **Font Size** | `--reader-font-size` | `17px` (`1.0625rem`) | `15px` - `22px` (ขั้นละ 1px หรือ S/M/L/XL) |
| **Line Height** | `--reader-line-height` | `1.8` | `1.65` - `2.0` |
| **Content Width** | `--reader-width` | `720px` | `640px` / `720px` / `760px` |
| **Paragraph Spacing** | `--reader-paragraph-gap` | `1.2em` | `1.0em` - `1.6em` |
| **Reading Theme** | `data-reading-theme` | `"paper"` (`#F7F6F2` / `#20201E`) | `paper` / `white` / `sepia` / `dark` |
| **Text Alignment** | `--reader-align` | `"left"` | คงชิดซ้ายเป็นมาตรฐานสำหรับภาษาไทย |

### 9.2 โหมดการอ่าน 4 รูปแบบ (4 Reading Modes)
1. **Standard Mode:** แสดงโครงสร้างเต็ม (Breadcrumb, Meta Card, Left TOC, เนื้อหาหลัก, Right Mini-Graph/Backlinks, Reading Dock)
2. **Focus Mode:** ลดความเด่นขององค์ประกอบรอง (TOC/Sidebar พับเก็บหรือจางลง) คงไว้เฉพาะ Progress Bar และเนื้อหาหลักที่ความกว้าง `720px`
3. **Distraction-Free Mode:** ซ่อน Global Header, Mobile Tabbar, Floating Dock, Backlinks และ CTA เพื่อเหลือเพียงพื้นที่การอ่าน (`[data-reading-theme]`) และปุ่มออกจากโหมดที่มุมบน
4. **Study Mode:** เปิดพื้นที่คู่ขนานสำหรับดูเชิงอรรถ (Footnotes), เอกสารอ้างอิง (`#ref-N`), รากศัพท์ (`roots`) และป้ายความเชื่อมโยงพร้อมกันโดยไม่ต้องเลื่อนขึ้นลง

### 9.3 การติดตามความคืบหน้าการอ่าน (Reading Progress & Section Tracking)
- แถบความคืบหน้าแบบเส้นบาง `2px` สี `--reader-accent` ด้านบนสุดของ Reading Surface (แทนที่การซ้อนหลาย Progress Bar)
- ติดตาม Section ที่กำลังอ่านผ่าน `IntersectionObserver` เพื่อซิงค์กับ Table of Contents (`ReadingToc`) และ `ReadCompletionTracker` โดยไม่แย่งสมาธิ

### 9.4 แผนบูรณาการกับ `src/components/reading/reading-page.tsx` และ `reading-dock.tsx`
จากการสำรวจโค้ดปัจจุบันใน `src/components/reading/reading-page.tsx` และ `src/components/reading/reading-dock.tsx` พบจุดที่จะปรับเข้าสู่ Design Bible v1.0 ใน **Phase 4** ดังนี้:
1. **`reading-page.tsx`:**
   - ปัจจุบันใช้คลาส `reading-grid ... lg:grid-cols-[1fr_min(760px,100%)_1fr]`, `tpl-reading`, `font-serif text-fluid-h2`, และ `radial-gradient` ambient backdrop ด้านบนบทความ (บรรทัด 259-281)
   - แผนปรับ: หุ้มพื้นที่เนื้อหาหลักด้วย `.ds-reading-surface` พร้อม attribute `data-reading-theme`, เปลี่ยนความกว้างบทความเริ่มต้นจาก `760px` เป็น `720px` (`--container-reading`) พร้อมตัวเลือกขยาย `760px` (`--container-longform`), ถอด Ambient radial-gradient และเปลี่ยนปุ่ม CTA จาก `bg-gradient-to-br` (บรรทัด 466) เป็น Solid Button `--color-bronze-dark` และปรับกล่อง Caution (บรรทัด 367) ให้ใช้ Semantic Warning border + Graphite/Ink text ที่ผ่าน Contrast `>= 4.5:1`
   - ปรับ `FontSizeControl` เดิมให้ขยายเป็น `ReadingControls` ที่คุมได้ทั้ง Theme (Paper/White/Sepia/Dark), Font Size (`17px` default), Line Height (`1.8` default), Content Width (`720px` default), และ Mode Switcher
2. **`reading-dock.tsx`:**
   - ปัจจุบันใช้ Client Component แสดงปุ่มกลมขนาด `h-11 w-11` (`44×44px` ซึ่งดีอยู่แล้ว) แต่ใช้ `shadow-[0_8px_24px_-8px_rgba(0,0,0,0.6)] backdrop-blur` และอิโมจิ (`🔗`, `🖨`) รวมถึง `group-hover:scale-110`
   - แผนปรับใน Phase 4: แทนที่เงาดำเข้มและ `backdrop-blur` ด้วยพื้นทึบ `--reader-surface` + ขอบ `1px solid var(--reader-border)` (Zero heavy shadow / No glassmorphism), แทนที่อิโมจิด้วยไอคอน SVG เส้นบางจาก `src/components/icons.tsx`, และเพิ่มปุ่มสลับ Reading Theme / Focus Mode ลงใน Dock อย่างเป็นระเบียบ

---

## §10. Interaction & Motion (ปฏิสัมพันธ์และระบบการเคลื่อนไหว)

### 10.1 โทเค็นระยะเวลาและความเร่ง (Motion Duration & Easing Tokens)
| ชื่อระดับ | ความหมายการใช้งาน | CSS Variable (Canonical) | ค่าเวลา |
|---|---|---|---|
| **Instant** | Hover เปลี่ยนสีข้อความ, Focus ring, Micro-feedback | `--duration-instant` | `100ms` |
| **Fast** | ปุ่มกด, Toggle, Tab indicator, Tooltip | `--duration-fast` | `150ms` |
| **Normal** | Dropdown, Card border highlight, Input focus | `--duration-normal` | `200ms` |
| **Moderate** | Modal, Drawer, Accordion expand/collapse | `--duration-moderate` | `300ms` |
| **Slow** | การเปลี่ยนธีมการอ่าน หรือสลับโหมดหน้าจอขนาดใหญ่ | `--duration-slow` (CSS §14-16 = `300ms`) / `--duration-slower` (§11 = `400ms`) | `300ms` / `400ms` |

> **หมายเหตุการประสานโทเค็นระหว่าง §11 กับ §14-16:**  
> ในบล็อก CSS มาตรฐานของ Design Bible v1.0 (§14-16) ระบุ `--duration-slow: 300ms;` ขณะที่ตาราง §11 ระบุ `Moderate 300ms` และ `Slow 400ms` เพื่อไม่ให้เกิดความขัดแย้ง ระบบโทเค็นใน Phase 1 จึงคง `--duration-slow: 300ms;` ไว้ตามโค้ดอ้างอิง §14-16 และเพิ่ม `--duration-moderate: 300ms;` กับ `--duration-slower: 400ms;` (พร้อมบันทึก Mapping นี้ใน `src/design-system/tokens.ts`)

- **Easing Curves:**
  - **Standard:** `--ease-standard: cubic-bezier(0.2, 0, 0, 1);` - การเคลื่อนไหวหลักที่เริ่มเร็วและหยุดนุ่มนวล
  - **Enter:** `--ease-enter: cubic-bezier(0, 0, 0.2, 1);` - องค์ประกอบที่ปรากฏเข้าสู่หน้าจอ (Modal, Toast, Dropdown)
  - **Exit:** `--ease-exit: cubic-bezier(0.4, 0, 1, 1);` - องค์ประกอบที่ถอยออกจากหน้าจอ

### 10.2 กฎเหล็กด้านสมรรถนะและการเคลื่อนไหว
1. **Animate เฉพาะ `transform` และ `opacity`:** ห้าม Animate `width`, `height`, `top`, `left`, `margin` เพื่อหลีกเลี่ยง Layout Thrashing (ยกเว้น Accordion ที่ใช้ `grid-template-rows` หรือ `transform` เมื่อจำเป็น)
2. **ห้าม Autoplay / Parallax ที่ไม่จำเป็น:** ยุติการใช้แอนิเมชันลอยตัวต่อเนื่องหรือ Parallax เชิงตกแต่ง (เช่น `.symbol-parallax` และ `.ambient-glow` ในโค้ดเดิม) เพื่อให้หน้าอ่านนิ่งสนิท
3. **เคารพ `prefers-reduced-motion: reduce` อย่างสมบูรณ์:** เมื่อผู้ใช้เปิด Reduce Motion บน OS โทเค็น `--duration-*` ทั้งหมดใน `.ds-foundation` จะถูกยุบเป็น `0.01ms` และปิด Scroll Smooth รวมถึง Transform transition ทั้งหมด

---

## §11. Accessibility WCAG 2.2 AA (การเข้าถึงและความเปรียบต่างของสี)

ARCHRON ตั้งเป้าผ่านมาตรฐาน **WCAG 2.2 Level AA** อย่างเคร่งครัด โดยมีเกณฑ์ขั้นต่ำคือ:
- **ข้อความปกติ (Normal Text):** Contrast Ratio **`>= 4.5:1`**
- **ข้อความขนาดใหญ่ (`>= 24px` ปกติ หรือ `>= 18.66px` ตัวหนา) และองค์ประกอบ UI / เส้นขอบ / ไอคอนสื่อความหมาย:** Contrast Ratio **`>= 3.0:1`**

### 11.1 ตารางตรวจสอบค่า Contrast เชิงคณิตศาสตร์ (WCAG 2.2 AA Audit Table)
คำนวณจากสูตร sRGB Relative Luminance ของ W3C WCAG 2.2 สำหรับคู่สีทุกชุดใน Design Bible v1.0:

| คู่สี (Foreground on Background) | ค่า Hex | Contrast Ratio | เกณฑ์ AA Normal (`>=4.5`) | เกณฑ์ AA Large/UI (`>=3.0`) | ข้อกำหนดการใช้งานในระบบ |
|---|---|---:|:---:|:---:|---|
| **Ink on Paper** (Reading Default) | `#20201E` / `#F7F6F2` | **15.09:1** | ผ่าน (AAA) | ผ่าน | ข้อความหลักและหัวข้อบน Paper |
| **Ink on White** | `#20201E` / `#FFFFFF` | **16.32:1** | ผ่าน (AAA) | ผ่าน | ข้อความหลักบน White Card |
| **White Theme Text on White** | `#252525` / `#FFFFFF` | **15.33:1** | ผ่าน (AAA) | ผ่าน | ข้อความใน Reading Theme "White" |
| **Sepia Theme Text on Sepia** | `#463C30` / `#F1E8D7` | **8.86:1** | ผ่าน (AAA) | ผ่าน | ข้อความใน Reading Theme "Sepia" |
| **Sepia Muted on Sepia** | `#615545` / `#F1E8D7` | **5.97:1** | ผ่าน | ผ่าน | Metadata / Caption ในธีม Sepia |
| **Dark Theme Text on Dark** | `#E7E5DF` / `#191A1C` | **13.83:1** | ผ่าน (AAA) | ผ่าน | ข้อความใน Reading Theme "Dark" |
| **Dark Muted on Dark** | `#A6A39B` / `#191A1C` | **6.91:1** | ผ่าน | ผ่าน | Metadata / Caption ในธีม Dark |
| **Graphite on Paper** | `#454541` / `#F7F6F2` | **8.91:1** | ผ่าน (AAA) | ผ่าน | ข้อความรองและ Metadata บน Paper |
| **Graphite on White** | `#454541` / `#FFFFFF` | **9.63:1** | ผ่าน (AAA) | ผ่าน | ข้อความรองและ Metadata บน White Card |
| **Bronze Dark on Paper** | `#76613F` / `#F7F6F2` | **5.47:1** | ผ่าน | ผ่าน | **ลิงก์, Accent Text และ Focus Ring บน Paper** |
| **Bronze Dark on White** | `#76613F` / `#FFFFFF` | **5.91:1** | ผ่าน | ผ่าน | **ลิงก์, Accent Text และพื้นหลังปุ่มหลักข้อความขาว** |
| **Bronze Dark on Sepia** | `#76613F` / `#F1E8D7` | **4.86:1** | ผ่าน | ผ่าน | ลิงก์และ Accent Text ในธีม Sepia |
| **Bronze on Dark Theme** | `#9A8057` / `#191A1C` | **4.64:1** | ผ่าน | ผ่าน | ลิงก์และ Accent Text ในธีม Dark |
| **Bronze on Paper** | `#9A8057` / `#F7F6F2` | **3.47:1** | *ไม่ผ่าน (<4.5)* | ผ่าน | **UI-Only / Large Display >=24px เท่านั้น** (ห้ามใช้เป็นข้อความปกติบน Paper) |
| **Bronze on White** | `#9A8057` / `#FFFFFF` | **3.75:1** | *ไม่ผ่าน (<4.5)* | ผ่าน | **UI-Only / เส้นขอบ / ไอคอน / Large Text เท่านั้น** (ห้ามใช้ข้อความขาวบนพื้น `#9A8057` ขนาดปกติ) |
| **Stone on Paper** | `#8C8981` / `#F7F6F2` | **3.23:1** | *ไม่ผ่าน (<4.5)* | ผ่าน | **UI-Only / ไอคอนรอง / เส้นคั่น / Large Text เท่านั้น** (ข้อความขนาดเล็กต้องใช้ `#454541`) |
| **Stone on White** | `#8C8981` / `#FFFFFF` | **3.49:1** | *ไม่ผ่าน (<4.5)* | ผ่าน | **UI-Only / Large Text เท่านั้น** |
| **Success on Paper / White** | `#47745B` / `#F7F6F2` (`#FFFFFF`) | **4.96:1** (`5.36:1`) | ผ่าน | ผ่าน | ข้อความและไอคอนสถานะสำเร็จ |
| **Danger on Paper / White** | `#A34F4A` / `#F7F6F2` (`#FFFFFF`) | **5.14:1** (`5.56:1`) | ผ่าน | ผ่าน | ข้อความแจ้งข้อผิดพลาดและอันตราย |
| **Info on Paper / White** | `#526F8A` / `#F7F6F2` (`#FFFFFF`) | **4.86:1** (`5.25:1`) | ผ่าน | ผ่าน | ข้อความและไอคอนหมายเหตุข้อมูล |
| **Warning on Paper / White** | `#A77B35` / `#F7F6F2` (`#FFFFFF`) | **3.51:1** (`3.80:1`) | *ไม่ผ่าน (<4.5)* | ผ่าน | **ใช้กับขอบ/ไอคอน/ป้ายขนาดใหญ่เท่านั้น** - ข้อความคำเตือนขนาดปกติใช้ `#76613F` หรือ `#20201E` |
| **Disabled on Paper** | `#B9B7B0` / `#F7F6F2` | **1.86:1** | *ยกเว้นตามมาตรฐาน* | *ยกเว้นตามมาตรฐาน* | ได้รับการยกเว้นภายใต้ WCAG 2.2 SC 1.4.3 (Inactive User Interface Components) |

### 11.2 ข้อกำหนดด้านโครงสร้างและการโต้ตอบ (WCAG 2.2 AA Behavioral Requirements)
1. **Keyboard Navigation:** ทุกฟีเจอร์ (เมนู Dropdown, Tab, Reading Controls, Modal, Constellation Search) ต้องใช้งานได้ด้วยคีย์บอร์ดล้วน (`Tab`, `Shift+Tab`, `Enter`, `Space`, `Escape`, Arrow Keys)
2. **Visible Focus (SC 2.4.7 & 2.4.11):** ทุกองค์ประกอบแบบโต้ตอบต้องมีวงแหวนโฟกัสชัดเจน (`outline: 2px solid var(--focus-ring-color)` สี `#76613F`, `outline-offset: 2px`) โดยไม่ถูก Header แบบ Sticky บัง (ใช้ `scroll-margin-top` รองรับ Header และ `#ref-N`)
3. **Semantic HTML & Landmarks:** ใช้ `<header>`, `<nav>`, `<main>`, `<aside>`, `<footer>`, `<article>`, `<dl>/<dt>/<dd>`, และลำดับ `<h1>`→`<h2>`→`<h3>` ไม่ข้ามระดับ
4. **Zoom & Reflow (SC 1.4.10):** รองรับการซูม `400%` และหน้าจอแคบสุด `320px` โดยไม่มี Horizontal Scrollbar ของหน้าเว็บ (ข้อความต้อง Reflow ได้)
5. **Touch Target Size (SC 2.5.8 & เป้าหมายขั้นสูงระดับองค์กร):** องค์ประกอบที่แตะได้ทุกชิ้นบน Mobile และปุ่มไอคอนต้องมีขนาดอย่างน้อย **`44×44px`** (`--touch-target-min: 44px`)
6. **Reduced Motion:** เคารพ `@media (prefers-reduced-motion: reduce)` เสมอ

---

## §12. Responsive Design (การออกแบบรองรับทุกขนาดหน้าจอ)

- **Mobile-First CSS Architecture:** เขียนสไตล์ฐานสำหรับ `0-639px` ก่อน แล้วขยายด้วย `@media (min-width: 640px)` (Tablet), `@media (min-width: 1024px)` (Desktop), และ `@media (min-width: 1440px)` (Wide)
- **Stepped Typography Scaling:** ใช้ Breakpoint เดียวกันที่ `1024px` เพื่อขยับจาก Mobile Type Scale (`16px` Body, `32px` H1) เป็น Desktop Type Scale (`17px` Body, `40px` H1) ทำให้พฤติกรรมคาดเดาได้แม่นยำกว่าการใช้สูตร `clamp()` หลายสูตรที่ไม่ตรงกันระหว่าง `globals.css` กับ `typography.css`
- **Safe-Area Insets:** รองรับจอที่มี Notch และ Home Indicator บนมือถือด้วย `env(safe-area-inset-bottom)` / `env(safe-area-inset-top)` สำหรับ Mobile Tabbar และ Reading Controls Drawer
- **Reading Dock & TOC Responsive Behavior:**
  - บนหน้าจอ `< 1024px`: ซ่อน Sticky Left TOC และ Floating Reading Dock ด้านขวา ย้ายการเข้าถึง TOC และ Reading Controls ไปที่ Drawer/Sheet ด้านล่างหรือหัวบทความ เพื่อไม่ให้บังคอลัมน์อ่าน `4 cols`
  - บนหน้าจอ `1024px-1279px`: แสดง Left TOC + คอลัมน์กลาง `720px` + Reading Dock ด้านขวา
  - บนหน้าจอ `>= 1280px` (`xl` / `1440px+`): แสดงครบทั้ง Left TOC, คอลัมน์กลาง `720px`-`760px`, และ Right Context Panel (Local Graph + Backlinks)
- **การป้องกัน Horizontal Overflow:** ใช้ `overflow-x: clip` กับ `html, body` (ไม่ใช้ `overflow-x: hidden` เพื่อรักษาการทำงานของ `position: sticky` ใน TOC) และกำหนด `min-width: 0` ให้ Grid Children ทุกตัว

---

## §13. Design Tokens (สัญญาโทเค็นระดับ CSS และ TypeScript)

### 13.1 ชั้นข้อมูลของ Design Tokens (3-Tier Token Architecture)
1. **CSS Custom Properties (`src/design-system/tokens.css`, `themes.css`):** Single Source of Truth สำหรับเบราว์เซอร์ (รองรับตัวแปรอ้างอิงตาม Design Bible v1.0 §14-16 ทั้งหมด)
2. **Tailwind v4 `@theme` Bridge (`src/design-system/tailwind-bridge.css`):** แมปโทเค็นสู่ยูทิลิตีของ Tailwind v4 ด้วยคำนำหน้า **`--*-ds-*`** (เช่น `--color-ds-ink`, `--color-ds-paper`, `--color-ds-bronze`, `--font-ds-sans`, `--font-ds-serif`, `--font-ds-mono`, `--spacing-ds-4`, `--radius-ds-md`) โดยวางให้ `@import` **ต่อท้าย `@import "tailwindcss";` ทันที** เมื่อเริ่มนำเข้าใน Phase 2+ เพื่อไม่ให้ชนกับยูทิลิตีเดิมใน `src/app/globals.css`
3. **TypeScript Contract (`src/design-system/tokens.ts`, `contrast.ts`, `index.ts`):** ส่งออกค่าโทเค็นทั้งหมดในรูป `as const` objects พร้อม Union Types (`erasableSyntaxOnly: true` - ห้ามใช้ `enum`) และเครื่องมือคำนวณ/ตรวจสอบ WCAG 2.2 AA Contrast ที่ตรวจสอบความตรงกัน 1:1 กับไฟล์ CSS ผ่าน Vitest

### 13.2 รายการโทเค็นหลัก (Canonical CSS Token Contract)
- **Colors:** `--color-ink` (`#20201E`), `--color-paper` (`#F7F6F2`), `--color-white` (`#FFFFFF`), `--color-graphite` (`#454541`), `--color-stone` (`#8C8981`), `--color-line` (`#E4E1D9`), `--color-bronze` (`#9A8057`), `--color-bronze-dark` (`#76613F`), `--color-input-border` (`#D8D5CD`), `--color-success` (`#47745B`), `--color-warning` (`#A77B35`), `--color-danger` (`#A34F4A`), `--color-info` (`#526F8A`), `--color-disabled` (`#B9B7B0`)
- **Reading Themes:** `[data-reading-theme="paper"|"white"|"sepia"|"dark"]` กำหนด `--reader-bg`, `--reader-text`, `--reader-muted`, `--reader-border`, `--reader-accent`, `--reader-surface`
- **Typography:** `--font-sans`, `--font-serif`, `--font-mono`, `--text-xs`..`--text-display`, `--type-display`..`--type-micro`, `--leading-tight`, `--leading-h1`, `--leading-heading`, `--leading-h3`, `--leading-h4`, `--leading-body-lg`, `--leading-body`, `--leading-body-sm`, `--leading-caption`, `--tracking-display`..`--tracking-uppercase`
- **Spacing, Containers & Grid:** `--space-1`..`--space-24`, `--container-reading` (`720px`), `--container-longform` (`760px`), `--container-article-header` (`880px`), `--container-main` (`1200px`), `--container-wide` (`1320px`), `--grid-columns`, `--grid-gutter`, `--grid-margin`
- **Radius, Borders, Motion & A11y:** `--radius-sm` (`2px`), `--radius-md` (`4px`), `--radius-lg` (`6px`), `--border-default`, `--duration-instant`..`--duration-slower`, `--ease-standard`, `--ease-enter`, `--ease-exit`, `--touch-target-min` (`44px`), `--focus-ring-color`, `--focus-ring-width`, `--focus-ring-offset`

---

## §14. Recommended Component Architecture (สถาปัตยกรรมคอมโพเนนต์สำหรับ Next.js 16 / React 19 / Tailwind v4)

### 14.1 ขอบเขต Server vs Client (React 19 RSC Boundaries)
- **Server Components (Default):** หน้าแสดงรายการ (`/articles`, `/concepts`, `/disciplines`, `/schools`, `/thinkers`), `ReadingPage`, `ReadingDocumentContent`, `MetaCard`, Citation/Reference List, และ `EditorialBlock` ทุกตัวที่ไม่ต้องการ State ฝั่งเบราว์เซอร์ เพื่อลด JavaScript Bundle และคงประสิทธิภาพ SSR/ISR (`revalidate = 300`)
- **Client Islands (`"use client"` เฉพาะจุดโต้ตอบ):**
  - `ReadingThemeProvider` / `ReadingControls` (จัดการ State ของ 4 ธีม, ขนาดฟอนต์, ความกว้าง, และโหมดการอ่าน พร้อมบันทึกใน `localStorage` และ `data-reading-theme`)
  - `Modal` / `Dialog` (Focus trap, `Escape` handler, Portal)
  - `Tabs` / `Accordion` (Keyboard arrow navigation, `aria-selected` / `aria-expanded`)
  - `ReadingDock` & `ReadingToc` (Scroll observer, Copy link)

### 14.2 ข้อกำหนดเฉพาะสำหรับ `reactCompiler: true` และ TypeScript `6.0.2`
1. **React Compiler (`next.config.mjs` มี `reactCompiler: true`):**
   - ไม่ต้องห่อคอมโพเนนต์หรือฟังก์ชันด้วย `useMemo` / `useCallback` / `React.memo` พร่ำเพรื่อ ให้เขียนโค้ดเชิงประกาศ (Declarative) ที่บริสุทธิ์เพื่อให้ Compiler จัดการ Memoization อัตโนมัติ
   - **ห้ามอ่าน/เขียน `ref.current` ระหว่าง Render** และหลีกเลี่ยง Side Effect ใน Render Phase
2. **TypeScript `erasableSyntaxOnly: true` (`tsconfig.json`):**
   - **ห้ามใช้ `enum`**, runtime `namespace` หรือ Constructor Parameter Properties เด็ดขาด
   - ใช้ `export const ... = { ... } as const;` ร่วมกับ `export type X = (typeof OBJ)[keyof typeof OBJ];` และใช้ `import type` / `export type` อย่างชัดเจน
3. **การแยก Tailwind v4 CSS-first Layer:**
   - ใช้ `@theme` เฉพาะใน `tailwind-bridge.css` โดยหลีกเลี่ยง Dynamic class string ที่ Tailwind static scanner ตรวจไม่พบ (เช่น `bg-[${var}]`); ให้ใช้ Style token หรือ Class mapping ที่คงที่แทน

### 14.3 โครงสร้างโฟลเดอร์แนะนำ (`src/design-system/`)
```text
src/design-system/
├── tokens.css                 # [Phase 1] :root CSS custom properties ตาม Design Bible v1.0
├── themes.css                 # [Phase 1] 4 Reading Themes + .ds-reading-surface
├── typography.css             # [Phase 1] Type roles + .ds-prose + Thai-safe tracking
├── grid.css                   # [Phase 1] Containers + 4/8/12 responsive grid
├── foundation.css             # [Phase 1] Entry CSS รวม .ds-foundation, focus-visible, reduced-motion
├── tailwind-bridge.css        # [Phase 1] Tailwind v4 @theme bridge (--*-ds-* tokens)
├── tokens.ts                  # [Phase 1] Typed token registry (erasableSyntaxOnly)
├── contrast.ts                # [Phase 1] WCAG 2.2 AA contrast engine & theme validator
├── index.ts                   # [Phase 1] Barrel export ของระบบโทเค็น
├── primitives/                # [Phase 2] Button, Card, Input, Badge, Modal, Tabs
├── reading/                   # [Phase 4] ReadingSurface, ReadingControls, ReadingModeSwitcher, Progress
└── patterns/                  # [Phase 3 & 5] EditorialBlock (6 EDS layers), LearningPath, ConstellationShell
```

---

## §15. Implementation Roadmap Phase 1-6 (แผนการพัฒนา 6 ระยะ)

| Phase | ชื่อระยะ | Deliverables หลัก | Entry Criteria | Exit Criteria | Dependencies |
|---|---|---|---|---|---|
| **Phase 1** | **Visual Foundation** *(รอบปัจจุบัน - Isolated)* | `docs/design-system/archron-design-bible-v1-architecture-plan.md`, `src/design-system/*.css` (6 ไฟล์), `src/design-system/*.ts` (3 ไฟล์), `tests/unit/design-system/*.test.ts` (3 ไฟล์) | Design Bible v1.0 Spec และ `AGENTS.md` Guardrails | `npm run test:unit`, `npx tsc --noEmit`, `npm run lint`, `npm run build` ผ่านทั้งหมด และ **โค้ดเดิม 0 ไฟล์ถูกแก้ไข (R3)** | ไม่มี (ทำงานแยกส่วนสมบูรณ์) |
| **Phase 2** | **Core UI Primitives** | `src/design-system/primitives/`: `Button` (S/M/L, 3 variants, no gradient), `Card` (20px pad, 6px radius, 0 shadow), `Input`/`Textarea`/`Select` (44px height, `#D8D5CD`), `Badge`, `Modal` (`560px`, focus trap, `Esc`), `Tabs` + Unit/A11y tests + `@import "./tailwind-bridge.css"` opt-in sandbox | Phase 1 ผ่าน Gate ทั้งหมด | ทุก Primitive ผ่าน Vitest + Keyboard/ARIA verification + ไม่มี Visual regression ในหน้าเดิม | Phase 1 (`tokens.css`, `tailwind-bridge.css`, `tokens.ts`, `contrast.ts`) |
| **Phase 3** | **Page Templates** | 6 Page Template wrappers/layouts (`Home`, `Library`, `Discipline`, `Article`, `Learning`, `Reader`), การเปลี่ยน `next/font/google` ใน `src/app/layout.tsx` (ตามแผน §4.5), โครงสร้าง `.ds-foundation` opt-in ราย Route และ EDS 6-layer wrappers (`Identity`..`Navigation`) | Phase 2 Primitives พร้อมใช้งาน และตรวจ Bundle budget ของเว็บฟอนต์แล้ว | Route กลุ่มทดสอบ (เช่น `/articles/[slug]` และ `/concepts/[slug]`) เรนเดอร์ด้วยกริด 4/8/12 และฟอนต์ชุดใหม่ได้สมบูรณ์บน SSR/ISR | Phase 1 + Phase 2 |
| **Phase 4** | **Reading Experience** | `ReadingSurface` (4 ธีม: Paper/White/Sepia/Dark), `ReadingControls` (Font Size `17px` default, Line Height `1.8`, Width `720px`/`760px`), 4 Reading Modes (`Standard`, `Focus`, `Distraction-Free`, `Study`), Reading Progress bar + TOC sync, ปรับปรุง `reading-page.tsx` และ `reading-dock.tsx` | Phase 3 Article/Reader Templates และ Font swap เสร็จสมบูรณ์ | สลับ 4 ธีมและ 4 โหมดได้โดยไม่เกิด FOUC/Layout shift; ทุกธีมผ่าน WCAG 2.2 AA; Persistence ทำงานถูกต้อง | Phase 2 + Phase 3 |
| **Phase 5** | **Learning Experience** | ปรับโฉม `/constellation` (สีเส้น/โหนดตาม Palette ใหม่ + `Bronze`), `/reading-sets/[slug]` (Guided Paths), `/compare` (Comparative Matrix), `/timeline`, และ `/profile` (Academic Seals + Study Notes) | Phase 3 Page Templates และ Phase 4 Reading Experience เสถียร | โมดูลการเรียนรู้ทั้งหมดใช้โทเค็นจาก `src/design-system/` โดยตรง ไม่เหลือค่าสี VOS/Cardinal Red ค้าง | Phase 3 + Phase 4 |
| **Phase 6** | **Quality Assurance & Legacy Retirement** | ตรวจสอบ WCAG 2.2 AA แบบ Automated + Manual Screen Reader/Keyboard, Playwright visual & responsive checks (`320px`, `640px`, `1024px`, `1440px`, Zoom `400%`), Performance & CLS budget, และถอดถอนไฟล์ CSS เก่าใน `src/app/*.css` ที่ย้ายครบแล้ว | Phase 1-5 ครบทุก Route ของระบบ | 0 Critical/Serious A11y issues, `npm run test`, `npm run test:unit`, `npm run lint`, `npm run build` ผ่าน 100%, ปิด Legacy CSS ได้สะอาด | Phase 1-5 |

### 15.1 การบริหารความเสี่ยง (Risk Mitigations Matrix)
| ความเสี่ยง (Risk) | ผลกระทบ | มาตรการป้องกันและลดความเสี่ยง (Mitigation) |
|---|---|---|
| **`:root` CSS Variable Collision** ระหว่าง `src/app/*.css` เดิมกับ Design Bible v1.0 | สี/ฟอนต์/Spacing ในหน้าเดิมเพี้ยนทันทีหากนำเข้า CSS ใหม่ตรงๆ | Phase 1 แยกไฟล์โดยไม่ Import เข้า `src/app/globals.css`; Phase 2-3 ใช้ `.ds-foundation` scope และ `--*-ds-*` ใน `tailwind-bridge.css` |
| **Typography FOUT / Layout Shift** เมื่อสลับจาก 5 ฟอนต์เดิมเป็นฟอนต์ IBM Plex / Source Serif 4 | ค่า CLS พุ่งสูงหรือโหลดฟอนต์ภาษาไทยช้าบนมือถือ | ใช้ `next/font/google` พร้อม `display: "swap"`, จำกัดไม่เกิน 3 Families ต่อหน้าทั่วไป, Subset เฉพาะ `thai` + `latin` |
| **Thai Diacritic Collision** จาก Negative Letter-Spacing | สระบน/วรรณยุกต์ซ้อนหรือขาดบนหัวข้อและย่อหน้า | บังคับ `letter-spacing: 0` บน `:lang(th)` body prose และใช้ `line-height: 1.8` เป็นฐาน |
| **Contrast Failure บนปุ่ม/ลิงก์สี Bronze `#9A8057`** | ข้อความปกติบน Paper/White ไม่ผ่านเกณฑ์ AA `4.5:1` | แยกบทบาทเชิงสัญญาชัดเจน: ใช้ `#76613F` (`5.47:1`) สำหรับข้อความ/ลิงก์/ปุ่มทึบในธีมสว่าง และใช้ `#9A8057` (`4.64:1`) ในธีม Dark หรือเส้นขอบ UI |
| **การแตะต้อง Global Chrome เกินขอบเขต (`AGENTS.md` Rule #2)** | กระทบ Navigation/Footer ทั่วทั้งเว็บไซต์โดยไม่ได้รับคำสั่ง | ยึดกฎ R3 อย่างเคร่งครัดใน Phase 1-2; ปรับ Chrome ใน Phase 3-6 เฉพาะเมื่อมีการอนุมัติแผนย้ายแต่ละขั้น |

---

## §16. Migration Strategy from Current `src/app/globals.css` & `src/app/layout.tsx` (กลยุทธ์การย้ายระบบแบบไร้รอยต่อ)

### 16.1 การวิเคราะห์การชนกันของตัวแปร `:root` (`:root` Collision Audit)
จากการตรวจสอบไฟล์ `src/app/globals.css`, `spacing.css`, `typography.css`, `motion.css`, `grid.css`, และ `containers.css` พบตัวแปร `:root` ชื่อเดียวกันแต่มีค่าต่างกันดังนี้:

| ชื่อตัวแปรที่ชนกัน | ค่าในระบบเดิม (`src/app/*.css`) | ค่าใน Design Bible v1.0 (`src/design-system/tokens.css`) | ผลกระทบหาก Import ชนกันบน `:root` โดยตรง |
|---|---|---|---|
| `--font-sans` | `Figtree` + `Prompt` | `"IBM Plex Sans Thai", "IBM Plex Sans", sans-serif` | ฟอนต์ UI ทั่วเว็บเปลี่ยนกะทันหันโดยที่ `layout.tsx` ยังไม่ได้โหลดฟอนต์ใหม่ |
| `--font-serif` | `EB Garamond` + `Noto Serif Thai` | `"Noto Serif Thai", "Source Serif 4", serif` | หัวข้อเปลี่ยนไปใช้ Fallback serif หากยังไม่โหลด `Source Serif 4` |
| `--font-mono` | `"JetBrains Mono", ...` | `"IBM Plex Mono", monospace` | ฟอนต์โค้ด/ตัวเลขเปลี่ยนทันที |
| `--text-xs` .. `--text-4xl` | `typography.css` ใช้ `clamp(...)` ฐาน `15-16px` / `globals.css` ใช้ `clamp` อื่น | ค่าคงที่ `0.75rem` .. `2.5rem` (ฐาน `17px` สำหรับ `--text-base`) | ขนาดตัวอักษรหน้าเดิมทั้งหมดเปลี่ยนสัดส่วน |
| `--space-1` .. `--space-12` | `globals.css` ใช้ระบบ 8pt (`space-5: 1.5rem` = `24px`, `space-12: 8rem` = `128px`) | ฐาน 4px (`space-5: 20px`, `space-12: 48px`) | Padding/Margin หน้าที่อ้าง `--space-5`..`--space-12` หดตัวผิดรูป |
| `--color-success/warning/info` | `#6AAA7A` / `#D4AA50` / `#7A8ABA` | `#47745B` / `#A77B35` / `#526F8A` | สี Badge/Alert ในหน้า Studio และ Admin เปลี่ยนโทน |
| `--radius-sm` .. `--radius-lg` | `0.25rem` (`4px`), `0.5rem` (`8px`), `0.85rem` (`13.6px`) | `2px`, `4px`, `6px` | ความโค้งของ `.card-panel` และ Overlay เปลี่ยน |
| `--grid-columns` | `12` (ค่าคงที่ใน `grid.css`) | Responsive `4` → `8` → `12` | Layout ที่อ้าง `--grid-columns` บน Mobile อาจยุบเหลือ 4 คอลัมน์โดยไม่ตั้งใจ |
| `--ease-standard` | `cubic-bezier(0.4, 0, 0.2, 1)` (`motion.css`) | `cubic-bezier(0.2, 0, 0, 1)` | เส้นโค้งแอนิเมชันเดิมเปลี่ยนจังหวะ |
| `--container-reading` / `--container-wide` | `760px` / `1280px` (`containers.css`) | `720px` / `1320px` | ความกว้างหน้าเดิมที่อิง `containers.css` เปลี่ยน |

### 16.2 ตารางเทียบเคียงโทเค็น (Token-Mapping Table: Current → Design Bible v1.0)
| หมวดหมู่ | ระบบเดิม (`globals.css` / `*.css` / `doc/design-tokens.json`) | ระบบใหม่ (Design Bible v1.0) | กลยุทธ์การย้าย |
|---|---|---|---|
| **Page Background** | `--color-bg: #F9F5F3` | `--color-paper: #F7F6F2` | ย้ายเป็น `--color-ds-paper` ใน Phase 2-3 |
| **Card Surface** | `--color-bg-card: #FFFFFF` | `--color-white: #FFFFFF` | ตรงกัน คงค่า `#FFFFFF` |
| **Elevated Surface** | `--color-bg-elevated: #EDEBE9` | `--reader-surface` (`#EFECE5` / `#F7F6F2`) | แยกตาม Theme ใน `themes.css` |
| **Borders** | `--color-border: #D7D5CD` / `#D7D5D3` | `--color-line: #E4E1D9`, `--color-input-border: #D8D5CD` | แยกขอบ Layout กับขอบ Input ชัดเจน |
| **Headings / Body Text** | `--color-text-heading: #1A1815` / `--color-text-body: #3A3835` | `--color-ink: #20201E`, `--color-graphite: #454541` | เปลี่ยนเป็น Ink `#20201E` และ Graphite `#454541` |
| **Primary Accent** | `--color-accent: #8C1515` (Cardinal Red) / `--color-premium: #B89A63` | `--color-bronze: #9A8057` / `--color-bronze-dark: #76613F` | ยุบรวม Brand Accent เป็นตระกูล Bronze เดียว |
| **Error / Danger** | `--color-error: #CC7A7A` | `--color-danger: #A34F4A` | ปรับเป็น `#A34F4A` เพื่อให้ผ่าน WCAG AA (`5.14:1`) |
| **Fonts (`layout.tsx`)** | `EB_Garamond`, `Crimson_Pro`, `Prompt`, `Figtree`, `Noto_Serif_Thai` | `IBM_Plex_Sans_Thai`, `IBM_Plex_Sans`, `Noto_Serif_Thai`, `Source_Serif_4`, `IBM_Plex_Mono` | สลับ Loader ใน `layout.tsx` ช่วง Phase 3 |
| **Reading Width** | `--measure: 68ch` / `--width-reading: 760px` | `--container-reading: 720px` (`--container-longform: 760px`) | ตั้งค่าเริ่มต้น `720px` + โหมดขยาย `760px` |
| **Motion** | `--dur-fast: 200ms`, `--dur-base: 300ms`, `--dur-slow: 850ms` | `--duration-instant: 100ms`, `--duration-fast: 150ms`, `--duration-normal: 200ms`, `--duration-moderate: 300ms`, `--duration-slow: 300ms`, `--duration-slower: 400ms` | ลดความหน่วงจาก `850ms` เพื่อความฉับไวเชิงวิชาการ |

### 16.3 ลำดับขั้นการอยู่ร่วมกันและการย้ายระบบ (Coexistence & Migration Sequence)
1. **Stage 0 (Phase 1 - สถานะปัจจุบัน):**  
   `src/design-system/` ดำรงอยู่แบบ **Isolated 100%** ไม่มีไฟล์ใดใน `src/app/` ทำการ `@import` เพื่อรับประกันความเสถียรของ Production และกฎ R3
2. **Stage 1 (Phase 2 - Opt-in Bridge & Scoped Tokens):**  
   - สร้าง Alias/Bridge ใน `src/design-system/tailwind-bridge.css` ด้วยคำนำหน้า `--*-ds-*` (ไม่ชน `--color-bg`, `--space-*`, `--text-*` ของเดิม) และนำเข้าหลัง `@import "tailwindcss";` เฉพาะเมื่อพร้อมเปิดใช้ Design System Primitives
   - ในหน้า Sandbox หรือคอมโพเนนต์ใหม่ ให้ครอบด้วยคลาส **`.ds-foundation`** และใช้คลาส `.ds-*` (`.ds-grid`, `.ds-container`, `.ds-prose`, `.ds-reading-surface`) แทนการปล่อยให้กฎ Base รั่วไปที่ `:root` ทั่วเว็บ
3. **Stage 2 (Phase 3 - Route-by-Route Adoption & Font Swap):**  
   - อัปเดต `src/app/layout.tsx` เพื่อโหลด `IBM_Plex_Sans_Thai`, `IBM_Plex_Sans`, `Noto_Serif_Thai`, `Source_Serif_4`, `IBM_Plex_Mono` (คง Alias ชั่วคราวให้ `--font-heading`, `--font-body`, `--font-ui` ของหน้าเดิมยังอ่านออกระหว่างทยอยย้าย)
   - ย้ายทีละกลุ่ม Route โดยเริ่มจาก **Article & Concept Reading Routes** (`/articles/[slug]`, `/concepts/[slug]`) → **Library Routes** (`/articles`, `/concepts`, `/search`, `/discover`) → **Learning Routes** (`/reading-sets`, `/constellation`, `/profile`) → **Home & Studio** (`/`, `/studio/editor`)
4. **Stage 3 (Phase 4-5 - Reading & Learning Unification):**  
   - ผูก `ReadingPage` และ `ReadingDock` เข้ากับ `[data-reading-theme]` ครบ 4 ธีม และ Reading Controls ทั้ง 4 โหมด
5. **Stage 4 (Phase 6 - Legacy CSS Retirement):**  
   - เมื่อทุก Route ถูกหุ้มหรือย้ายสู่ `.ds-foundation` / `--*-ds-*` ครบ 100% จึงยุบเลิกไฟล์ CSS เดิมที่ซ้ำซ้อนใน `src/app/` ได้แก่ `spacing.css`, `typography.css`, `grid.css`, `motion.css`, `containers.css`, `layout.css`, `cards.css`, `buttons.css`, `inputs.css`, `responsive.css` และ `doc/design-tokens.json` (เก็บเฉพาะสิ่งที่จำเป็นใน `globals.css` ที่ผสานกับ `src/design-system/`)

### 16.4 แผนสำรองและการย้อนกลับแบบ Zero-Downtime (Zero-Downtime Rollback Plan)
เนื่องจากสถาปัตยกรรมแยกโฟลเดอร์ `src/design-system/` ออกจากโค้ดหลักอย่างชัดเจนตั้งแต่ Phase 1:
- **ระดับ Route (Instant Component Rollback):** หากพบความผิดปกติของ Layout หรือ Contrast บน Route ใดหลังเปิดใช้งานใน Phase 3-5 สามารถถอด Wrapper `.ds-foundation` / `[data-reading-theme]` หรือสลับ Route นั้นกลับไปใช้ Component/CSS เดิมได้ภายใน 1 Commit โดยไม่กระทบ Route อื่น
- **ระดับระบบฟอนต์ (Font Rollback):** ระหว่าง Stage 2 ให้คงตัวแปรฟอนต์ชุดเดิมไว้ชั่วคราวใน `layout.tsx` (Dual-variable bridge) จนกว่า Verification ใน Phase 6 จะผ่านครบทุก Viewport จึงค่อยลบ Loader เก่าออก
- **ระดับการ Deploy:** ทุก Phase ต้องผ่านการตรวจสอบ `npm run test:unit`, `npx tsc --noEmit`, `npm run lint`, และ `npm run build` ก่อน Merge ลง `main` เสมอ หากเกิด Incident หลัง Deploy สามารถ `git revert` Commit ของ Phase นั้นได้ทันทีโดยไม่มี Database Schema หรือ RLS Migration ผูกติดอยู่
