# VOLUME 08 - Zero-API Sovereign Web Engineering Architecture (No Supabase)
## สถาปัตยกรรมเว็บอธิปไตยแบบ Zero-API, ยกเลิก Supabase ถาวร, ต้นทุนเซิร์ฟเวอร์ $0/เดือน

> **ประกาศสถาปัตยกรรมสำคัญ:**
> **Supabase ถูกยกเลิกจากการใช้งานอย่างถาวร** เช่นเดียวกับ `@clerk/nextjs`, `@aws-sdk/client-s3`, `resend`, และ External LLM/Search APIs ทั้งหมด - `Archron Protokalia` จะทำงานแบบ **100% Sovereign Zero-API Local-First**

---

## 1. ทำไมถึงเลิกใช้ Supabase และ External APIs? (Full Engineering & Economic Rationale)

| มิติเปรียบเทียบ | สถาปัตยกรรมเดิม (Supabase + Clerk + S3 + External API) | สถาปัตยกรรมใหม่ (Sovereign Zero-API Local-First) |
| :--- | :--- | :--- |
| **ต้นทุนรายเดือน (Cost)** | ค่า Pro Plan / Auth MAU / Bandwidth / Overages เพิ่มตามจำนวนคนอ่าน (แพงและไม่ยั่งยืนสำหรับคลังความรู้) | **`$0 / เดือน`** (โฮสต์ไฟล์ Static บน Cloudflare Pages / GitHub Pages / Vercel Free ได้ไม่จำกัด) |
| **ความเร็วในการตอบสนอง (Latency)** | ต้องรอ Network Round-Trip 80-400ms+ ต่อ Query และ Cold Start | **`< 5-15ms`** (ข้อมูลถูกคอมไพล์เป็น Static JSON + อ่านจาก Memory/IndexedDB ในเครื่อง) |
| **ความเป็นส่วนตัวและ PDPA** | ข้อมูลส่วนตัวและผลการสำรวจจิตใจถูกส่งไปเก็บบน Cloud Server ภายนอก เสี่ยงรั่วไหลและมีภาระ PDPA สูง | **Zero Server-Side PII** ข้อมูลผู้เรียน 100% อยู่ในเครื่องผู้ใช้ ไม่เคยวิ่งผ่านเครือข่าย |
| **ความยั่งยืนระยะยาว (Longevity)** | ถ้าหยุดจ่ายเงินหรือผู้ให้บริการเปลี่ยนราคา/ปิดตัว เว็บพังทั้งระบบ | **100-Year Archival Resilience** เนื้อหาเป็น Git-backed Markdown/MDX + Static Bundle ทำงานได้แม้ไม่มีเน็ต |
| **การสอนคนทำเว็บ (Builder Pedagogy)** | นักพัฒนาพึ่งพา Vendor Lock-in ไม่เข้าใจพื้นฐาน Data Structures และ Browser APIs | นักพัฒนาได้เรียนรู้ **Build-Time AST Compilers, BM25, WebWorkers, IndexedDB, OPFS, WebCrypto** อย่างถ่องแท้ |

---

## 2. แผนผังการทดแทน Dependency เดิมใน `Archron Protokalia`

| สิ่งที่เคยมีใน `package.json` / `src/app/api/` | สถานะใหม่ใน Bible | เทคโนโลยีทดแทนแบบ Zero-API (Native Web + Build-Time) |
| :--- | :--- | :--- |
| `@supabase/supabase-js` | **ถอดออกถาวร** | **Static Knowledge JSON (`public/data/*.json`)** สำหรับเนื้อหาสาธารณะ + **`IndexedDB` & `OPFS`** สำหรับข้อมูลส่วนตัวผู้ใช้ |
| `@clerk/nextjs` | **ถอดออกถาวร** | **Local Sovereign Profile** + การสำรอง/ย้ายข้อมูลข้ามเครื่องด้วยไฟล์เข้ารหัส `.archron-vault` (`WebCrypto AES-256-GCM`) |
| `@aws-sdk/client-s3`, `/api/upload`, `/api/media` | **ถอดออกถาวร** | Static Assets ใน `public/media/` + `OPFS` (Origin Private File System) สำหรับไฟล์โน้ตของผู้ใช้ในเครื่อง |
| `resend` | **ถอดออกถาวร** | ยกเลิก Email Server; Export บทสรุปการเรียนเป็น `.md` / `.json` โดยตรง |
| `/api/sync-content`, `/api/mcp` | **ย้ายไป Build-Time** | **`scripts/build-knowledge.ts`** (คอมไพล์ MDX/UADP ตอน Build ทีเดียวจบ) |
| External Fonts / Analytics CDN | **ห้ามใช้เด็ดขาด** | Self-hosted Fonts (`IBM Plex Sans Thai`, `Noto Serif Thai`, `IBM Plex Mono`) + SVG Icons ในโปรเจกต์ |

---

## 3. โครงสร้างระบบ Sovereign Zero-API (4 Layers)

### Layer 1: Build-Time Knowledge Compiler (`scripts/build-knowledge.ts`)
- อ่านไฟล์เนื้อหาทั้งหมดจาก `content/` (MDX/MD) และฐานข้อมูล `UADP_Corpus`
- ตรวจสอบความถูกต้องด้วย **`Zod 4`** (บังคับ `epistemicStatus`, `domain`, `stratum`, และ Wiki-links `[[slug]]`)
- คอมไพล์ออกเป็น Static Artifacts ใน `public/data/`:
  - `search-index.json` (Inverted Index + BM25 weights ที่ตัดคำไทยด้วย `Intl.Segmenter('th')` แล้ว)
  - `graph.json` (Nodes, Edges, Backlinks, Centrality)
  - `lexicon.json` (พจนานุกรม 6 ชั้น + รากศัพท์)
  - `learning-cards.json` (Socratic & Retrieval Prompts + Cloze Drills)
  - `psychometrics/*.json` (Calibrated IRT/TIRT Item Banks)

### Layer 2: Client-Side WebWorkers (Zero Main-Thread Blocking)
- **`search.worker.ts`:** ค้นหาภาษาไทย-อังกฤษแบบ BM25 + Fuzzy Levenshtein ภายใน `< 15ms`
- **`learning-psycho.worker.ts`:** รัน FSRS-4.5 Spaced Repetition, IRT 2PL/TIRT EAP Estimator (`< 5ms`), และ Graph Shortest-Path

### Layer 3: Local-First Storage & Cryptographic Vault
- **`IndexedDB`:** เก็บความก้าวหน้าการอ่าน, FSRS Card States, Highlights, Socratic Reflections, และ Self-Inquiry Results
- **`WebCrypto` Portable Vault (`.archron-vault`):** เข้ารหัสด้วย **PBKDF2 (SHA-256, 310,000 iterations) + AES-256-GCM** ให้ผู้ใช้ Export/Import ข้อมูลข้ามเครื่องได้เองโดยไม่ต้องมีบัญชี Cloud

### Layer 4: Security & Offline PWA
- **Strict CSP:** `default-src 'self'; connect-src 'self'; font-src 'self'; script-src 'self';` - บล็อกการยิง Request ออกนอกโดเมนในระดับ Browser Engine
- **Service Worker (`public/sw.js`):** Cache App Shell และ `public/data/*.json` ให้ใช้งานได้เต็มรูปแบบแม้ไม่มีอินเทอร์เน็ต
