# ARCHRON Design Bible v1.0 - Addendum (ภาคผนวกการใช้งานจริง)

**อ้างอิง:** `docs/design-system/archron-design-bible-v1-architecture-plan.md` (Bible หลัก 16 หมวด) + `PRD.md`
**สถานะ:** Living addendum - บันทึกสิ่งที่พิสูจน์จากโค้ดและภาพจริงแล้ว ไม่ใช่ข้อเสนอใหม่

---

## A. กฎ Tailwind v4 Type-Hint สำหรับตัวแปร (สำคัญมาก - เคยพังจริง)

Tailwind v4 ตีความ `text-[var(--x)]` เป็น **color** เสมอ:

```css
.text-[var(--type-display)] { color: var(--type-display) }  /* ❌ font-size ไม่ถูกตั้ง */
```

กฎบังคับใน ARCHRON:

| ต้องการ | ใช้ | ห้าม |
|---|---|---|
| ขนาดตัวอักษรจาก token | `text-[length:var(--type-*)]` | `text-[var(--type-*)]` |
| สีตัวอักษรจาก token เมื่ออยู่ร่วมกับ size var | `text-[color:var(--color-*)]` | `text-[var(--color-*)]` ปนกับ length ในคลาสเดียวกัน |
| สีตัวอักษรเดี่ยว ๆ (ไม่มี size var ร่วม) | `text-[var(--color-*)]` ได้ (infer เป็น color) | - |

Guard: `tests/unit/design-system/gestalt-icon-leading.test.ts` สแกนห้าม bare `text-[var(--type-` และห้ามผสม length+unhinted color ใน className เดียวกัน

## B. Container Classes และ Overflow

- `.tpl-content` / `.tpl-reference` = container มาตรฐาน (`max-width: var(--container-main)`, `padding-inline: var(--grid-margin)`) - `.tpl-reference` เคยหายจาก globals ทำให้หัวข้อทุกหน้า scaffold ชิดขอบจอและตัวอักษรแรกโดนตัดที่ 320px (พบจากภาพจริง) คืนนิยามแล้วทั้งคู่; `.tpl-reading` = 720px ไม่มี padding ขอบ (ใช้กับคอลัมน์อ่านที่มี grid ของตัวเอง)
- `html, body { overflow-x: clip }` ตาม Bible §12 (clip ไม่ทำลาย `position: sticky` ของ TOC ต่างจาก `hidden`) - แก้ decorative `-inset-5` ใน `/articles` ที่เคยดัน scrollWidth เกิน viewport ทุกขนาด
- คลาส `atmo-*` / `ambient-observatory` เป็น dead classes (ไม่มี CSS) เหลือจากยุคก่อน migration - ไม่คืนค่าเชิงตกแต่งตาม Bible §02 (anti-ambient-glow)

## C. Mobile Bottom Tab Bar (สเปกที่ใช้งานจริง)

| หัวข้อ | ค่ามาตรฐาน |
|---|---|
| จำนวน destination | 5 (สูงสุดตาม mobile-app-design) - คลัง / แผนที่ / หน้าแรก(ตรากลาง) / ค้นหา / นักปราชญ์ |
| Touch target | `min-h-[52px]` ต่อแท็บ, ไอคอน `--icon-lg` (24px), ป้าย `--type-micro` |
| Active state | แท่ง indicator bronze บนขอบบน + สี bronze-dark + ตัวหนา + `aria-current="page"` (ห้ามสีอย่างเดียว) |
| Pressed state | `active:scale-95` (global reduced-motion guard ปิด transform ให้อัตโนมัติ) |
| Safe area | `padding-bottom: env(safe-area-inset-bottom)` + spacer กันเนื้อหาท้ายหน้า |
| แตะแท็บเดิมซ้ำ | เลื่อนขึ้นบนสุด (smooth เคารพ `prefers-reduced-motion`) |
| ซ่อนเมื่อ | `/studio/*` และหน้าอ่านรายชิ้น (`/(articles\|concepts\|books)/:slug`) - หน้าอ่านใช้ `ReadingMobileBar` แทน (แถบล่างเดียวต่อบริบท) |
| หน้าอ่านมือถือ | ReadingMobileBar (คัดลอก/แผนที่/แชร์) ติดขอบล่าง + suite pill ลอยเหนือที่ `bottom-[calc(64px+safe)]` (panel ที่ `116px`) |

## D. Mobile Snappy Mode (PRD §17)

`@media (max-width: 1023px)`: `--duration-moderate/slow: 150ms`, `--duration-slower: 200ms` ใน `globals.css` - แอนิเมชันยาวทั้งหมดสั้นลงบนมือถือโดยไม่ต้องแก้คอมโพเนนต์ และไม่มี ambient/parallax animation เหลือใน globals แล้ว (สถานะเดิมของ Bible §10.2)

## E. หมายเหตุ Responsive เชิงเทคนิค (รู้ไว้ก่อนแก้)

- Type tokens (`--type-*`) สเต็ป **ครั้งเดียวที่ 1024px** ตาม Bible §04.3 - 320 กับ 768 จึงขนาดตัวอักษรเท่ากัน ขณะที่คลาส `md:` ของคอมโพเนนต์สเต็ปที่ 768 (layout ไม่ใช่ type) - ไม่ใช่บั๊ก แต่เวลาออกแบบ tablet ให้จำสองจังหวะนี้ไว้
- root font-size = `var(--type-body)` (16px มือถือ / 17px เดสก์ท็อป) ทำให้ rem ทั้งระบบ (Tailwind spacing + type) ขยายตาม: display ที่ 1024+ วัดจริง **59.5px** ไม่ใช่ 56px ตามตาราง Bible - สัดส่วนคงเดิมทุกตัว จึงเก็บไว้และบันทึกค่าจริงนี้แทนการแก้ root (กระทบทั้งระบบ)
- ตรวจภาพมาตรฐาน: Playwright ขับ Chrome ระบบ + `--disable-features=PrivateNetworkAccessChecks,BlockInsecurePrivateNetworkRequests` (CLI ล้วนโดน `ERR_BLOCKED_BY_CLIENT` กับ loopback) และต้องตั้ง `NEXT_PUBLIC_SUPABASE_*` placeholder ตอน build ไม่งั้น client crash ทุกหน้า

## F. ทะเบียนช่องว่าง PRD (ตรวจ 30 หัวข้อเทียบโค้ดจริง รอบล่าสุด)

| § | สถานะ | หมายเหตุ |
|---|---|---|
| 01-05 Vision/Brand/Users/Personas | มีในโค้ดเป็นพื้นผิว | ตัวชี้วัด CWV/engagement ตรวจจากโค้ดไม่ได้; palette จริงเป็น paper/ink/bronze ไม่ใช่ deep-navy/antique-gold ตาม §02 (Bible v1.0 ชนะ) |
| 06 Scope | บางส่วน | MVP หลาย route มีจริง; ดู §07/§13/§22 |
| 07 Features | บางส่วน | ขาด route: Schools, Profile(เดิม), Studio UI, Collections UI (เซิร์ฟเวอร์มีตาราง) - **เติมแล้วรอบนี้:** Profile + Seals wire, Comments wire (gate) |
| 08 Knowledge Architecture | ✅ | registry/relations/backlinks ครบ |
| 09 Database | ✅ (เอกสารคลาด) | โครงจริงอยู่ที่ `supabase/SYNC_ALL.sql` ไม่ใช่ `schema.sql` ตาม PRD - ควรแก้ PRD |
| 10 Editor | บางส่วน | backend actions+parser มี, UI ตัวเขียน/revision panel/mentions ยังไม่มี route จริง |
| 11 Search | บางส่วน | instant ที่ QuickOpen/HomeSearch/browsers; หน้า `/search` ยัง submit อย่างเดียว |
| 12 Knowledge Map | บางส่วน | หน้า constellation เป็น roots tree + `<noscript>` fallback (ไม่ใช่ radial focus-map ตาม PRD) |
| 13 Studio Dashboard | ❌ ขาด | ไม่มี route/UI - ต้องมี Clerk env + งานสร้างหน้าใหม่ (blocked ข้อมูลบัญชีจริง) |
| 14 Profile | ✅ บางส่วน | route `/profile` + Academic Seals wire แล้วรอบนี้ (ตราที่ยังไม่มี DB backing แสดง 0 ตามความจริงของระบบ) |
| 15-16 UI/UX | ✅/บางส่วน | token + long-form suite ครบ; "ลด decision fatigue" ตรวจจากโค้ดไม่ได้ |
| 17 Animation | ✅ | reduced-motion + Mobile Snappy Mode (เพิ่มรอบนี้ §D) |
| 18 Performance | บางส่วน | ISR/SSG ครบ; Lighthouse/CWV ไม่มีรายงานใน repo |
| 19 Accessibility | บางส่วน | skip-link/focus ring/ARIA/contrast validator มี; ไม่มี audit ผลลัพธ์ WCAG แนบ |
| 20 SEO | ✅ | metadataBase (เติมรอบนี้), OG/Twitter, JSON-LD, sitemap/robots, OG image route |
| 21 Security | บางส่วน | RLS+Clerk+roles มี; ไม่มี audit-log table |
| 22 AI Assistant | ❌ ขาด | ไม่มี provider/API key ใน repo - **ต้องตัดสินใจเลือกผู้ให้บริการก่อนเริ่มงาน** (ห้ามแต่งฟีเจอร์หลอก) |
| 23 Analytics | บางส่วน | page_views RPC ครบ; analytics การค้นหา/สำรวจโหนดไม่มี |
| 24 Architecture | ✅ | stack ตรง PRD (Redis เป็น env-gated) |
| 25 Deployment | บางส่วน | CI lint→types→unit→build มี; ไม่มี `vercel.json` ใน repo |
| 26 Testing | ✅ | vitest 148+ เคส + playwright (e2e ยังบาง) |
| 27 Documentation | บางส่วน | handoff เก่าคลาดกับโค้ดจริง (อ้าง route ที่ไม่มี) |
| 28 Design System | ✅ | tokens/themes/contrast + addendum นี้ |
| 29 Roadmap | บางส่วน | Phase 3 ค้าง: Mentions UI, AI Assistant |
| 30 Acceptance | ตรวจซ้ำได้ | build/lint/test เขียวรอบล่าสุด; "เร็วบนมือถือ" วัดจากภาพ+overflow จริงแทนตัวเลข CWV |

**ลำดับถัดไปที่แนะนำ:** (1) ตัดสินผู้ให้บริการ AI + คีย์สำหรับ §22 (2) สร้าง Studio UI ต่อยอด backend เดิม §10/§13 (3) Schools route + Collections UI จากตารางเซิร์ฟเวอร์ที่มีอยู่ (4) แก้เอกสาร PRD/handoff ให้ตรงโค้ดจริง (§09 ไฟล์ schema, route list)

## G. ลูกเล่นที่เพิ่ม UX (Delight Features - Bible §1.3 สงบ ไม่เร่งเร้า จึงเลือกเฉพาะที่ช่วยงานจริง)

| ลูกเล่น | ที่อยู่ | หลักฐาน/เงื่อนไข |
|---|---|---|
| แถบความคืบหน้าการอ่านแถบเดียว 3px bronze `scaleX` (GPU) บนสุดทุกขนาดจอ (รวมเป็นหนึ่งเดียวตาม Bible §9.3 - ลบ ScrollProgressBar แบบกว้าง % ที่ซ้ำและชนแถบล่างมือถือทิ้ง) | `reading-progress.tsx` | วัดจริง: เลื่อน 35% → `aria-valuenow=56`, `scaleX(0.558)` |
| Micro-haptics 8-12ms (แตะแท็บ / บุ๊กมาร์ก / คัดลอกลิงก์สำเร็จ) | `src/lib/mobile/feedback.ts` + จุดเรียกใน tabbar/suite/dock/mobile-bar | `navigator.vibrate` guarded try/catch - เครื่องไม่มี API = เงียบหาย ไม่พังงาน |
| PWA install prompt (เฉพาะมือถือ, ไม่แสดงซ้ำหลังปิด, ไม่แสดงใน standalone) | `pwa-install-prompt.tsx` mount ใน layout | ฟัง `beforeinstallprompt` จริง ปุ่ม ≥44px อยู่เหนือ tab bar |
| Offline banner (เฉพาะตอนออฟไลน์, `pointer-events-none` ไม่บังการแตะ) | `offline-banner.tsx` | ฟัง `online/offline` จริง |
| คีย์ `/` เปิดค้นหาเร็ว (นอกช่องพิมพ์) คู่กับ ⌘K เดิม | `quick-open.tsx` | guard input/textarea/contentEditable |
| `-webkit-tap-highlight-color: transparent` | `globals.css` base | เอาแฟลชเทาดิบของเบราว์เซอร์ออก ใช้ pressed state ของเราแทน |

**ไม่ทำโดยเจตนา:** confetti/เสียงเอฟเฟกต์/แอนิเมชันเด้งเกินจำเป็น (ขัดบุคลิกสงบของแบรนด์ §1.3), pull-to-refresh แบบเขียนเอง (ทับพฤติกรรม-native ของเบราว์เซอร์ เสี่ยงแย่กว่าเดิม), hide-on-scroll ของ tab bar (ต้องประสาน offset หลายแถบ)

## H. Performance & Data Speed (วัดจริง + R2)

**เข้าถึง R2 API ได้จริง** - ทดสอบด้วยคีย์ใน `.env.local` (ไม่พิมพ์ค่าลับ): `HeadBucket` ผ่าน (bucket `archron`, cold 1.3s), `ListObjectsV2` ผ่านใน 310ms เห็น object จริงใน `uploads/` และ `entries/slips/` - client อยู่ที่ `src/lib/storage/r2-client.ts` (S3-compatible, `forcePathStyle`) ใช้โดย upload route อยู่แล้ว; หมายเหตุ `NEXT_PUBLIC_R2_PUBLIC_URL` ยังไม่ได้ตั้ง จึงเสิร์ฟไฟล์อัปโหลดผ่าน URL สาธารณะตรง ๆ ไม่ได้ในตอนนี้

**กฎ payload หน้า list:** หน้าแสดงรายการ/ดัชนีต้องใช้ `getPublicEntrySummaries()` (ตัด `bodyMarkdown/visualExplanation/technicalMeaning/realWorldExamples` ออกก่อนเข้า RSC payload เก็บ `bodyLength` ไว้คำนวณเวลาอ่าน) - หน้ารายละเอียดและหน้าค้นหายังใช้ฉบับเต็ม หน้าไหนที่ค้นข้อความใน body (thinkers list/detail) ห้ามสลับเป็น summary

**ที่แก้รอบนี้:** โลโก้ `ArchronMark` PNG 922KB → SVG 6.2KB (−99.3%, cache 30 วัน); `preload:false` ให้ฟอนต์ละตินสำรอง + mono; `getPublishedEntryBySlug` ใช้ ENTRY_COLUMNS แทน `select("*")`; footer โหลดยอดวิวเมื่อเลื่อนใกล้ footer (เลิกยิง RPC ทุกหน้าแรก); cache headers สำหรับ brand assets/manifest ใน `next.config.mjs`

**ตัวเลขวัด (เครื่องเดียวกับเดิม, warm):** `/articles` 99,510 → 93,852 bytes (−5.7% กับ seed ปัจจุบันที่เนื้อสั้น ผลจริงจะใหญ่ขึ้นตามความยาว body ใน DB), โลโก้ 922,405 → 6,230 bytes, TTFB หน้า static ~35-100ms หลัง cache - ตัวเลข CWV/Lighthouse ต้องวัดในสภาพแวดล้อมจริงอีกครั้ง

## I. Bible Suite (bible/ 9 เล่ม) - สถานะการพัฒนาตาม Roadmap Vol.09

| Phase | สถานะ | หลักฐาน |
|---|---|---|
| 1 Color/Gestalt/Thai | ✅ ทำแล้ว | 4 ธีมแปลง OKLCH ตามตาราง Vol.06 §2.2 (tokens/themes/globals + ค่า inline ของ suite), 9 Domain Accents OKLCH, contrast engine แปลง oklch ได้, gate 36 คู่ใน `bible-suite.test.ts`, Thai zero-tracking guard (มีอยู่เดิม); แก้บั๊ก selector ธีมให้ใช้ได้ทุก element (`[data-reading-theme]` ไม่ใช่แค่ `html[...]`) - ภาพ Dark อ่านง่ายขึ้นจริง |
| 2 Compiler & Lexicon | ✅ โครง + artifacts | `scripts/build-knowledge.ts` (`npm run build:knowledge`) → `public/data/{graph,search-index,lexicon,learning-cards}.json` (11 เนื้อหา, wikilink ไม่เสีย 0 จุด), Thai segmenter + BM25 ใน `src/lib/search/thai-tokenize.ts`; **ค้าง:** เนื้อหา lexicon ชั้น 3/4/6 + epistemicStatus 0/11 ต้องให้บรรณาธิกรเติม ไม่แต่งค่าแทน, ยังไม่ได้ต่อ worker เข้า QuickOpen |
| 3 Pedagogy & Labs | ✅ engine + Labs เล่นได้จริง | FSRS core ผูก scheduler flashcards แล้ว; หน้า `/labs` มีแล็บเล่นได้จริง 9 ชุด: Prediction Lock (+ JOL slider บันทึกสถิติ), Calibration Mirror (พล็อต 45° จากสถิติจริงในเครื่อง), Live Bias Trap (3 โจทย์), Gestalt & Albers Sandbox (สไลเดอร์พื้น/ระยะ), Perspective Lens (4 เลนส์), Fallacy X-Ray, Paradigm Collision, Fog of Memory (ปัดหมอกศัพท์ → เข้าคิว FSRS ใน IndexedDB จริง), Forced-Choice Compass (12 รอบ θ±SE แบบทดลอง ไม่วินิจฉัย) + Bridge-Finder บน `/constellation` (BFS บน graph.json) - **ค้าง:** Socratic Gate ในเนื้อหาบทความจริง, ต่อ search worker เข้า QuickOpen |
| 4 IRT/TIRT | ✅ engine | `src/lib/psychometrics/irt-eap.ts` (EAP grid 41 จุด, SE(θ) บังคับแสดง, CAT เลือกข้อด้วย Fisher Info) + gate test - **ค้าง:** item bank ที่ calibrate จริง + Report UI (ห้ามแต่งพารามิเตอร์เอง) |
| 5 Retire Supabase | 🔶 บางส่วน | เพิ่ม `public/sw.js` + register แบบ production-only แล้ว; **ยังไม่ถอด** Supabase/Clerk/S3/Resend และยังไม่เปิด Static Export/CSP - ต้องย้าย comments/views/profile/studio ไป Local-First (IndexedDB vault) ก่อนถอด ไม่งั้นฟีเจอร์ที่ใช้งานอยู่จะพังทันที เป็นงานเฟสถัดไปที่ต้องวางแผนย้ายข้อมูลผู้ใช้เดิม

## J. ระบบจัดหมวดหมู่เนื้อหา + Lexicon + กฎคัดเลือก (Taxonomy System)

**แหล่งกลางเดียว:** `src/lib/content/taxonomy/registry.ts` - เพิ่มหมวดใหม่แก้ที่นี่เท่านั้น
- **ประเภทเนื้อหา 17 ชนิด** (`CONTENT_TYPE_REGISTRY`) จัด 4 กลุ่ม: knowledge / learning / reference / media พร้อมป้ายไทย+ไอคอนประจำชนิด
- **10 Strata** (Vol.02) พร้อมคำถามแกนกลาง และแม็ปสาขา 12 สาขาเดิม → Stratum หลัก/รอง (`DISCIPLINE_STRATUM`) - หน้า `/lexicon` แสดงครบ 10 ชั้น
- **สถานะความรู้ 4 ระดับ** (Vol.01 §3) ใน registry + ฟิลด์ `epistemicStatus` บน ContentEntry (optional - curator เป็นผู้ตัดสิน ไม่ default แทน)

**Lexicon Store:** `src/lib/content/lexicon/store.ts` แปลง concept/term เป็น 6 ชั้น (ศัพท์บัญญัติ/รากศัพท์/Polysemy/Collocations/สถานะ+แหล่งอ้างอิง/ลิงก์) - ชั้นที่ข้อมูลยังไม่มี = `null` อย่างซื่อตรงทั้งใน JSON และหน้าเว็บ (`/lexicon` แสดง "รอการเรียบเรียง…") ห้ามแต่งเนื้อหาเติม

**กฎคัดเลือกเนื้อหา (Curation):** `src/lib/content/taxonomy/curation.ts` - รหัส GOV-EP01 (สถานะ), GOV-SRC02 (แหล่งอ้างอิง), GOV-DOM03 (บริบทศาสตร์), GOV-LINK04 (ลิงก์เสีย = error), GOV-DIFF05 (ระดับ), GOV-TAG06 (ป้ายกำกับ), GOV-DARK07 (ภาษา dark pattern = error) - `scripts/build-knowledge.ts` รันทุกครั้งที่คอมไพล์และล้มเมื่อมี error; ผล seed ปัจจุบัน: **0 errors, 14 warnings** (epistemic 11 รอ curator + อย่างละ 1 ใน SRC/DOM/DIFF)

**ลำดับเติมเนื้อหาถัดไป:** curator ตัดสิน `epistemicStatus` 11 รายการแรก → เติม Polysemy/Collocations ของศัพท์หลัก → ขยาย seed เนื้อหาเมื่อพร้อม (ระบบรองรับประเภทใหม่ผ่าน registry โดยไม่ต้องแก้โครง)
