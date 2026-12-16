# VOLUME 05 - Psychometrics & Sovereign Self-Inquiry Engine
## จิตมิติศาสตร์และการสร้างมาตรวัดสำรวจตนเองมาตรฐาน AERA/APA/NCME แบบ Zero-API

> **บทนำ:** แบบทดสอบบุคลิกภาพบนอินเทอร์เน็ต 99% ล้มเหลวทางวิทยาศาสตร์เพราะใช้คำถามแบบ Likert ง่าย ๆ ที่บิดเบือนได้ (Faking/Acquiescence) แล้วจ่ายคำทำนายกำกวมแบบ Barnum Effect เล่มนี้วางมาตรฐาน **จิตมิติศาสตร์ระดับวิจัย** ที่รันในเบราว์เซอร์ได้ภายใน `< 5ms` โดยไม่ส่งข้อมูลออกนอกเครื่อง

---

## 1. มาตรฐานทางวิชาการและจริยธรรมที่บังคับใช้

อ้างอิงจากคลัง `UADP_Corpus`:
- **AERA, APA, NCME** - *Standards for Educational and Psychological Testing* (Validity, Reliability, Fairness)
- **APA** - *Guidelines for Psychological Assessment and Evaluation*
- **Junichi Sato (2005)** - *Construction of Jung Psychological Types Scale*
- **The Francis Psychological Type Scales**
- **Thurstonian Item Response Theory (TIRT)** สำหรับ Forced-Choice Inventories
- **ARCHRON_GOVERNANCE.md §3:** ขอบเขต **Non-Diagnostic / Non-Stigmatizing**

---

## 2. 4 กฎเหล็กของการวัดผลใน Archron Protokalia

1. **Continuous Latent Traits ($\theta$), Not Rigid Boxes:**
   - มนุษย์ไม่ได้ตกอยู่ในกล่อง Typology แบบ 100%/0% ระบบต้องคำนวณและแสดงผลเป็น **ตำแหน่งบนมิติต่อเนื่อง ($\theta$)** พร้อมความหนาแน่นของแนวโน้ม
2. **Mandatory Epistemic Uncertainty Band ($\theta \pm 1.96 \cdot SE(\theta)$):**
   - ทุกผลลัพธ์ต้องแสดง **Standard Error of Measurement ($SE(\theta)$)** เพื่อให้ผู้ใช้เห็นว่าข้อมูลที่ได้มีความแม่นยำหรือความไม่แน่นอนเพียงใด (สอดคล้องกับ *Intellectual Humility*)
3. **Forced-Choice Anti-Bias (Thurstonian IRT):**
   - สำหรับข้อคำถามแนวโน้มพฤติกรรมที่คนมักตอบให้ดูดี (Social Desirability Bias) ใช้รูปแบบ **Forced-Choice Pairs/Triplets** เพื่อบังคับให้เปรียบเทียบลำดับความสำคัญภายในตนเอง (Ipsative-to-Normative recovery via TIRT)
4. **Measurement Invariance & Cultural Framing:**
   - ข้อคำถามภาษาไทยต้องผ่านการตรวจความหมายข้ามวัฒนธรรม ไม่แปลตรงตัวแบบ Calqued Thai และระบุกลุ่มอ้างอิงของพารามิเตอร์อย่างโปร่งใส

---

## 3. สถาปัตยกรรมคำนวณ IRT 2PL / EAP ใน WebWorker (Zero-API)

ข้อคำถามและพารามิเตอร์ที่ Calibrate แล้ว ($a$ = Discrimination, $b$ = Difficulty/Threshold) ถูกเก็บเป็น Static JSON ใน `public/data/psychometrics/*.json` และคำนวณด้วย **Expected A Posteriori (EAP)** ใน `learning-psycho.worker.ts`:

- **Grid Quadrature:** $Q = 41$ จุดบนช่วง $[-4.0, +4.0]$ กับ Prior $N(0, 1)$
- **Likelihood Function (2PL):** $P(X_i = 1 \mid \theta) = \frac{1}{1 + e^{-a_i(\theta - b_i)}}$
- **Output:** $\hat{\theta} = E[\theta \mid \mathbf{X}]$ และ $SE(\hat{\theta}) = \sqrt{\text{Var}(\theta \mid \mathbf{X})}$
- **Computerized Adaptive Testing (CAT) Option:** เลือกข้อถัดไปที่ให้ **Fisher Information** สูงสุด ณ ค่าประมาณปัจจุบัน:
  $$I_i(\hat{\theta}) = a_i^2 \cdot P_i(\hat{\theta}) \cdot (1 - P_i(\hat{\theta}))$$
  ช่วยลดจำนวนข้อคำถามลงได้ 30-50% โดยยังคงความแม่นยำเท่าเดิม

---

## 4. ทำไมถึงเลือก IRT/TIRT + $SE(\theta)$ แทนการบวกคะแนนหรือ AI วิเคราะห์? (Rationale)

1. **ทำไมไม่ใช้ LLM/AI API วิเคราะห์คำตอบผู้ทำแบบทดสอบ?**
   เพราะ LLM เป็น Black-box ที่ไม่มี Reliability คงที่ (ถามซ้ำอาจตอบไม่เหมือนเดิม), ไม่สามารถคำนวณ $SE(\theta)$ ตามหลักสถิติได้, และเสี่ยงละเมิดความเป็นส่วนตัว (PDPA) โดยการส่งข้อมูลจิตใจของผู้ใช้ไปยัง Server ต่างประเทศ
2. **ทำไมไม่ใช้การบวกคะแนนดิบ (CTT Sum Score) แบบเว็บทั่วไป?**
   การบวกคะแนนดิบถือว่าทุกข้อคำถามมีน้ำหนักความคมชัดเท่ากันหมด (ซึ่งไม่จริง) และไม่สามารถทำ Adaptive Testing หรือคำนวณความคลาดเคลื่อนเฉพาะบุคคลได้
3. **ทำไมต้องเปิดเผยสูตรและพารามิเตอร์ต่อทั้งคนทำเว็บและผู้ใช้?**
   ตามหลัก *Auditable Integrity* ผู้ใช้สามารถตรวจสอบได้ว่าผลสำรวจตนเองเกิดจากคณิตศาสตร์ที่โปร่งใส ไม่ใช่กลลวงทางจิตวิทยา
