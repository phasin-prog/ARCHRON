# VOLUME 06 - Gestalt Visual System, Perceptual Color Science & Thai Ergonomics
## ระบบรับรู้ภาพ Gestalt, วิทยาศาสตร์สี OKLCH + APCA, อักษรศาสตร์ไทย และฟิสิกส์การเคลื่อนไหว

> **บทนำ:** *"ความงามที่แท้จริงในเว็บวิชาการคือความคมชัดทางปัญญาและความสบายตาในการรับรู้"* - เล่มนี้สังเคราะห์คลัง **60 แหล่งด้าน Gestalt, UX-UI, Color Psychology, OKLCH/APCA และ Philosophy of Color** เข้ากับ `VOS.md`, `EDS.md`, `SYMBOLS.md`, และ `src/app/globals.css` ของ `Archron Protokalia`

---

## 1. กฎ Gestalt 9 ประการและ InfoVis ใน Archron Protokalia

อ้างอิง **Wertheimer (1923)**, **Koffka (1935)**, **Arnheim (1974)**, **Palmer (1999)**, **Wagemans et al. (2012)**, **Todorović**, **Jeff Johnson**, **Don Norman**, **Colin Ware**, **Stephen Few**, **Lidwell et al.**, และ **Ellen Lupton**:

1. **Proximity (ความใกล้ชิด):** ระยะห่างภายในกลุ่ม (`intra-group`) ต้อง $\le 0.5 \times$ ระยะห่างระหว่างกลุ่ม (`inter-group`) บนสเกล 8pt (`8, 16, 24, 32, 48, 64px`)
2. **Similarity (ความคล้ายคลึง):** วัตถุความรู้ 17 ประเภท (`SYMBOLS.md`) ใช้ **SVG Stroke Only** (Round Cap/Join, น้ำหนักเส้นสม่ำเสมอ) แยกจาก Control ทั่วไป
3. **Common Region & Uniform Connectedness (Palmer, 1999):** ใช้ `Surface Containers` + `1px solid var(--color-line)` แยก Evidence Box กับเนื้อหาหลัก และใช้เส้นเชื่อมที่มีทิศทางใน `/constellation` และ `/timeline`
4. **Figure-Ground & Surface Engine 8 ชั้น (`VOS.md`):** Background $\to$ Canvas $\to$ Surface $\to$ Panel $\to$ Card $\to$ Floating Layer $\to$ Modal $\to$ Tooltip
5. **Closure & Continuity:** ลดกรอบซ้อนกันในการ์ด ใช้ Whitespace และ Baseline Alignment แนวตั้งที่ตรงกัน (`60ch-68ch`)
6. **Pre-Attentive Budget (Colin Ware):** ห้ามใช้ Pre-attentive cues (สีเน้น, ขนาด, ความหนา, การเคลื่อนไหว) เกิน **2 มิติ** พร้อมกันในหนึ่งกลุ่มข้อมูล
7. **Data-Ink Ratio $\to 1.0$ (Stephen Few):** ตัด Decorative Chrome, Glassmorphism, และ Neon Gradients ออกทั้งหมด (`globals.css` & `PRODUCT.md`)

### Route-to-Gestalt Matrix
- `/articles/[slug]`: *Figure-Ground + Continuity + Prägnanz* (ซ่อน Chrome ขณะอ่าน, 6-Layer Progressive Disclosure)
- `/concepts/[slug]` & `/lexicon`: *Common Region + Similarity* (แยก Identity, Etymology, Polysemy, Evidence)
- `/constellation`: *Uniform Connectedness + Pre-attentive Size/Color* (สี = 9 Domains, ขนาด = Graph Centrality)
- `/compare`: *Parallel Alignment + Enclosure* (แถวเทียบตรงระดับ Baseline เพื่อลดภาระ Saccade)

---

## 2. วิทยาศาสตร์สี จิตวิทยาสี และระบบ OKLCH + APCA

อ้างอิง **Munsell**, **Albers (1963)**, **Itten (1961)**, **Elliot & Maier (2012/2015)**, **Valdez & Mehrabian (1994 PAD)**, **Mehta & Zhu (2009)**, **W3C CSS Color Level 4 (`OKLCH`)**, **WCAG 2.2**, **APCA ($L^c$)**, **Material 3 HCT**, **Adobe Leonardo**, **Stripe**, และ **Radix Colors**:

### 2.1 ทำไมต้องย้ายจาก Hex/HSL ไปสู่ `oklch(L C H)` + APCA? (Rationale)
1. **Perceptual Uniformity:** ใน HSL ค่า `L=50%` ของสีเหลืองสว่างกว่าสีน้ำเงินมาก ทำให้การสร้าง 9 Domain Accents ด้วย HSL ได้ความสว่างไม่เท่ากันและพัง WCAG/APCA - แต่ใน **OKLCH** ค่า Lightness ($L$) สอดคล้องกับการรับรู้จริงของตามนุษย์
2. **Albers Relativity & Polarity:** สีเดียวกันดูสว่างต่างกันบนพื้น `paper`, `white`, `sepia`, `dark` การใช้ OKLCH + Relative Color Syntax ช่วยรักษาความเปรียบต่าง **APCA $L^c \ge 75$** (และ WCAG AAA $\ge 7:1$) ได้แม่นยำทั้ง 4 ธีม
3. **Color-in-Context & Low Chroma Discipline:** สีพื้นหลังทุกธีมต้องคุม Chroma ต่ำ (`C <= 0.025`) เพื่อไม่ให้ระบบประสาทตื่นตัวเกินจำเป็น (Low Arousal, High Clarity) และคุมพื้นที่สี Domain Accent ให้ **$\le 5\%$ ของ Viewport**

### 2.2 ตารางอัปเกรด 4 Reading Themes (`globals.css`) เป็น OKLCH
| Theme (`data-reading-theme`) | `--color-paper` (Canvas) | `--color-white` (Surface) | `--color-ink` (Primary Ink) | `--color-line` (Border) | APCA Body $L^c$ |
| :--- | :--- | :--- | :--- | :--- | :---: |
| `paper` (Default) | `oklch(0.971 0.008 90)` | `oklch(0.992 0.003 90)` | `oklch(0.240 0.006 95)` | `oklch(0.905 0.012 88)` | $\ge 92$ |
| `white` | `oklch(0.995 0.000 0)` | `oklch(0.985 0.002 90)` | `oklch(0.260 0.000 0)` | `oklch(0.908 0.008 90)` | $\ge 90$ |
| `sepia` | `oklch(0.928 0.024 78)` | `oklch(0.952 0.020 80)` | `oklch(0.355 0.028 65)` | `oklch(0.858 0.028 78)` | $\ge 78$ |
| `dark` | `oklch(0.215 0.006 260)` | `oklch(0.255 0.007 260)` | `oklch(0.920 0.008 85)` | `oklch(0.315 0.009 260)` | $\ge 85$ |

### 2.3 9 Dynamic Domain Accents (`VOS.md`) ใน OKLCH
- **Psychology (Royal Violet):** $H = 292^\circ$ · **Philosophy (Indigo):** $H = 265^\circ$ · **History (Bronze):** $H = 72^\circ$
- **Religion (Crimson):** $H = 22^\circ$ · **Mythology (Amber):** $H = 82^\circ$ · **Anthropology (Terracotta):** $H = 42^\circ$
- **Linguistics (Emerald):** $H = 162^\circ$ · **Neuroscience (Cyan):** $H = 212^\circ$ · **AI (Azure):** $H = 245^\circ$

---

## 3. สรีรศาสตร์อักษรไทย 4 ชั้น และฟิสิกส์การเคลื่อนไหว

1. **Thai 4-Tier Vertical Glyph Stack:**
   - **Strict Zero-Tracking Guard:** `letter-spacing: 0` ตลอดทั้งเว็บสำหรับภาษาไทย เพื่อป้องกันสระบน/ล่างและวรรณยุกต์หลุดตำแหน่ง
   - **Line-Height:** `1.75-1.85` สำหรับ Body (`IBM Plex Sans Thai`) และ `1.25-1.40` สำหรับ Headings (`Noto Serif Thai`)
   - **Measure:** `60ch-68ch` ลดความผิดพลาดตอนกวาดสายตากลับขึ้นบรรทัดใหม่
2. **Motion Physics (GSAP `3.15` & Three.js `0.185`):**
   - **Weber-Fechner Scale:** `120ms` (Micro-feedback), `220ms` (Surface/Popover), `380ms` (Spatial focus), Hard cap `450ms`
   - **Critically Damped Curve:** `cubic-bezier(0.22, 1, 0.36, 1)` เคลื่อนไหวเฉพาะ `transform` และ `opacity` เพื่อรักษา `CLS = 0.00`
   - **Reduced Motion:** เคารพ `@media (prefers-reduced-motion: reduce)` โดยตัด Animation ทิ้งทันที
