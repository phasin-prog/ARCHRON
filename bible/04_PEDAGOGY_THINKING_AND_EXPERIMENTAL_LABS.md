# VOLUME 04 — Pedagogy, Critical Thinking & Zero-API Experimental Labs
## สถาปัตยกรรมการสอนแบบ *เข้าใจ → คิด → ทดลอง → สะท้อนผล* (Understand → Think → Experiment → Reflect)

> **บทนำ:** *"ไม่ใช่อ่านเพื่อจำ แต่เรียนรู้เพื่อเข้าใจ คิดเป็น ทดลองได้ และรู้จักจุดบอดของตัวเอง"* — เล่มนี้วางรากฐานจาก **Learning Sciences**, **Constructivism**, **Transformative Learning**, **Deliberate Practice**, และ **Predictive Processing** เพื่อเปลี่ยนหน้าเว็บทุกหน้าให้เป็นห้องปฏิบัติการทางความคิด (โดยไม่ใช้ AI API)

---

## 1. บันได 4 ขั้นแห่งความเข้าใจที่แท้จริง (The 4-Stage Mastery Ladder)

ทุกบทเรียนและชุดความรู้ (`/learning`, `/reading-sets`, `/articles/[slug]`) ต้องออกแบบให้ผู้เรียนผ่านวงจร 4 ขั้นนี้:

| ขั้นที่ | ชื่อขั้น | ทฤษฎีการเรียนรู้ที่รองรับ | กลไกใน Archron Protokalia (Zero-API) |
| :-: | :--- | :--- | :--- |
| **1** | **Understand (เข้าใจโครงสร้าง)** | **Constructivism & Concept Mapping** | อ่านบทความ 6 ชั้น (`EDS.md`), ดูโครงข่ายความเชื่อมโยงใน `/constellation`, และเทียบนิยามใน `/lexicon` |
| **2** | **Think (คิดและโต้แย้ง)** | **Socratic Questioning & Elaboration** | เจอ **Socratic Gate** ท้ายบทหรือระหว่างบท: คำถามปลายเปิดให้ผู้เรียนเรียบเรียงคำอธิบายด้วยภาษาตัวเอง ก่อนเทียบกับ Semantic Anchor |
| **3** | **Experiment (ทดลองกับจิตใจตัวเอง)** | **Experiential Learning & Deliberate Practice** | เล่น **Interactive Micro-Labs** (การทดลองทางจิตวิทยาจำลองในเบราว์เซอร์) เพื่อเห็นอคติหรือกลไกการรับรู้ของตัวเองทำงานจริง |
| **4** | **Reflect & Retain (สะท้อนผลและคงจำ)** | **Metacognition & Spaced Retrieval (FSRS-4.5)** | วัด **Metacognitive Calibration** (เทียบความมั่นใจ JOL กับผลจริง) และทบทวนตามรอบ FSRS-4.5 ใน IndexedDB |

---

## 2. แค็ตตาล็อกห้องทดลองจำลองแบบ Zero-API (Interactive Micro-Labs)

ห้องทดลองเหล่านี้รันด้วย Pure TypeScript/Canvas/SVG ในเบราว์เซอร์ 100% เพื่อให้ผู้เรียน **"เห็นกับตา"** ว่าทฤษฎีทำงานอย่างไรในสมองตัวเอง:

1. **Cognitive Bias & Base-Rate Lab (ห้องทดลองอคติและความโง่เชิงสถิติ):**
   - จำลองโจทย์ *Base-Rate Neglect*, *Conjunction Fallacy*, และ *Framing Effect* ให้ผู้ใช้ลองตัดสินใจจริง แล้วคำนวณความคลาดเคลื่อนเทียบกับ Bayes' Theorem ทันที
2. **Gestalt & Color Relativity Sandbox (ห้องทดลองการรับรู้ภาพและสี):**
   - จำลองภาพลวงตา *Albers Interaction of Color* (สีเดียวกันบนพื้นต่างกัน) และ *Proximity vs. Similarity Competition* ให้ผู้ใช้ลากปรับระยะห่าง/สีเอง — **สอนทั้งผู้เรียนจิตวิทยาและคนทำ UI**
3. **Socratic Fallacy & Rhetoric Debugger (ห้องทดลองจับผิดเหตุผลวิบัติ):**
   - แสดงย่อหน้าตัวอย่างที่มี *Ad Hominem*, *Strawman*, *Slippery Slope*, หรือ *Post Hoc* ให้ผู้เรียนคลิกไฮไลต์จุดที่ตรรกะพัง แล้วเทียบกับเฉลยเชิงโครงสร้าง
4. **Predictive-Error Reflection Lab (ห้องทดลองการคาดการณ์ของสมอง):**
   - ให้ผู้เรียนทายผลลัพธ์ของสถานการณ์ทางจิตวิทยาก่อนอ่านคำตอบ (Force Prediction) แล้วบันทึก **Surprise / Prediction Error** เพื่อกระตุ้น Transformative Learning
5. **Expected Value & Loss Aversion Simulator (ห้องทดลองการตัดสินใจภายใต้ความเสี่ยง):**
   - จำลองทฤษฎี Prospect Theory (Kahneman & Tversky) ให้ผู้ใช้เลือกทางเลือกเสี่ยง-ปลอดภัย 5 รอบ แล้วพล็อตกราฟ Value Function ของตัวเองเทียบกับเส้นอ้างอิง

---

## 3. เครื่องยนต์ FSRS-4.5 & Metacognitive Calibration (Deterministic Math)

1. **FSRS-4.5 (Free Spaced Repetition Scheduler):**
   - คำนวณความน่าจะเป็นในการจำได้ $R(t, S) = \left(1 + \frac{t}{9S}\right)^{-1}$ และช่วงเวลาทบทวน $\text{Interval}(S, R_{\text{target}}) = 9S \left(\frac{1}{R_{\text{target}}} - 1\right)$ ใน `IndexedDB`
2. **Metacognitive Calibration Score (JOL vs. Recall):**
   - ก่อนกดดูเฉลย ผู้ใช้เลื่อนแถบ **Judgment of Learning (JOL: 0–100%)** จากนั้นประเมินว่าตนตอบถูกหรือพลาด เพื่อสร้าง **Calibration Curve** แสดงว่าผู้ใช้มัก "มั่นใจเกินจริง (Overconfident)" หรือ "ประเมินตนเองต่ำเกินไป (Underconfident)" ในศาสตร์ใด

---

## 4. ทำไมถึงเลือกแนวทางนี้แทน Gamification ทั่วไป? (Rationale)

1. **ทำไมไม่ใส่ Streak ไฟลุก, XP, Leaderboard, หรือป้ายรางวัลแบบเกม?**
   ตามหลัก **Motivation Science (Self-Determination Theory)** และ **Goodhart's Law** การให้รางวัลภายนอก (Extrinsic Rewards) ทำลายแรงจูงใจใฝ่รู้ภายใน (Intrinsic Curiosity) และทำให้ผู้ใช้รีบกดผ่านเพื่อให้ได้แต้มแทนที่จะคิดจริง ๆ
2. **ทำไมต้องสอนคนทำเว็บผ่าน Micro-Labs ด้วย?**
   เมื่อนักพัฒนาสร้าง Lab อย่าง *Albers Color Relativity* หรือ *Base-Rate Lab* นักพัฒนาจะได้ฝึกสร้าง Interactive State Machine, Canvas/SVG Accessibility และ Pure Math Validation ไปพร้อมกัน
