# ทะเบียนคลังข้อมูลแบบทดสอบและฐานจิตมิติ (ARCHRON Assessment & Psychometric Test Bank Registry)

บันทึกผลการค้นหาและจัดทำทะเบียนคลังข้อมูลแบบทดสอบ จิตมิติ และข้อคำถามทบทวนในระบบ `Archron Protokalia` (อัปเดต 2026-12-16)

## 1. คลังข้อคำถามทบทวนและคำถามโสกราตีสในเว็บไซต์ (591 รายการ)
- **ไฟล์ส่งออกอัตโนมัติตอน Build:** `public/data/psychometrics/retrieval-bank.json`
- **ที่มา:** สกัดจาก `socraticPrompt` และ `retrievalCue` (`prompt` + `semanticAnchor`) ของบทความหลักสูตรทั้ง 220 บท (11 ซีรีส์) และหน้าแนวคิดทั้ง 371 แนวคิด ใน `content/web-content/`
- **เครื่องยนต์คำนวณฝั่งเครื่องผู้ใช้:**
  - IRT / EAP Estimator & CAT Item Selector: `src/lib/psychometrics/irt-eap.ts`
  - FSRS-4.5 Spaced Repetition: `src/lib/learning/fsrs.ts`
  - Metacognitive Calibration: `src/lib/learning/calibration.ts`
  - Interactive Micro-Labs (`/labs`): Prediction Lock, Calibration Mirror, Bias Trap, Fog of Memory, Forced-Choice Compass

## 2. คลังเอกสารมาตรฐานการทดสอบและจิตมิติฉบับเต็มใน `UADP_Corpus` (47 แหล่ง)
1. **มาตรฐานการทดสอบและมาตรวัดเชิงไทป์ (19 เอกสารเต็ม)**
   - ดัชนีต้นทาง: `C:/Users/Admin/Desktop/Psycho/UADP_Corpus/PSYCHOMETRICS_TEST_STANDARDS_TYPOLOGY_SCALES_INDEX.md`
   - ครอบคลุม: ITC Guidelines (2013, 2017), COSMIN (2018), Boateng Scale Development (2018), Jungian & FPTETS Scales (Sato 2005, Francis 2025), Forced-Choice & Thurstonian IRT / TIRT (5 ฉบับ), Coefficient Omega (2024), IPIP Big-Five (2015), IPIP Circumplex (2024)
2. **จิตมิติเชิงปริมาณ CTT / IRT / Rasch / SEM / Measurement Invariance (28 เอกสารเต็ม)**
   - ดัชนีต้นทาง: `C:/Users/Admin/Desktop/Psycho/UADP_Corpus/QUANTITATIVE_PSYCHOMETRICS_SEM_ASSESSMENT_INDEX.md`
   - ครอบคลุม: Measurement Science (SEP), CTT, Rasch Model, Latent Variable & Latent Class/Profile, EFA/CFA, SEM/ESEM/MASEM, Construct & Criterion Validity, Reliability Theory (Alpha/Omega/G-Theory), Measurement Invariance & DIF, Longitudinal Growth Modeling
3. **โปรโตคอลการสำรวจองค์รวม (Whole-Human Assessment Protocol)**
   - พิกัด: `C:/Users/Admin/Desktop/Psycho/UADP_Corpus/09_Analytical_Humanology_Cases/00_Whole_Human_Assessment_Protocol.md`

## 3. ทำเนียบคลังข้อคำถามสาธารณะระดับสากล (Open Item Pools & Standards)
บันทึกโครงสร้าง JSON พร้อมใช้งานที่ `content/assessments/psychometric-test-bank-registry.json` และคอมไพล์ออกที่ `public/data/psychometrics/test-bank-registry.json`:
- **IPIP (International Personality Item Pool):** ข้อคำถามบุคลิกภาพสาธารณะกว่า 3,300+ ข้อ (Public Domain)
- **ZPID Open Test Archive:** คลังแบบทดสอบฉบับเต็มพร้อมคู่มือและเกณฑ์คะแนน (Creative Commons)
- **Open-Source Psychometrics Project:** แบบทดสอบเปิดและชุดข้อมูลดิบสำหรับวิเคราะห์ Factor Analysis / IRT
- **PROMIS / HealthMeasures:** คลังข้อสอบที่ผ่านการสอบเทียบ IRT และ CAT
- **MIDSS:** ฐานข้อมูลแบบสอบถามและมาตรวัดสังคมศาสตร์-จิตวิทยาแบบเปิด
- **ITC / COSMIN / AERA-APA-NCME:** มาตรฐานจริยธรรม ความตรง ความเที่ยง และการแปลปรับใช้แบบทดสอบข้ามวัฒนธรรม
