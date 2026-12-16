# VOLUME 07 — Systems Theory, Second-Order Cybernetics & Adaptive UX
## ทฤษฎีระบบ ไซเบอร์เนติกส์อันดับสอง และ UX ที่ปรับตัวตามภาระปัญญาแบบไร้การสอดแนม

> **บทนำ:** อ้างอิง **General Systems Theory (Bertalanffy)**, **Cybernetics (Wiener)**, **Second-Order Cybernetics (von Foerster)**, **Complex Adaptive Systems**, และ **Nonlinear Dynamics** — เว็บไซต์ที่เป็นสื่อการสอนชั้นสูงต้องไม่ใช่หน้ากระดาษตายตัว แต่เป็น "ระบบปรับตัวที่มีวงจรป้อนกลับเพื่อรักษาสมดุลทางปัญญาของผู้เรียน"

---

## 1. สี่กลไกไซเบอร์เนติกส์ใน Archron Protokalia (Local-Only Feedback)

1. **Negative Feedback Loop — Cognitive-Load Damping (วงจรป้อนกลับลบเพื่อลดความล้า):**
   - ตัวตรวจวัดฝั่ง Client สังเกตจังหวะการอ่านแบบ Local-Only (ความเร็ว Scroll, ระยะเวลาหยุดอ่านต่อย่อหน้า, การเปิด Sidenotes ถี่เกินไป)
   - ปรับความหนาแน่นของหน้าเว็บ (**Editorial Density 3 ระดับตาม `EDS.md` §12: `Calm` / `Balanced` / `Deep-Study`**) หรือเสนอปุ่ม **Outline Mode** อย่างนุ่มนวลเมื่อพบสัญญาณ Skimming Fatigue
2. **Positive Feedback Loop — Epistemic Discovery (วงจรป้อนกลับบวกเพื่อขยายขอบฟ้า):**
   - เมื่อผู้เรียนอ่านลึก (`dwell >= 90s`) หรือผ่าน Retrieval Card ในมโนทัศน์หนึ่ง ระบบคำนวณ **Adjacent Possible Concepts** จาก `graph.json` เพื่อแนะนำก้าวถัดไปที่เชื่อมโยงข้ามศาสตร์
3. **Second-Order Cybernetics — Observer-Inclusive Lenses (รวมผู้สังเกตเข้าไว้ในระบบ):**
   - ตามหลัก von Foerster ผู้สังเกตไม่ใช่ผู้ดูที่เป็นกลาง แต่พกกรอบคิดติดตัวมาเสมอ
   - หน้าบทความและ `/compare` จึงมี **Perspective Lens Switcher** (เช่น ดูผ่านเลนส์ *Psychodynamic*, *Philosophical*, *Empirical*, หรือ *Systems*) เพื่อให้ผู้เรียนตระหนักว่าตนเองกำลังมองปรากฏการณ์ผ่านเลนส์ใด
4. **Bounded Sessions — Anti-Addiction Stopping Cues (จุดจบที่สง่างาม):**
   - ทุกชุดการเรียน (`/reading-sets`) มี **Completion Ritual** สรุปสาระที่ได้และแนะนำให้หยุดพัก/ตกผลึก แทนการป้อน Next-Item ไม่รู้จบ

---

## 2. ทำไมถึงเลือก Deterministic Local Feedback แทน Surveillance Recommendation? (Rationale)

1. **ทำไมไม่ใช้ Collaborative Filtering / Cloud Behavioral Tracking?**
   ระบบแนะนำแบบ YouTube/TikTok ถูกออกแบบด้วย **Attention Extraction Objective** เพื่อเพิ่มเวลาค้างหน้าจอ (Time-on-Site) แม้ผู้ใช้จะล้าหรือไม่ได้ความเข้าใจเพิ่ม — ส่วน Archron ออกแบบด้วย **Comprehension & Autonomy Objective** คือเมื่อเข้าใจแล้วต้องรู้จักหยุดเพื่อคิด
2. **ทำไมต้องคำนวณในเครื่องผู้ใช้เท่านั้น?**
   พฤติกรรมการอ่าน (เช่น หยุดอ่านเรื่องบาดแผลทางใจนานเป็นพิเศษ) เป็นข้อมูลจิตวิทยาที่ละเอียดอ่อน การเก็บและประมวลผลในเบราว์เซอร์เท่านั้นคือการปกป้อง **Mental Privacy** อย่างแท้จริง
