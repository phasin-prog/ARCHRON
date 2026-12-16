# ARCHRON - Leading / Typography / Icon / UI-UX ตาม Design Bible + Gestalt

**อ้างอิง:** `docs/design-system/archron-design-bible-v1-architecture-plan.md` §04-§06, §08, เอกสาร `PRD.md`, หลักการจาก ui-ux-pro-max (ไม่มี emoji เป็นไอคอน, contrast/focus/reduced-motion, text ต้อง reflow ไม่ clip), impeccable (Read/Operate mode: ความแม่นยำและ restraint คือ ambition)

## ช่องว่างที่พบก่อนแก้ (audit 256 จุด arbitrary text, ds-* classes ใช้ 0 ครั้งใน .tsx)

| ปัญหา | หลักฐาน | Bible |
|---|---|---|
| Tailwind `leading-snug/relaxed` บนข้อความไทย | 96 จุด / 56 ไฟล์ | §05.1 body=1.8, body-sm=1.7 |
| Negative tracking บนหัวข้อไทย | 55 จุด (เช่น `page.tsx`, `reading-page.tsx` H1) | §04.4 ต้องเป็น 0 |
| `uppercase` บน label ไทย | `site-footer` H6 ไทย | §04.4 ไทยไม่มีตัวพิมพ์ใหญ่ |
| Base headings ไม่มี leading ของตัวเอง | `globals.css` เดิมสืบทอด body 1.8 ทุกหัวข้อ | §05.1 |
| ขนาดไอคอนไม่มี token, default แตก h-5/h-6 | `icons.tsx` เดิม | §06 Similarity |
| Emoji เป็นไอคอน | reading-dock (`🔗🖨✦`), reading-mobile-bar, quick-open | §09.4 + ui-ux-pro-max |
| ระบบไอคอนซ้ำแบบตาย (phosphor duotone) | `phosphor-map.tsx` ไม่มี importer ใน src/ | §02 thin-line |

## สิ่งที่ทำในรอบนี้

### 1. Leading (§05)
- เพิ่ม `--leading-ds-*` ใน `tailwind-bridge.css` (`@theme`) → ใช้ `leading-ds-body / -body-sm / -h3 / -heading / -caption` แทน Tailwind defaults และ `leading-[…]` arbitrary
- `globals.css`: base `h1-h6` ได้ line-height ตาม role (`--leading-h1 … --leading-caption`)
- Migrate จุดใช้งานจริง: `reading-page.tsx` (meta snug→body-sm, H1 `leading-[1.3]`→`leading-ds-h1`, CTA relaxed→body), `page.tsx` (card summary, H3), `content-card.tsx`, `site-footer.tsx`

### 2. Typography (§04)
- **Thai guard ระดับเว็บ** ใน `typography.css`: `:is(h1,h2,h3,h4):lang(th){letter-spacing:0}` - ชนะ Tailwind tracking utilities เพราะ unlayered + specificity สูงกว่า utility class เดี่ยว กันสระ/วรรณยุกต์ชนกัน
- `.ds-display:lang(th)` ใช้ leading 1.3 (พาดหัวไทยหลายบรรทัด), `.ds-latin-display`/`[data-ds-tracking="latin"]` เป็นทางออกเดียวสำหรับ negative tracking ละติน
- `.ds-label:lang(th)`: `text-transform:none; letter-spacing:0`
- `.ds-balance` / `.ds-pretty` (`text-wrap`) สำหรับหัวข้อ/บทความ - progressive enhancement, ข้อความยัง reflow ได้เมื่อ wrap ไม่ได้
- ลบ negative/positive tracking ออกจากหัวข้อและ label ไทยใน `page.tsx`, `reading-page.tsx`, `site-footer.tsx` โดยตรง

### 3. Icon (§02/§06)
- Token ใหม่ `--icon-xs/sm/md/lg` = 14/16/20/24px ใน `tokens.css` + `ICON_SIZES` ใน `tokens.ts` (contract 1:1, มี test ล็อก)
- `icons.css`: `.ds-icon` (`display:block; flex:none` - ไม่จม baseline, ไม่ถูกบีบใน flex row), `.ds-icon-label` (ไอคอน+ป้าย gap `--space-2` จัดกึ่งกลางร่วมกัน)
- `icons.tsx`: default ของทุก glyph เปลี่ยน `h-5 w-5`→`ds-icon ds-icon-md`, กลุ่ม manifesto `h-6 w-6`→`ds-icon ds-icon-lg` (82+10 จุด), เพิ่ม `PrinterIcon` เส้นบางสไตล์เดียวกับชุดเดิม
- แทน emoji ใน `reading-dock.tsx` / `reading-mobile-bar.tsx` ด้วย `LinkIcon/CheckIcon/ConceptIcon/PrinterIcon/ShareIcon`; ถอดเงาหนัก+`backdrop-blur`+scale hover ออกจาก dock ตามแผน Bible §09.4
- ลบ `src/components/phosphor-map.tsx` (dead code, 0 importers - กระทบแค่เอกสารประวัติใน `docs/superpowers/`)

### 4. Gestalt (§06) - `gestalt.css` (opt-in utilities)
- **Proximity:** `.ds-stack-tight` (space-2), `.ds-stack` (space-3), `.ds-group` (space-6), `.ds-section-gap` (space-12), `.ds-cluster`
- **Continuity:** `.ds-axis` (ชิดซ้ายแนวเดียว + `min-width:0` กัน overflow)
- **Closure:** `.ds-rule` เส้นเดียวแทนการตีกรอบทุกกล่อง
- **Common Region:** `.ds-region` พื้นผิว+ขอบ 1 ชั้น (radius ลดชั้นใน)
- **Figure-Ground:** `.ds-ground` (Paper/Ink), **Prägnanz:** `.ds-focal`/`.ds-secondary`, **Connectedness:** `.ds-connector` เส้นนำสายตา (ห้ามใช้สีอย่างเดียวแบ่งกลุ่ม)

## Verification
- `tests/unit/design-system/gestalt-icon-leading.test.ts` - ล็อก token/parity, การมีอยู่ของ gestalt/icon classes, default ของ icons.tsx, การไม่มี emoji ใน dock/mobile-bar, การลบ phosphor-map
- รัน `npm run test:unit`, `npm run lint`, `npm run build` (ดูผลใน session)

## แหล่งสกิลที่ใช้ (โหลดและประยุกต์ในโค้ด ไม่ติดตั้ง kit ขนาน)
- **universal-design-principles** (Deibler) - Gestalt/Hierarchy/Fitts: proximity, 44px targets, single focal point
- **agent-skills** (Emmraan) - loop gates: ทำทีละ batch แล้ว verify ด้วย test/lint/build ทุก batch
- **ux-ui-agent-skills** (plugin87/XIAS) - no-emoji gate, token-by-intent, target-size, reduced-motion
- **design-skills** (valewnrt) - ≥44pt targets, icons are symbols not decoration, destructive=red
- **ui-ux-pro-max** - no emoji icons, contrast ≥4.5:1, text reflow ไม่ clip (ดูรอบแรก)

## Backlog ที่เหลือ (ต้องไล่ทีละ route อย่างระวัง visual regression)
1. ✅ เสร็จ: emoji/glyph ใน UI ทั้งหมด - quick-open, view-badge/counter, knowledge-card, reading-set-card, comment-section (รวม spinner `⟳`), modal/seal/floating-toc (`✕/≡`), empty-state (เคยวาดตัวอักษร "I"), editor-validation prefixes - มี unit test สแกนห้าม emoji ใน `src/components`, `src/app`, `src/lib/content/publishing`
2. ✅ เสร็จส่วนใหญ่: แปลง call site ไอคอนเฉพาะแท็ก `*Icon` เป็น `ds-icon*` 149 จุด / 58 ไฟล์ (script จำกัดเฉพาะ JSX icon tags ไม่แตะ div ทั่วไป); ปุ่มปิด modal/seal/suite ขยับเป็น hit area ≥44px
3. ✅ เสร็จ: glyph ซ้ำออกแบบใหม่ทั้ง 6 คู่ใน `icons.tsx` สไตล์เส้น 2px เดิม - Discover (ดาว 4 แฉกในวง แยกจากเข็มทิศ Explorer), Collection (ชั้นซ้อน), Synthesis (เวนน์ 2 วง), ReadingSet (หนังสือปิด+ริบบิ้น แยกจาก Book เปิด), KnowledgeHub (โหนดกลาง+4 โหนดรอบ แยกจาก Share), VisualMeaning (ตา+ประกาย แยกจาก Eye), LanternBadge (ตะเกียง+ริบบิ้นตรา) - มี unit test ล็อกว่า path ของแต่ละคู่ไม่ตรงกันอีก
4. ✅ เสร็จครบ 141 จุดสุดท้าย: แปลง `text-[..px]` → `var(--type-*)` เป็น batch ตาม template - D: Library/Discover/Constellation/Search (40), E: Learning/HomeSearch/QuickOpen/Studio/misc (55), F: site-header/footer/about/disciplines/thinkers (42) + มือ 4 จุดนอกตาราง (9px→micro 3 จุด, hero 52px→ลบออกให้ใช้ `--type-display` ล้วน + `.ds-latin-display` แทน tracking เดิม) - **เหลือ 0 จุด** (นับด้วยสคริปต์ซ้ำ) และมี unit test ห้าม regression; ตารางจับคู่: 9-11→micro, 12-13→caption, 14-15→body-sm, 16-17→body, 18-19→body-lg, 20-21→h4, 22-25→h3, 32/40→h1, 36→display (Bible §04.3 สเต็ปที่ 1024px)
   - SKILL.md ที่โหลดจริงรอบนี้: `dashboard-design` (valewnrt/design-skills) - ใช้ hard rules: ≥44px targets, no emoji icons, screenshot audit; universal-design-principles ลองโหลด gestalt SKILL.md 2 path ไม่สำเร็จ (404) จึงยึด README/principle index + Bible §06 แทน (ไม่เคลมว่าโหลดแล้ว)
   - Visual check (สำเร็จแล้ว): สาเหตุเดิม 2 ชั้น - (1) `.env.local` ไม่มี `NEXT_PUBLIC_SUPABASE_URL` ทำให้ client crash `supabaseUrl is required` ทุกหน้า (build/ถ่ายภาพต้องตั้ง placeholder ชั่วคราว; คอมโพเนนต์สถิติซ่อนตัวเองเมื่อ fetch ไม่ได้ตามดีไซน์เดิม) (2) Chrome CLI โดน `ERR_BLOCKED_BY_CLIENT` กับ loopback/LAN - ปลดด้วย Playwright ขับ Chrome ระบบจริง (`executablePath` + `--disable-features=PrivateNetworkAccessChecks,BlockInsecurePrivateNetworkRequests`) ได้ภาพจริง 320/1024/1440 (home, concept/ego) และ `scrollWidth == innerWidth` ทุกขนาด = ไม่มี horizontal overflow
   - **Regression ที่ภาพจริงจับได้และแก้แล้ว:** (a) Tailwind v4 ตีความ `text-[var(--type-*)]` เป็น *color* ไม่ใช่ font-size → ต้องใช้ `text-[length:var(--type-*)]` (235 จุด) และจุดที่ size var อยู่ร่วมกับสีต้อง hint สี `text-[color:var(--color-*)]` (175 จุด) ไม่งั้นปุ่มหลักข้อความดำบนดำ - มี guard test ทั้งสองเคส (b) ที่ 1024px เมนูหลักห่อกลางคำไทย → เพิ่ม `whitespace-nowrap` ให้ nav links/CTA + ลด nav gap ที่ lg ถ่ายยืนยันแล้วเป็นบรรทัดเดียว (c) warning เดิม: `metadataBase` ไม่ได้ตั้ง (นอกขอบเขตงานนี้)
   - SKILL.md paths ที่ถูกต้อง (จาก GitHub contents API): universal-design-principles แตกเป็นสกิลย่อยใน `plugins/perception-and-hierarchy-principles/skills/` (โหลด `proximity` เต็มฉบับ - spacing hierarchy 4/8/16/24/48 ตรงกับ gestalt.css; มี `hierarchy-typographic`, `legibility-typeface-and-size` ฯลฯ), ux-ui → `.claude/skills/design-code/SKILL.md` (โหลดแล้ว; ใช้ verification checklist ในไฟล์แทน kit gates ที่ไม่ได้ติดตั้ง - ไม่เคลมตัวเลข gate), agent-skills → `skills/frontend-ui/frontend-craft/SKILL.md` (โหลดแล้ว; ARCHRON = Mode B product/read), ui-ux-pro-max → `.claude/skills/ui-ux-pro-max/SKILL.md` (โหลดแล้ว), design-skills → `dashboard-design` + `landing-page-design` (โหลดรอบก่อน)

---

## ภาคผนวก Mobile: Bottom Tab Bar (แถบล่างนำทางมือถือ)

**คำเรียก:** Bottom Tab Bar (แถบแท็บด้านล่าง) - มาตรฐานแอปมือถือ 5 รายการสูงสุด

**สภาพเดิมที่ขาด:** `Tabbar` และ `ReadingMobileBar` มีโค้ดแต่ไม่เคยถูก mount ใน layout/template เลยมือถือจึงไม่มีแถบล่างจริง; viewport ขาด `viewport-fit=cover` (safe-area ไม่ทำงาน); ไม่มี PWA manifest; สี tabbar เป็น legacy (`bg-white`, `border-accent/8`) ไม่ตาม reading theme; active state ใช้สีอย่างเดียว

**ที่ทำแล้ว:**
- อัปเกรด `src/components/tabbar.tsx`: 5 destinations (คลัง/แผนที่/หน้าแรก(ตรา ARCHRON กลาง)/ค้นหา/นักปราชญ์), active indicator เป็นแท่ง bronze บนขอบบน + สี + `aria-current` (ไม่ใช้สีอย่างเดียว), pressed state (`active:scale-95`), touch target `min-h-[52px]`, สี token ทั้งหมด, safe-area padding, แตะแท็บ active ซ้ำ = เลื่อนขึ้นบนสุด (เคารพ reduced-motion), spacer กันเนื้อหาท้ายหน้าโดนทับ, ซ่อนใน `/studio` และหน้าอ่านรายชิ้น
- `ReadingMobileBar` (คัดลอกลิงก์/แผนที่/แชร์) mount ใน `reading-page.tsx` เป็นแถบล่างเดียวในหน้าอ่าน แทน Tabbar; suite pill (ธีม/บุ๊กมาร์ก/ตั้งค่า) ขยับขึ้นเหนือแถบนี้บนมือถือ (`bottom-[calc(64px+safe)] lg:bottom-4`, panels `116px`) ไม่ทับกัน; ScrollToTop ขยับเหนือทั้งสองชั้นบนมือถือ
- `layout.tsx`: mount `<Tabbar/>`, `viewportFit: "cover"`, `themeColor` (paper/dark), `manifest` + `appleWebApp`; เพิ่ม `public/manifest.webmanifest` (standalone, theme `#F7F6F2`)
- โหลด `mobile-app-design/SKILL.md` (design-skills) มาเป็นเกณฑ์: ≤5 links, ≥44pt, pressed state, safe-area - ตรวจครบใน `tests/unit/design-system/mobile-tabbar.test.ts`
- ถ่ายยืนยันจริง (Playwright ขับ Chrome ระบบ): 320 home เห็น Tabbar 5 รายการ, 320 concept/ego เห็น suite pill เหนือ ReadingMobileBar โดยไม่มี Tabbar, 1024 home ไม่มี Tabbar และเมนูบนบรรทัดเดียว

**ยังไม่ทำ (ตัดสินใจโดยเจตนา):** ซ่อนแถบเมื่อ scroll ลง (hide-on-scroll) - เลือกแถบคงที่แบบแอปอ่านเนื้อหา เพราะต้องประสาน offset ของ suite pill + ScrollToTop; badge ตัวเลขบนแท็บ (ไม่มีแหล่งข้อมูลแจ้งเตือนจริง ห้ามแต่งตัวเลข)
