# MASTER CURRICULUM: 11 SERIES × 20 CHAPTERS (220 บท)
## แผนแม่บทเนื้อหาชุดสำหรับ **Archron Protokalia** (`archron-web-writer` + `thai-deep-synthesis-skill`)

> **หลักการผลิตตาม `AGENTS.md` (Pilot-First Rule):**
> คัมภีร์ชุดนี้กำหนดโครงสร้าง **11 ศาสตร์ × 20 บท = 220 บท** พร้อมส่งต่อให้เว็บแอป โดยจะผลิตจริงเป็น **ต้นแบบ 2 บทแรก (Pilots)** เพื่อผ่าน `qc_check.py --deep` และความเห็นชอบของผู้ใช้ก่อน จึงค่อยผลิตตอนที่เหลือทีละ 2-3 บท

---

## ชุดที่ 1: จิตวิทยา (Psychology - 20 บท)

| บท | Slug | ชื่อบท (Thai Title) | นักคิดหลัก | แก่นกลไก / ปมปัญหา | `epistemicStatus` |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 01 | `psy-perception-illusion` | โลกที่เราเห็นไม่ใช่โลกที่เป็นอยู่: สถาปัตยกรรมของการรับรู้และภาพลวงตา | Max Wertheimer, Kurt Koffka, Stephen Palmer | กฎ Gestalt กับการเติมเต็มความจริงของสมอง | `established_knowledge` |
| 02 | `psy-attention-filter` | คอขวดแห่งความใส่ใจ: เหตุใดสมองจึงตาบอดต่อสิ่งที่อยู่ตรงหน้า | Donald Broadbent, Daniel Simons | Selective Attention & Inattentional Blindness | `established_knowledge` |
| 03 | `psy-working-memory-limits` | พื้นที่ทำงานที่คับแคบ: ขีดจำกัดของความจำระยะสั้นและภาระทางปัญญา | George Miller, Alan Baddeley, John Sweller | Working Memory Capacity & Cognitive Load | `established_knowledge` |
| 04 | `psy-memory-reconstruction` | ความทรงจำไม่ใช่เทปบันทึกภาพ: การแต่งเติมอดีตทุกครั้งที่ระลึกถึง | Frederic Bartlett, Elizabeth Loftus | Reconstructive Memory & Misinformation Effect | `established_knowledge` |
| 05 | `psy-emotion-appraisal` | อารมณ์ไม่ได้เกิดจากเหตุการณ์ แต่เกิดจากการประเมินความหมาย | Richard Lazarus, Lisa Feldman Barrett | Cognitive Appraisal & Constructed Emotion | `research_interpretation` |
| 06 | `psy-interoception-body` | เสียงกระซิบจากอวัยวะภายใน: Interoception กับรากฐานของความรู้สึก | Antonio Damasio, Bud Craig | Somatic Marker Hypothesis & Interoception | `research_interpretation` |
| 07 | `psy-emotion-regulation` | ระหว่างการสะกดกลั้นกับการตีความใหม่: กลยุทธ์จัดการอารมณ์ที่ต่างผลลัพธ์ | James Gross | Process Model: Suppression vs. Reappraisal | `established_knowledge` |
| 08 | `psy-stress-allostasis` | เมื่อสัญญาณเตือนภัยไม่ยอมดับ: ภาระความเครียดเรื้อรังและสมองส่วนหน้า | Bruce McEwen, Robert Sapolsky | Allostatic Load & Prefrontal Shutdown | `established_knowledge` |
| 09 | `psy-attachment-roots` | แผนที่ความไว้วางใจชิ้นแรก: ทฤษฎีความผูกพันในวัยเยาว์ถึงวัยผู้ใหญ่ | John Bowlby, Mary Ainsworth | Internal Working Models & Attachment Styles | `established_knowledge` |
| 10 | `psy-developmental-crises` | วิกฤตพัฒนาการแปดช่วงวัย: งานทางใจที่ไม่จบในอดีตและผลพวงปัจจุบัน | Erik Erikson | Psychosocial Stages & Identity Crisis | `theoretical_proposition` |
| 11 | `psy-personality-traits` | โครงสร้างบุคลิกภาพเชิงสถิติ: Big Five, HEXACO และขอบเขตของแบบวัด | Lewis Goldberg, Paul Costa, Robert McCrae | Lexical Hypothesis & Trait Continuum | `established_knowledge` |
| 12 | `psy-intelligence-folly` | เหตุใดคนไอคิวสูงจึงตัดสินใจโง่เขลา: ความต่างระหว่างเชาวน์ปัญญากับเหตุผล | Keith Stanovich, Robert Sternberg | Dysrationalia & Mindware Gaps | `research_interpretation` |
| 13 | `psy-metacognition-calibration` | ศิลปะการรู้ว่าตนเองไม่รู้อะไร: ความคลาดเคลื่อนของการประเมินตนเอง | John Flavell, David Dunning, Justin Kruger | Metacognitive Monitoring & Calibration | `established_knowledge` |
| 14 | `psy-self-determination` | แรงจูงใจที่ยั่งยืนกับกับดักของรางวัล: ทฤษฎีการกำหนดตนเอง | Edward Deci, Richard Ryan | Autonomy, Competence, Relatedness vs. Crowding Out | `established_knowledge` |
| 15 | `psy-flow-deliberate-practice` | เส้นบาง ๆ ระหว่างความเพลินกับการฝึกจงใจ: กลไกการสร้างความเชี่ยวชาญ | Mihaly Csikszentmihalyi, Anders Ericsson | Flow State vs. Deliberate Practice | `research_interpretation` |
| 16 | `psy-cognitive-dissonance` | เมื่อความจริงขัดแย้งกับภาพลักษณ์: เหตุใดสมองจึงบิดเบือนความจริงเพื่อรักษาหน้า | Leon Festinger | Cognitive Dissonance & Justification | `established_knowledge` |
| 17 | `psy-learned-helplessness` | ความสิ้นหวังที่เรียนรู้ได้: เมื่อสมองเชื่อว่าความพยายามไร้ความหมาย | Martin Seligman, Steven Maier | Learned Helplessness & Attributional Style | `established_knowledge` |
| 18 | `psy-trauma-dissociation` | เมื่อความเจ็บปวดเกินรับไหว: การแยกขาดของสติสัมปชัญญะและความทรงจำ | Pierre Janet, Bessel van der Kolk | Structural Dissociation & Somatic Memory | `research_interpretation` |
| 19 | `psy-neuroplasticity-change` | สมองเปลี่ยนรูปได้จริงแค่ไหน: เงื่อนไขและขีดจำกัดของความยืดหยุ่นทางประสาท | Donald Hebb, Michael Merzenich | Hebbian Learning & Critical Periods | `established_knowledge` |
| 20 | `psy-eudaimonia-meaning` | ความหมายไม่ใช่ความสุขชั่วคราว: จากจิตวิทยาเชิงบวกสู่จิตวิทยาอัตถิภาวนิยม | Viktor Frankl, Carol Ryff | Hedonic vs. Eudaimonic Well-being | `research_interpretation` |

---

## ชุดที่ 2: พฤติกรรมศาสตร์ (Behavioral Science - 20 บท)

| บท | Slug | ชื่อบท (Thai Title) | นักคิดหลัก | แก่นกลไก / ปมปัญหา | `epistemicStatus` |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 01 | `beh-two-systems` | ระบบคิดเร็วและระบบคิดช้า: สถาปัตยกรรมของการตัดสินใจประหยัดพลังงาน | Daniel Kahneman, Amos Tversky | Dual-Process Theory (System 1 vs. System 2) | `established_knowledge` |
| 02 | `beh-prospect-loss-aversion` | ความสูญเสียเจ็บกว่าความได้เปรียบสองเท่า: ทฤษฎีความคาดหวัง | Daniel Kahneman, Amos Tversky | Prospect Theory & Asymmetric Value Function | `established_knowledge` |
| 03 | `beh-anchoring-heuristics` | สมอความคิดที่มองไม่เห็น: ตัวเลขแรกตรึงวิจารณญาณได้อย่างไร | Amos Tversky, Daniel Kahneman | Anchoring & Insufficient Adjustment | `established_knowledge` |
| 04 | `beh-base-rate-neglect` | เรื่องเล่าหนึ่งเรื่องชนะสถิติพันหน้า: การละเลยอัตราฐานและความน่าจะเป็น | Amos Tversky, Gerd Gigerenzer | Base-Rate Neglect vs. Ecological Rationality | `established_knowledge` |
| 05 | `beh-sunk-cost-escalation` | ยิ่งลงทุนผิดยิ่งถอนตัวไม่ขึ้น: กับดักต้นทุนจมและการรักษาศักดิ์ศรี | Hal Arkes, Catherine Blumer | Sunk Cost Fallacy & Escalation of Commitment | `established_knowledge` |
| 06 | `beh-framing-architecture` | ข้อเท็จจริงเดียวกันแต่คำถามต่างกัน: พลังของการจัดกรอบทางเลือก | Richard Thaler, Cass Sunstein | Framing Effects & Choice Architecture | `established_knowledge` |
| 07 | `beh-intertemporal-discounting` | ตัวตนในวันนี้ทรยศตัวตนในวันหน้า: การลดค่าเวลาและอคติปัจจุบัน | George Ainslie, Richard Thaler | Hyperbolic Discounting & Present Bias | `established_knowledge` |
| 08 | `beh-habit-loops` | วงจรนิสัยอัตโนมัติ: สิ่งเร้า ความเคยชิน และรางวัลในปมประสาทฐาน | B.F. Skinner, Ann Graybiel, Wendy Wood | Basal Ganglia Habit Loop & Context Cues | `established_knowledge` |
| 09 | `beh-variable-reinforcement` | รางวัลที่ไม่สม่ำเสมอคือเชือกมัดใจที่แน่นที่สุด: ตารางการเสริมแรงแปรผัน | B.F. Skinner | Variable Ratio Reinforcement & Dopamine Prediction | `established_knowledge` |
| 10 | `beh-moral-dumbfounding` | รู้สึกว่าผิดก่อนจะหาเหตุผลมาอ้างได้: แบบจำลองสัญชาตญาณทางศีลธรรม | Jonathan Haidt | Social Intuitionist Model & Moral Foundations | `research_interpretation` |
| 11 | `beh-trolley-dual-process` | จริยธรรมระหว่างการคำนวณผลลัพธ์กับกฎห้ามละเมิด | Joshua Greene | Dual-Process Moral Judgment | `research_interpretation` |
| 12 | `beh-game-theory-cooperation` | เมื่อความเห็นแก่ตัวทำลายทุกคน: ปริศนานักโทษและวิวัฒนาการความร่วมมือ | John Nash, Robert Axelrod | Prisoner's Dilemma & Tit-for-Tat | `established_knowledge` |
| 13 | `beh-tragedy-of-commons` | โศกนาฏกรรมของทรัพยากรส่วนรวมและสถาบันจัดการตนเอง | Garrett Hardin, Elinor Ostrom | Commons Governance & Institutional Rules | `established_knowledge` |
| 14 | `beh-social-proof-conformity` | เมื่อสายตากลุ่มคนบิดเบือนสิ่งที่ตาเห็น: การคล้อยตามและพหุเพิกเฉย | Solomon Asch, Stanley Milgram | Conformity, Obedience & Pluralistic Ignorance | `established_knowledge` |
| 15 | `beh-bystander-diffusion` | ยิ่งคนมุงมากยิ่งไม่มีใครช่วย: การกระจายความรับผิดชอบในฝูงชน | Bibb Latané, John Darley | Bystander Effect & Diffusion of Responsibility | `established_knowledge` |
| 16 | `beh-status-signaling` | การบริโภคเพื่อส่งสัญญาณ: ทฤษฎีสัญญาณราคาแพงในพฤติกรรมมนุษย์ | Thorstein Veblen, Amotz Zahavi | Conspicuous Consumption & Costly Signaling | `research_interpretation` |
| 17 | `beh-goodhart-law-metrics` | เมื่อตัวชี้วัดกลายเป็นเป้าหมาย ระบบทั้งระบบก็เริ่มโกงตัวเอง | Charles Goodhart, Donald Campbell | Goodhart's Law & Metric Gaming | `established_knowledge` |
| 18 | `beh-behavioral-genetics` | พันธุกรรมไม่ได้กำหนดชะตา แต่กำหนดความไวต่อสิ่งแวดล้อม | Robert Plomin, Eric Turkheimer | Heritability, Gene-Environment Correlation | `established_knowledge` |
| 19 | `beh-nudge-ethics` | เส้นแบ่งระหว่างการสะกิดเพื่อประโยชน์กับการบงการเชิงพฤติกรรม | Richard Thaler, Cass Sunstein | Libertarian Paternalism vs. Dark Patterns | `research_interpretation` |
| 20 | `beh-bounded-rationality` | เหตุผลที่มีขอบเขตและการเลือกแบบพอใจ: วิพากษ์มนุษย์เศรษฐกิจสมบูรณ์ | Herbert Simon, Gerd Gigerenzer | Bounded Rationality & Satisficing | `established_knowledge` |

---

## ชุดที่ 3: ปรัชญา (Philosophy - 20 บท)

| บท | Slug | ชื่อบท (Thai Title) | นักคิดหลัก | แก่นกลไก / ปมปัญหา | `epistemicStatus` |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 01 | `phi-wonder-aporia` | จุดเริ่มต้นของปรัชญาไม่ใช่คำตอบ แต่คือภาวะอับจนทางปัญญา (Aporia) | Socrates, Plato, Aristotle | Socratic Ignorance & Wonder (*Thaumazein*) | `established_knowledge` |
| 02 | `phi-cave-epistemology` | เงาบนผนังถ้ำ: ลำดับขั้นของการรู้จากความเชื่อสู่ปัญญา | Plato | Allegory of the Cave & Divided Line | `established_knowledge` |
| 03 | `phi-aristotle-eudaimonia` | คุณธรรมคือความเคยชินที่สมดุล: ทางสายกลางและจุดหมายของชีวิต | Aristotle | Nicomachean Ethics, Phronesis & Golden Mean | `established_knowledge` |
| 04 | `phi-stoic-control` | แยกสิ่งที่ควบคุมได้ออกจากสิ่งที่ควบคุมไม่ได้: ศิลปะแห่งใจสงบแบบสโตอิก | Epictetus, Marcus Aurelius, Seneca | Dichotomy of Control & Amor Fati | `established_knowledge` |
| 05 | `phi-descartes-doubt` | สงสัยทุกสิ่งเพื่อหาฐานที่มั่นคง: มรดกและปัญหาของทวินิยม | René Descartes | Methodic Doubt & Mind-Body Dualism | `established_knowledge` |
| 06 | `phi-locke-qualities` | สีอยู่ในวัตถุหรืออยู่ในจิตผู้เห็น: คุณสมบัติปฐมภูมิกับทุติยภูมิ | John Locke | Primary vs. Secondary Qualities | `established_knowledge` |
| 07 | `phi-hume-causation-self` | ความเป็นเหตุเป็นผลและตัวตนที่หาไม่เจอ: วิกฤตแห่งประจักษ์นิยม | David Hume | Problem of Induction & Bundle Theory of Self | `established_knowledge` |
| 08 | `phi-kant-copernican` | จิตไม่ได้แค่รับรู้โลก แต่จัดระเบียบโลกผ่านกรอบเวลาและอวกาศ | Immanuel Kant | Synthetic A Priori & Phenomena/Noumena | `established_knowledge` |
| 09 | `phi-hegel-dialectic` | ความขัดแย้งเป็นพลังขับเคลื่อน: วิภาษวิธีและการรับรองซึ่งกันและกัน | G.W.F. Hegel | Dialectic & Master-Slave Recognition | `established_knowledge` |
| 10 | `phi-kierkegaard-anxiety` | ความวิตกกังวลคืออาการเวียนหัวของเสรีภาพ: สามขั้นการดำรงอยู่ | Søren Kierkegaard | Aesthetic, Ethical, Religious & Leap of Faith | `established_knowledge` |
| 11 | `phi-nietzsche-ressentiment` | ศีลธรรมของทาสและความแค้นใจที่ถูกแปลงเป็นความดี | Friedrich Nietzsche | Genealogy of Morals & Amor Fati | `research_interpretation` |
| 12 | `phi-heidegger-dasein` | มนุษย์ไม่ได้ยืนอยู่นอกโลก แต่ถูกโยนเข้ามาอยู่ในโลกแล้ว | Martin Heidegger | Dasein, Being-in-the-World & Authenticity | `research_interpretation` |
| 13 | `phi-sartre-bad-faith` | ความไม่ซื่อสัตย์ต่อตนเอง: เมื่อเราแสร้งทำว่าไม่มีทางเลือก | Jean-Paul Sartre | Radical Freedom & Bad Faith (*Mauvaise Foi*) | `established_knowledge` |
| 14 | `phi-camus-absurd` | ความไร้สาระของจักรวาลกับการกบฏอย่างมีศักดิ์ศรี | Albert Camus | The Absurd & Myth of Sisyphus | `established_knowledge` |
| 15 | `phi-merleau-ponty-body` | ร่างกายคือศูนย์กลางการรับรู้: วิพากษ์สมองลอยในโหล | Maurice Merleau-Ponty | Embodied Perception & Lebenswelt | `established_knowledge` |
| 16 | `phi-wittgenstein-language` | ขีดจำกัดของภาษาคือขีดจำกัดของโลก: เกมภาษาและกฎการใช้คำ | Ludwig Wittgenstein | Language Games & Logical Grammar | `established_knowledge` |
| 17 | `phi-popper-falsifiability` | วิทยาศาสตร์ไม่ได้พิสูจน์ว่าจริง แต่เปิดช่องให้ถูกหักล้างได้ | Karl Popper | Falsifiability & Epistemic Demarcation | `established_knowledge` |
| 18 | `phi-kuhn-paradigm` | ความรู้ไม่ได้ก้าวหน้าเป็นเส้นตรง แต่เปลี่ยนผ่านด้วยการปฏิวัติกระบวนทัศน์ | Thomas Kuhn | Normal Science & Paradigm Shifts | `established_knowledge` |
| 19 | `phi-rawls-veil-ignorance` | ม่านแห่งความไม่รู้: จะออกแบบสังคมที่เป็นธรรมอย่างไรหากไม่รู้ว่าตนจะเกิดเป็นใคร | John Rawls | Veil of Ignorance & Justice as Fairness | `established_knowledge` |
| 20 | `phi-buddhist-anatta-comparison` | เมื่อปรัชญาตะวันตกปะทะอนัตตา: เปรียบเทียบ Hume, Parfit และพุทธปรัชญา | David Hume, Derek Parfit, Nagarjuna | Non-Self, Bundle Theory & Dependent Origination | `archron_synthesis` |

---

## ชุดที่ 4: จิตวิเคราะห์ (Psychoanalysis - 20 บท)

| บท | Slug | ชื่อบท (Thai Title) | นักคิดหลัก | แก่นกลไก / ปมปัญหา | `epistemicStatus` |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 01 | `psa-ego-persona-shadow` | **อีโก้ หน้ากากทางสังคม และเงามืด** *(Pilot 1)* | Sigmund Freud, Carl Gustav Jung, Karen Horney | ขอบเขตของจิตสำนึกกับการปฏิเสธส่วนที่ยอมรับไม่ได้ | `research_interpretation` |
| 02 | `psa-unconscious-logic` | ไวยากรณ์ของจิตไร้สำนึก: เหตุใดความฝันจึงไม่เดินตามตรรกะเวลา | Sigmund Freud, Ignacio Matte Blanco | Primary Process & Bi-Logic Symmetry | `theoretical_proposition` |
| 03 | `psa-repression-vs-suppression` | ความต่างระหว่างการเก็บกดโดยไม่รู้ตัวกับการสะกดกลั้นอย่างมีวุฒิภาวะ | Sigmund Freud, Anna Freud, George Vaillant | Repression vs. Mature Suppression | `research_interpretation` |
| 04 | `psa-defense-hierarchy` | ลำดับชั้นกลไกป้องกันทางจิต: จากการบิดเบือนความเป็นจริงสู่อารมณ์ขัน | Anna Freud, George Vaillant | Psychotic, Immature, Neurotic, Mature Defenses | `research_interpretation` |
| 05 | `psa-projection-identification` | การฉายภาพภายในและการระบุตัวตนผ่านผู้อื่นในความสัมพันธ์ | Melanie Klein, Carl Gustav Jung | Projection vs. Projective Identification | `theoretical_proposition` |
| 06 | `psa-splitting-good-bad` | เมื่อโลกเหลือเพียงดีบริสุทธิ์กับเลวบริสุทธิ์: กลไกแบ่งขั้วแบบ Klein | Melanie Klein | Paranoid-Schizoid vs. Depressive Position | `theoretical_proposition` |
| 07 | `psa-transitional-object` | พื้นที่กึ่งกลางระหว่างโลกในใจกับโลกจริง: แม่ที่สมบูรณ์แบบพอดี | D.W. Winnicott | Good-Enough Mother & Transitional Space | `theoretical_proposition` |
| 08 | `psa-true-false-self` | ตัวตนที่ยอมจำนนเพื่อความอยู่รอด: False Self ของ Winnicott | D.W. Winnicott | True Self vs. Compliant False Self | `theoretical_proposition` |
| 09 | `psa-horney-neurotic-needs` | สามทิศทางการหนีความโดดเดี่ยว: เข้าหา ต่อต้าน หรือปลีกตัว | Karen Horney | Basic Anxiety & Moving Toward/Against/Away | `research_interpretation` |
| 10 | `psa-tyranny-of-should` | ทรราชย์แห่งคำว่า "ควร": ภาพลักษณ์อุดมคติที่ทำลายตัวตนจริง | Karen Horney | Idealized Self & Tyranny of the Should | `research_interpretation` |
| 11 | `psa-jung-complexes` | ปมทางใจไม่ได้เป็นแค่คำเปรียบเปรย แต่คือบุคลิกภาพย่อยที่มีอำนาจเข้าสิง | Carl Gustav Jung | Autonomous Complexes & Ego-Complex | `theoretical_proposition` |
| 12 | `psa-anima-animus` | ภาพลักษณ์ภายในของเพศตรงข้ามและแรงดึงดูดในความรัก | Carl Gustav Jung | Anima/Animus & Soul-Image Projection | `theoretical_proposition` |
| 13 | `psa-individuation-self` | กระบวนการพัฒนาความเป็นปัจเจก: จากการรับใช้สังคมสู่การสนทนากับเซลฟ์ | Carl Gustav Jung | Individuation & Ego-Self Axis | `theoretical_proposition` |
| 14 | `psa-lacan-mirror-stage` | เราเห็นตัวเองเป็นองค์รวมครั้งแรกผ่านภาพลวงตาในกระจก | Jacques Lacan | Mirror Stage & The Imaginary Order | `theoretical_proposition` |
| 15 | `psa-lacan-desire-lack` | ความปรารถนาไม่ใช่ความต้องการวัตถุ แต่คือความปรารถนาจะถูกปรารถนา | Jacques Lacan | Need, Demand, Desire & Objet Petit a | `theoretical_proposition` |
| 16 | `psa-bion-alpha-function` | การย่อยความเจ็บปวดทางใจให้กลายเป็นความคิด: Alpha Function ของ Bion | Wilfred Bion | Beta Elements, Alpha Function & Containment | `theoretical_proposition` |
| 17 | `psa-kohut-narcissism` | ความหลงตัวเองไม่ใช่แค่ความเย่อหยิ่ง แต่คือความขาดพร่องของการสะท้อนกลับ | Heinz Kohut | Selfobject Needs & Narcissistic Injury | `research_interpretation` |
| 18 | `psa-transference-counter` | อดีตที่ยังมีลมหายใจ: การถ่ายโอนความรู้สึกในห้องบำบัดและในชีวิตจริง | Sigmund Freud, Sandor Ferenczi | Transference & Countertransference | `research_interpretation` |
| 19 | `psa-repetition-compulsion` | เหตุใดเราจึงเดินกลับไปหาบาดแผลเดิมซ้ำแล้วซ้ำเล่า | Sigmund Freud | Repetition Compulsion & Beyond Pleasure Principle | `theoretical_proposition` |
| 20 | `psa-critique-scientific-status` | จิตวิเคราะห์เป็นวิทยาศาสตร์หรือไม่: ข้อถกเถียงของ Popper, Grünbaum และประสาทจิตวิเคราะห์ | Karl Popper, Adolf Grünbaum, Mark Solms | Falsifiability Critique & Neuropsychoanalysis | `research_interpretation` |

---

## ชุดที่ 5: เทววิทยาและศาสนาเปรียบเทียบ (Theology & Comparative Religion - 20 บท)

| บท | Slug | ชื่อบท (Thai Title) | นักคิดหลัก | แก่นกลไก / ปมปัญหา | `epistemicStatus` |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 01 | `the-sacred-profane` | พื้นที่ศักดิ์สิทธิ์กับพื้นที่สามัญ: มนุษย์สร้างศูนย์กลางของโลกอย่างไร | Mircea Eliade | The Sacred and the Profane & Axis Mundi | `research_interpretation` |
| 02 | `the-mysterium-tremendum` | ความน่าเกรงขามและแรงดึงดูดอันลึกลับ: ปรากฏการณ์วิทยาของความศักดิ์สิทธิ์ | Rudolf Otto | The Numinous (*Mysterium Tremendum*) | `research_interpretation` |
| 03 | `the-apophatic-via-negativa` | เทววิทยาเชิงปฏิเสธ: เหตุใดความสูงสุดจึงกล่าวได้เพียงว่า "ไม่ใช่สิ่งนี้" | Pseudo-Dionysius, Meister Eckhart | Apophatic vs. Cataphatic Theology | `established_knowledge` |
| 04 | `the-problem-of-evil` | ปัญหาความชั่วร้าย: หากพระเจ้าทรงเปี่ยมเมตตาและฤทธานุภาพ เหตุใดโลกจึงมีความทุกข์ | Augustine, Leibniz, Alvin Plantinga | Theodicy & Free Will Defense | `established_knowledge` |
| 05 | `the-axial-age-shift` | ยุคแกนกลางของมนุษยชาติ: จุดเปลี่ยนจากพิธีกรรมบูชายัญสู่จริยธรรมภายใน | Karl Jaspers, Robert Bellah | Axial Age Transformation | `research_interpretation` |
| 06 | `the-tillich-ultimate-concern` | ศรัทธาไม่ใช่การเชื่อเรื่องมหัศจรรย์ แต่คือความห่วงใยสูงสุดของชีวิต | Paul Tillich | Ultimate Concern & Courage to Be | `theoretical_proposition` |
| 07 | `the-buber-i-thou` | ความสัมพันธ์แบบ "ฉัน-เธอ" กับ "ฉัน-มัน": ปรัชญาแห่งการเผชิญหน้า | Martin Buber | I-Thou vs. I-It Relationality | `established_knowledge` |
| 08 | `the-buddhist-dependent-origination` | ปฏิจจสมุปบาท: โลกที่ไม่มีผู้สร้างแต่เชื่อมโยงด้วยสายโซ่เหตุปัจจัย | Buddhaghosa, Nagarjuna | Dependent Origination (*Paṭiccasamuppāda*) | `established_knowledge` |
| 09 | `the-atman-vs-anatta` | อาตมันในอุปนิษัทกับอนัตตาในพุทธศาสนา: รอยแยกทางอภิปรัชญา | Adi Shankara, Nagarjuna | Atman-Brahman vs. Anatta-Sunnata | `established_knowledge` |
| 10 | `the-tao-wu-wei` | ความไร้เจตนาที่ลงตัว: หลักการไม่ฝืนธรรมชาติในลัทธิเต๋า | Laozi, Zhuangzi | Dao, Wu Wei & Spontaneity (*Ziran*) | `established_knowledge` |
| 11 | `the-sufi-ego-annihilation` | การสลายตัวตนในรหัสยนัยอิสลาม: จากนัฟส์สู่ฟะนาอ์ | Al-Ghazali, Rumi, Ibn Arabi | Nafs, Fana & Baqa | `research_interpretation` |
| 12 | `the-mystical-experience-james` | 4 ลักษณะของประสบการณ์รหัสยนัยในสายตานักจิตวิทยาศาสนา | William James | Ineffability, Noetic Quality, Transiency, Passivity | `research_interpretation` |
| 13 | `the-ritual-liminality` | พิธีกรรมเปลี่ยนผ่านและภาวะก้ำกึ่ง: เหตุใดมนุษย์ต้องการพื้นที่ Liminal | Arnold van Gennep, Victor Turner | Rites of Passage, Liminality & Communitas | `established_knowledge` |
| 14 | `the-scapegoat-mimetic` | ความปรารถนาเลียนแบบและแพะรับบาป: กลไกสร้างสันติภาพจอมปลอมในศาสนา | René Girard | Mimetic Desire & Scapegoat Mechanism | `theoretical_proposition` |
| 15 | `the-kierkegaard-faith-reason` | ความต่างระหว่างเหตุผลทางจริยธรรมกับความกล้ากระโดดแห่งศรัทธา | Søren Kierkegaard | Teleological Suspension of the Ethical | `established_knowledge` |
| 16 | `the-jung-answer-to-job` | พระเจ้าและเงามืด: การอ่านคัมภีร์ศาสนาด้วยสายตาจิตวิทยาวิเคราะห์ | Carl Gustav Jung | Jung's Psychological Interpretation of Religion | `theoretical_proposition` |
| 17 | `the-secular-enchantment` | โลกที่คลายมนต์ขลังกับความโหยหาความหมายในยุคสมัยใหม่ | Max Weber, Charles Taylor | Disenchantment & A Secular Age | `research_interpretation` |
| 18 | `the-cognitive-science-religion` | เหตุใดสมองมนุษย์จึงมีแนวโน้มเชื่อเรื่องผู้กระทำที่มองไม่เห็น | Justin Barrett, Pascal Boyer | HADD & Minimally Counterintuitive Concepts | `research_interpretation` |
| 19 | `the-spiritual-bypassing` | การใช้ธรรมะเป็นเกราะหนีบาดแผล: กับดัก Spiritual Bypassing | John Welwood | Spiritual Bypassing vs. Genuine Integration | `research_interpretation` |
| 20 | `the-interfaith-epistemology` | ปฏิสัมพันธ์ข้ามศาสนาโดยไม่ลดทอนความต่างให้เหลือเหมือนกันหมด | Huston Smith, Raimon Panikkar | Religious Pluralism without Syncretic Slop | `archron_synthesis` |

---

## ชุดที่ 6: สังคมศาสตร์ (Social Sciences - 20 บท)

| บท | Slug | ชื่อบท (Thai Title) | นักคิดหลัก | แก่นกลไก / ปมปัญหา | `epistemicStatus` |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 01 | `soc-sociological-imagination` | ปัญหาส่วนตัวคืออาการของโครงสร้างสังคม: จินตนาการทางสังคมวิทยา | C. Wright Mills | Personal Troubles vs. Public Issues | `established_knowledge` |
| 02 | `soc-social-construction` | ความจริงที่ถูกสร้างขึ้นจนดูเหมือนธรรมชาติ: การสร้างความจริงทางสังคม | Peter Berger, Thomas Luckmann | Externalization, Objectivation, Internalization | `established_knowledge` |
| 03 | `soc-anomie-suicide` | เมื่อกฎเกณฑ์พังทลาย: ภาวะไร้บรรทัดฐานและความแปลกแยกในสังคมสมัยใหม่ | Émile Durkheim | Anomie & Social Integration | `established_knowledge` |
| 04 | `soc-iron-cage-rationalization` | กรงเหล็กแห่งเหตุผลเชิงเครื่องมือ: โลกที่มีประสิทธิภาพแต่ไร้หัวใจ | Max Weber | Instrumental Rationality & Iron Cage | `established_knowledge` |
| 05 | `soc-goffman-dramaturgy` | ชีวิตประจำวันคือเวทีละคร: หลังฉาก หน้าฉาก และการรักษาหน้า | Erving Goffman | Dramaturgical Analysis & Impression Management | `established_knowledge` |
| 06 | `soc-bourdieu-habitus` | รสนิยมไม่ได้เกิดลอย ๆ: ทุนทางวัฒนธรรมและนิสัยเชิงโครงสร้าง (Habitus) | Pierre Bourdieu | Habitus, Field & Cultural Capital | `established_knowledge` |
| 07 | `soc-foucault-panopticon` | อำนาจไม่ได้กดทับจากข้างบนอย่างเดียว แต่ซึมอยู่ในสายตาและการกำกับตัวเอง | Michel Foucault | Panopticism, Disciplinary Power & Knowledge/Power | `research_interpretation` |
| 08 | `soc-collective-memory` | อดีตที่เราจำร่วมกันถูกคัดสรรโดยปัจจุบัน: ความทรงจำร่วมของสังคม | Maurice Halbwachs, Jan Assmann | Collective & Cultural Memory | `established_knowledge` |
| 09 | `soc-ingroup-outgroup` | แค่โยนเหรียญแบ่งทีมก็เกลียดกันได้แล้ว: ทฤษฎีอัตลักษณ์ทางสังคม | Henri Tajfel, John Turner | Minimal Group Paradigm & Social Identity | `established_knowledge` |
| 10 | `soc-moral-panics` | วิธีที่สื่อและสังคมสร้างปีศาจร่วมกันในช่วงวิกฤต | Stanley Cohen | Moral Panics & Folk Devils | `established_knowledge` |
| 11 | `soc-echo-chambers-polarization` | เหตุใดกลุ่มคนที่มีความเห็นเดียวกันเมื่อคุยกันเองจึงสุดโต่งขึ้น | Cass Sunstein | Group Polarization & Epistemic Bubbles | `established_knowledge` |
| 12 | `soc-institutional-isomorphism` | เหตุใดองค์กรทั่วโลกจึงเริ่มหน้าตาเหมือนกันหมดแม้แข่งกันอยู่ | Paul DiMaggio, Walter Powell | Coercive, Mimetic & Normative Isomorphism | `established_knowledge` |
| 13 | `soc-weird-psychology-bias` | อคติของศาสตร์จิตวิทยาที่ศึกษาเฉพาะคนตะวันตกมีการศึกษาสูง | Joseph Henrich | WEIRD Populations & Cross-Cultural Validity | `established_knowledge` |
| 14 | `soc-tight-loose-cultures` | วัฒนธรรมกฎเข้มกับวัฒนธรรมยืดหยุ่น: การปรับตัวต่อภัยคุกคามทางประวัติศาสตร์ | Michele Gelfand | Cultural Tightness-Looseness | `research_interpretation` |
| 15 | `soc-honor-dignity-face` | สามวัฒนธรรมแห่งคุณค่ามนุษย์: เกียรติยศ ศักดิ์ศรี และหน้าตา | Dov Cohen, Angela Leung | Honor, Dignity & Face Cultures | `research_interpretation` |
| 16 | `soc-structural-violence` | ความรุนแรงที่ไม่มีคนลั่นไก: โครงสร้างที่กีดกันโอกาสชีวิต | Johan Galtung | Structural Violence vs. Direct Violence | `research_interpretation` |
| 17 | `soc-trust-social-capital` | ทุนทางสังคมที่มองไม่เห็น: ความไว้วางใจแบบแคบกับแบบเปิดกว้าง | Robert Putnam, Francis Fukuyama | Bonding vs. Bridging Social Capital | `established_knowledge` |
| 18 | `soc-attention-economy` | เมื่อสมาธิของมนุษย์กลายเป็นแร่ธาตุที่มีราคาแพงที่สุดในระบบทุนนิยม | Herbert Simon, Shoshana Zuboff | Attention Economy & Behavioral Extraction | `research_interpretation` |
| 20 | `soc-complexity-emergence` | จากปฏิสัมพันธ์เล็ก ๆ สู่ระเบียบระดับมหภาค: ความซับซ้อนทางสังคม | Niklas Luhmann, Thomas Schelling | Social Systems & Schelling Segregation | `established_knowledge` |
| 19 | `soc-sociology-of-knowledge` | ใครเป็นผู้ตัดสินว่าสิ่งใดคือความรู้: สังคมวิทยาแห่งความรู้ | Karl Mannheim | Sociology of Knowledge & Standpoint | `established_knowledge` |

---

## ชุดที่ 7: ตรรกศาสตร์และการให้เหตุผล (Logic & Reasoning - 20 บท)

| บท | Slug | ชื่อบท (Thai Title) | นักคิดหลัก | แก่นกลไก / ปมปัญหา | `epistemicStatus` |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 01 | `log-validity-vs-truth` | เหตุผลที่สมเหตุสมผลแต่ข้อสรุปผิด: ความต่างระหว่าง Validity กับ Soundness | Aristotle, Gottlob Frege | Deductive Validity vs. Empirical Truth | `established_knowledge` |
| 02 | `log-aristotle-syllogism` | ตรรกศาสตร์ปรัมปราและกฎแห่งความไม่ขัดแย้ง: รากฐานการคิดแบบนิรนัย | Aristotle | Syllogism & Law of Non-Contradiction | `established_knowledge` |
| 03 | `log-propositional-connectors` | ตรรกศาสตร์ประพจน์: กับดักของคำว่า "ถ้า...แล้ว" และเงื่อนไขจำเป็น-เพียงพอ | George Boole, Gottlob Frege | Modus Ponens, Modus Tollens & Necessary/Sufficient | `established_knowledge` |
| 04 | `log-formal-fallacies` | เหตุผลวิบัติเชิงรูปนัย: การยืนยันผลลัพธ์และการปฏิเสธเหตุ | Aristotle, Irving Copi | Affirming the Consequent & Denying the Antecedent | `established_knowledge` |
| 05 | `log-induction-abduction` | จากข้อเท็จจริงสู่กฎทั่วไปและคำอธิบายที่ดีที่สุด: อุปนัยและนิรนัยย้อนกลับ | Charles Sanders Peirce, David Hume | Induction vs. Abduction (Inference to Best Explanation) | `established_knowledge` |
| 06 | `log-bayes-updating` | คณิตศาสตร์ของการเปลี่ยนใจเมื่อพบหลักฐานใหม่: ตรรกะแบบเบย์ | Thomas Bayes, E.T. Jaynes | Bayesian Updating & Prior/Likelihood Balance | `established_knowledge` |
| 07 | `log-ad-hominem-strawman` | โจมตีคนพูดกับสร้างหุ่นฟาง: เหตุผลวิบัติที่พบบ่อยที่สุดในวงสนทนา | Arthur Schopenhauer, Douglas Walton | Ad Hominem & Strawman Fallacy | `established_knowledge` |
| 08 | `log-false-dilemma-slippery` | บังคับเลือกสองทางและทางลาดชันลื่นไถล: การปิดกั้นพื้นที่ทางเลือก | Irving Copi | False Dilemma & Slippery Slope | `established_knowledge` |
| 09 | `log-correlation-causation` | เหตุเกิดก่อนไม่ได้แปลว่าทำให้เกิด: อคติ Post Hoc และตัวแปรแฝง | David Hume, Judea Pearl | Confounding Variables & Causal Inference | `established_knowledge` |
| 10 | `log-circular-begging` | การอ้างเหตุผลวนเป็นวงกลม: เอาข้อสรุปมาซ่อนไว้ในข้อตั้ง | Aristotle, Douglas Walton | Begging the Question (*Petitio Principii*) | `established_knowledge` |
| 11 | `log-equivocation-ambiguity` | สลับความหมายคำกลางประโยค: ศิลปะการจับผิดความกำกวมของศัพท์ | Ludwig Wittgenstein | Fallacy of Equivocation & Lexical Shift | `established_knowledge` |
| 12 | `log-steelman-charity` | หลักความกรุณาทางปัญญา: การโต้แย้งจุดยืนคู่สนทนาในฉบับที่แข็งแกร่งที่สุด | Donald Davidson, Daniel Dennett | Principle of Charity & Steelmanning | `established_knowledge` |
| 13 | `log-occam-hanlon-razors` | มีดโกนของอ็อกคัมและฮันลอน: หลักประหยัดสมมติฐานในการอธิบายโลก | William of Ockham | Parsimony vs. Over-Simplification | `established_knowledge` |
| 14 | `log-paradoxes-self-reference` | ปฏิทรรศน์คนโกหกและชุดเซต: เมื่อตรรกศาสตร์ชนเพดานการอ้างอิงตัวเอง | Epimenides, Bertrand Russell | Liar Paradox & Russell's Paradox | `established_knowledge` |
| 15 | `log-godel-incompleteness` | ทฤษฎีบทความไม่สมบูรณ์ของ Gödel: ระบบสัจพจน์ทุกชุดมีขีดจำกัดในตัวเอง | Kurt Gödel | Incompleteness Theorems & Formal Limits | `established_knowledge` |
| 16 | `log-modal-possibility` | ความจำเป็นกับความเป็นไปได้: ตรรกศาสตร์โมดัลและโลกที่เป็นไปได้ | Saul Kripke | Necessary vs. Contingent Truths | `established_knowledge` |
| 17 | `log-fuzzy-vagueness` | ปริศนากองทราย: เมื่อความจริงในโลกไม่ได้มีแค่จริงหรือเท็จแบบขาว-ดำ | Lotfi Zadeh, Timothy Williamson | Sorites Paradox & Fuzzy Logic | `established_knowledge` |
| 18 | `log-argument-mapping` | แผนภาพโครงสร้างข้อโต้แย้ง: วิธีแยกข้อตั้ง ข้อแย้ง และหลักฐานรองรับ | Stephen Toulmin | Toulmin Model of Argumentation | `established_knowledge` |
| 19 | `log-motivated-reasoning` | เหตุใดคนฉลาดจึงใช้ตรรกะเก่งขึ้นเพื่อปกป้องความเชื่อผิด ๆ ของตัวเอง | Ziva Kunda | Motivated Reasoning & Intelligence Trap | `established_knowledge` |
| 20 | `log-socratic-elenchus` | วิธีย้อนถามแบบโสเครติส: การใช้ตรรกศาสตร์เพื่อเปิดโปงความไม่รู้ด้วยความถ่อมตน | Socrates, Plato | Socratic Elenchus & Epistemic Hygiene | `established_knowledge` |

---

## ชุดที่ 8: การโน้มน้าวใจและอิทธิพลทางสังคม (Persuasion & Influence - 20 บท)

| บท | Slug | ชื่อบท (Thai Title) | นักคิดหลัก | แก่นกลไก / ปมปัญหา | `epistemicStatus` |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 01 | `per-elm-central-peripheral` | เส้นทางสายตรงกับเส้นทางอ้อม: แบบจำลองความละเอียดในการโน้มน้าวใจ | Richard Petty, John Cacioppo | Elaboration Likelihood Model (ELM) | `established_knowledge` |
| 02 | `per-cialdini-reciprocation` | กฎการตอบแทนบุญคุณ: ของฟรีที่ไม่เคยฟรีในจิตวิทยาการต่อรอง | Robert Cialdini | Reciprocity Norm & Door-in-the-Face | `established_knowledge` |
| 03 | `per-commitment-consistency` | ขอสิ่งเล็กก่อนขอสิ่งใหญ่: กับดักความสม่ำเสมอกับคำสัญญาของตนเอง | Robert Cialdini, Jonathan Freedman | Foot-in-the-Door & Commitment Bias | `established_knowledge` |
| 04 | `per-social-proof-uncertainty` | ยิ่งไม่มั่นใจยิ่งมองคนข้าง ๆ: พลังการพิสูจน์ทางสังคมในยามวิกฤต | Robert Cialdini, Muzafer Sherif | Social Proof under Ambiguity | `established_knowledge` |
| 05 | `per-authority-obedience` | เสื้อกาวน์และตำแหน่ง: เหตุใดสมองจึงปิดระบบตรวจสอบเมื่อเจอผู้มีอำนาจ | Stanley Milgram, Robert Cialdini | Authority Heuristic & Agentic State | `established_knowledge` |
| 06 | `per-scarcity-reactance` | ของใกล้หมดกับอิสรภาพที่ถูกคุกคาม: จิตวิทยาความขาดแคลน | Jack Brehm, Robert Cialdini | Psychological Reactance & Scarcity | `established_knowledge` |
| 07 | `per-liking-similarity` | ความคล้ายคลึงและความคุ้นเคย: เหตุใดเราจึงคล้อยตามคนที่สะท้อนภาพเรา | Robert Zajonc, Robert Cialdini | Mere Exposure Effect & Similarity-Attraction | `established_knowledge` |
| 08 | `per-inoculation-theory` | วัคซีนทางความคิด: วิธีสร้างภูมิคุ้มกันต่อการโฆษณาชวนเชื่อ | William McGuire | Attitudinal Inoculation Theory | `established_knowledge` |
| 09 | `per-fear-appeals-eppm` | การขู่ให้กลัวได้ผลเมื่อไร: เส้นแบ่งระหว่างการตื่นตัวกับการหนีความจริง | Kim Witte | Extended Parallel Process Model (EPPM) | `established_knowledge` |
| 10 | `per-narrative-transportation` | เมื่อเรื่องเล่าพาเราหลุดเข้าไปในโลกอื่น: เหตุใดนิทานจึงลดการโต้แย้งได้ดีกว่าสถิติ | Melanie Green, Timothy Brock | Narrative Transportation Theory | `established_knowledge` |
| 11 | `per-implicit-priming` | การวางสิ่งเร้าล่วงหน้ากับขอบเขตที่แท้จริงของ Priming | John Bargh, Daniel Kahneman | Priming Effects & Replication Nuances | `research_interpretation` |
| 12 | `per-cognitive-fluency` | ยิ่งอ่านง่ายยิ่งเชื่อว่าง่ายและจริง: ภาพลวงตาของความลื่นไหลทางปัญญา | Rolf Reber, Norbert Schwarz | Processing Fluency & Truth Illusion | `established_knowledge` |
| 13 | `per-barnum-forer-effect` | คำทำนายที่ตรงกับทุกคน: กลไกทางภาษาของ Barnum Effect | Bertram Forer, Paul Meehl | Subjective Validation & General Statements | `established_knowledge` |
| 14 | `per-propaganda-bernays` | วิศวกรรมความยินยอม: ประวัติศาสตร์การโฆษณาชวนเชื่อและการจัดการมวลชน | Edward Bernays, Walter Lippmann | Engineering of Consent & Stereotypes | `established_knowledge` |
| 15 | `per-cult-thought-reform` | การปิดล้อมข้อมูลและอัตลักษณ์ใหม่: กลไกการล้างสมองในลัทธิปิด | Robert Jay Lifton, Margaret Singer | Thought Reform & Milieu Control | `research_interpretation` |
| 16 | `per-gaslighting-epistemic` | การทำให้เหยื่อสงสัยสติตัวเอง: แก๊สไลต์ติ้งในระดับความสัมพันธ์และสถาบัน | Kate Abramson | Epistemic Injustice & Gaslighting | `research_interpretation` |
| 17 | `per-dark-patterns-ux` | กลลวงในหน้าจอ: จิตวิทยาการโน้มน้าวใจที่ถูกบิดเบือนเป็น Dark Patterns | Harry Brignull, Colin Gray | Coercive Interface Design | `established_knowledge` |
| 18 | `per-motivational-interviewing` | การชวนเปลี่ยนโดยไม่สั่งสอน: หลักการสัมภาษณ์เพื่อเสริมแรงจูงใจ | William Miller, Stephen Rollnick | Rolling with Resistance & Change Talk | `established_knowledge` |
| 19 | `per-pre-suasion-framing` | สิ่งที่เกิดขึ้นก่อนคำขอ: การจัดวางบริบทความสนใจ (Pre-Suasion) | Robert Cialdini | Attentional Channeling | `research_interpretation` |
| 20 | `per-ethics-of-persuasion` | จริยธรรมแห่งการโน้มน้าว: เส้นแบ่งระหว่างการชี้ชวนกับการบงการ | Aristotle, ARCHRON Governance | Persuasion vs. Coercive Manipulation | `archron_synthesis` |

---

## ชุดที่ 9: วาทศิลป์และโวหารศาสตร์ (Rhetoric & Discourse - 20 บท)

| บท | Slug | ชื่อบท (Thai Title) | นักคิดหลัก | แก่นกลไก / ปมปัญหา | `epistemicStatus` |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 01 | `rhe-ethos-pathos-logos` | สามเสาหลักแห่งการสื่อสาร: ความน่าเชื่อถือ อารมณ์ และเหตุผล | Aristotle | Ethos, Pathos, Logos (*Rhetoric*) | `established_knowledge` |
| 02 | `rhe-kairos-timing` | พูดถูกเรื่องแต่ผิดเวลา: ศิลปะแห่งจังหวะโอกาส (Kairos) | Isocrates, Aristotle | Kairos vs. Chronos in Persuasion | `established_knowledge` |
| 03 | `rhe-five-canons` | ห้าขั้นตอนของวาทศิลป์คลาสสิก: จากการคิดประเด็นสู่การส่งเสียง | Cicero, Quintilian | Inventio, Dispositio, Elocutio, Memoria, Pronuntiatio | `established_knowledge` |
| 04 | `rhe-sophists-vs-plato` | วาทศิลป์เพื่อชัยชนะกับปรัชญาเพื่อความจริง: การปะทะระหว่างโซฟิสต์กับ Plato | Gorgias, Protagoras, Plato | Persuasion vs. Dialectic | `established_knowledge` |
| 05 | `rhe-conceptual-metaphor` | อุปมาไม่ได้เป็นแค่ดอกไม้ทางภาษา แต่คือกรอบคิดที่เรามองโลก | George Lakoff, Mark Johnson | Conceptual Metaphor Theory | `established_knowledge` |
| 06 | `rhe-burke-identification` | การโน้มน้าวใจเกิดขึ้นเมื่อผู้พูดสร้างความรู้สึกเป็นพวกเดียวกัน | Kenneth Burke | Identification & Consubstantiality | `research_interpretation` |
| 07 | `rhe-speech-act-theory` | คำพูดไม่ใช่แค่บรรยายโลก แต่คือการกระทำที่เปลี่ยนสถานะความจริง | J.L. Austin, John Searle | Locutionary, Illocutionary & Perlocutionary Acts | `established_knowledge` |
| 08 | `rhe-grice-implicature` | ความหมายที่ไม่ได้พูดตรง ๆ: หลักความร่วมมือในการสนทนา | H.P. Grice | Conversational Implicature & Maxims | `established_knowledge` |
| 09 | `rhe-subtext-silence` | พลังของความเงียบและช่องว่างระหว่างบรรทัด (Subtext & Aesthetic Emptiness) | Roland Barthes, Harold Pinter | Subtext & Reader Co-Creation | `research_interpretation` |
| 10 | `rhe-irony-socratic` | ความย้อนแย้งเชิงวาทศิลป์: พูดน้อยกว่าความจริงเพื่อเปิดโปงภาพลวงตา | Socrates, Søren Kierkegaard | Socratic Irony & Indirect Communication | `research_interpretation` |
| 11 | `rhe-register-cline` | ระดับภาษาและระยะห่างทางสังคม: จากภาษาปากสู่วรรณศิลป์และวิชาการ | Michael Halliday | Register, Field, Tenor, Mode | `established_knowledge` |
| 12 | `rhe-thai-prosody-rhythm` | จังหวะ ลีลา และรสคำในภาษาไทย: เสียงที่พยุงความหมาย | หลักภาษาศาสตร์ไทย (UADP Corpus) | Thai Rhythm, Topic-Comment & Particles | `archron_synthesis` |
| 13 | `rhe-critical-discourse` | วาทกรรมวิเคราะห์เชิงวิพากษ์: ภาษาซ่อนอำนาจและอคติไว้อย่างไร | Norman Fairclough, Teun van Dijk | Critical Discourse Analysis (CDA) | `established_knowledge` |
| 14 | `rhe-manufactured-pathos` | จับผิดพาธอสเทียม: โครงสร้างภาษาปลุกเร้าอารมณ์ในงานเขียน AI และสื่อตลาด | Aristotle, ARCHRON Editorial | Manufactured Pathos & Anti-Slop | `archron_synthesis` |
| 15 | `rhe-euphemism-doublespeak` | ภาษาที่ฟอกขาวความรุนแรง: ศิลปะการตั้งชื่อเพื่อซ่อนความรับผิดชอบ | George Orwell | Politics and the English Language | `established_knowledge` |
| 16 | `rhe-anaphora-antithesis` | วาทกรรมคู่ขนานและการย้ำต้นประโยค: โครงสร้างประโยคที่ติดหูมนุษย์ | Quintilian, Longinus | Rhetorical Figures & Symmetry | `established_knowledge` |
| 17 | `rhe-visual-rhetoric` | วาทศิลป์ทางภาพและเรขาคณิต: เมื่อการจัดหน้าเว็บกำลังโน้มน้าวผู้อ่านอยู่เงียบ ๆ | Roland Barthes, Gunther Kress | Visual Semiotics & Multimodality | `research_interpretation` |
| 18 | `rhe-polemic-vs-dialogue` | ระหว่างวาทศิลป์ปะทะหักล้างกับวาทศิลป์เพื่อการเสวนาข้ามศาสตร์ | Mikhail Bakhtin, Wayne Booth | Dialogism & Rhetorical Listening | `research_interpretation` |
| 19 | `rhe-translation-equivalence` | การแปลข้ามวัฒนธรรมโดยไม่สูญเสียวิญญาณ: สมมูลเชิงรูปกับสมมูลเชิงหน้าที่ | Eugene Nida, Lawrence Venuti | Dynamic vs. Formal Equivalence | `established_knowledge` |
| 20 | `rhe-archron-craft-synthesis` | สังเคราะห์ศิลปะการเขียนเชิงลึก: เมื่อความแม่นยำทางวิชาการพบความงามทางภาษา | ARCHRON Editorial Standard | Rigor without Dryness, Clarity without Slop | `archron_synthesis` |

---

## ชุดที่ 10: นพลักษณ์คลาสสิก (Enneagram - 20 บท)

| บท | Slug | ชื่อบท (Thai Title) | นักคิดหลัก | แก่นกลไก / ปมปัญหา | `epistemicStatus` |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 01 | `enn-character-passion-fixation` | **อุปนิสัย กิเลสหลัก และการยึดติดทางความคิด** *(Pilot 2)* | Oscar Ichazo, Claudio Naranjo, G.I. Gurdjieff | โครงสร้างเกราะอีโก้ที่ก่อตัวจากบาดแผลวัยเยาว์ | `theoretical_proposition` |
| 02 | `enn-three-centers-intelligence` | ศูนย์ปัญญาทั้งสาม: กาย ใจ และหัว กับรูปแบบการขาดสมดุล | G.I. Gurdjieff, Oscar Ichazo | Gut, Heart, and Head Centers | `theoretical_proposition` |
| 03 | `enn-instinctual-drives` | สามสายธารสัญชาตญาณ: การดำรงชีพ สังคม และสัมพันธ์เชิงลึก | Claudio Naranjo, John Luckovich | SP, SO, SX Instincts & Blindspots | `theoretical_proposition` |
| 04 | `enn-type1-anger-perfection` | ลักษณ์ 1: ความโกรธที่ถูกดัดแปลงเป็นความถูกต้องและความสมบูรณ์แบบ | Claudio Naranjo, Oscar Ichazo | Passion: Anger / Fixation: Resentment | `theoretical_proposition` |
| 05 | `enn-type2-pride-false-abundance` | ลักษณ์ 2: ความหยิ่งผยองที่ซ่อนใต้ภาพลักษณ์ของผู้ให้ที่ไม่ต้องการอะไร | Claudio Naranjo, Oscar Ichazo | Passion: Pride / Fixation: Flattery | `theoretical_proposition` |
| 06 | `enn-type3-deceit-image` | ลักษณ์ 3: การหลอกตัวเองผ่านความสำเร็จและภาพลักษณ์ที่โลกปรบมือ | Claudio Naranjo, Oscar Ichazo | Passion: Deceit (Vanity) / Fixation: Vanity | `theoretical_proposition` |
| 07 | `enn-type4-envy-lack` | ลักษณ์ 4: ความอิจฉาและการสร้างอัตลักษณ์จากสิ่งที่ขาดหาย | Claudio Naranjo, Oscar Ichazo | Passion: Envy / Fixation: Melancholy | `theoretical_proposition` |
| 08 | `enn-type5-avarice-detachment` | ลักษณ์ 5: ความตระหนี่พลังงานและการถอนตัวไปสังเกตการณ์จากหอคอย | Claudio Naranjo, Oscar Ichazo | Passion: Avarice / Fixation: Stinginess | `theoretical_proposition` |
| 09 | `enn-type6-fear-projection` | ลักษณ์ 6: ความกลัวพื้นฐานและความสงสัยที่สร้างทั้งผู้ซื่อสัตย์และผู้ต่อต้าน | Claudio Naranjo, Oscar Ichazo | Passion: Fear / Fixation: Cowardice | `theoretical_proposition` |
| 10 | `enn-type7-gluttony-escape` | ลักษณ์ 7: ความตะกละประสบการณ์และการวางแผนอนาคตเพื่อหนีความเจ็บปวด | Claudio Naranjo, Oscar Ichazo | Passion: Gluttony / Fixation: Planning | `theoretical_proposition` |
| 11 | `enn-type8-lust-armor` | ลักษณ์ 8: ตัณหาความเข้มข้นและเกราะเหล็กที่ปกป้องความเปราะบางภายใน | Claudio Naranjo, Oscar Ichazo | Passion: Lust / Fixation: Vengeance | `theoretical_proposition` |
| 12 | `enn-type9-sloth-forgetting` | ลักษณ์ 9: ความเกียจคร้านทางจิตวิญญาณและการลืมความปรารถนาของตัวเอง | Claudio Naranjo, Oscar Ichazo | Passion: Sloth / Fixation: Indolence | `theoretical_proposition` |
| 13 | `enn-object-relations-triads` | ทฤษฎีความสัมพันธ์กับวัตถุในนพลักษณ์: Rejection, Frustration, Attachment | Karen Horney, Don Riso, Russ Hudson | Object Relations Triads in Enneagram | `theoretical_proposition` |
| 14 | `enn-hornevian-social-styles` | สามท่าทีทางสังคมของ Horney ในแผนผังนพลักษณ์ | Karen Horney, Claudio Naranjo | Compliant, Assertive, Withdrawn | `research_interpretation` |
| 15 | `enn-harmonic-coping` | สามกลไกรับมือความผิดหวัง: Positive Outlook, Competency, Reactive | Don Riso, Russ Hudson | Harmonic Groups under Stress | `theoretical_proposition` |
| 16 | `enn-lines-stress-growth` | เส้นเชื่อมโยงในแผนผัง: พลวัตของการแตกสลายและการบูรณาการ | G.I. Gurdjieff, Claudio Naranjo | Law of Seven & Integration/Disintegration | `theoretical_proposition` |
| 17 | `enn-wings-trifix` | ปีกลักษณ์และไตรฟิกซ์: เหตุใดคนลักษณ์เดียวกันจึงแสดงออกต่างกัน | Oscar Ichazo, Katherine Fauvre | Wings & Tri-fixation Dynamics | `theoretical_proposition` |
| 18 | `enn-defense-mechanisms-map` | แผนที่กลไกป้องกันทางจิตเฉพาะแต่ละลักษณ์ตามสาย Naranjo | Claudio Naranjo, Anna Freud | Type-Specific Defense Mechanisms | `research_interpretation` |
| 19 | `enn-essence-holy-ideas` | จากกับดักทางจิตสู่แนวคิดศักดิ์สิทธิ์และคุณธรรมประจำลักษณ์ | Oscar Ichazo, A.H. Almaas | Holy Ideas & Virtues | `theoretical_proposition` |
| 20 | `enn-psychometrics-ethics` | นพลักษณ์ไม่ใช่ Big Five และไม่ใช่เครื่องมือคัดกรองคน: ขอบเขตทางจริยธรรม | Junichi Sato, AERA/APA/NCME | Psychometric Limits & Non-Diagnostic Ethics | `archron_synthesis` |

---

## ชุดที่ 11: ปรัชญาจิตและจิตสำนึกศึกษา (Philosophy of Mind & Consciousness - 20 บท)

| บท | Slug | ชื่อบท (Thai Title) | นักคิดหลัก | แก่นกลไก / ปมปัญหา | `epistemicStatus` |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 01 | `pom-mind-body-problem` | ปัญหาจิต-กาย: กระแสไฟฟ้าในสมองกลายเป็นความรู้สึกของความเจ็บปวดได้อย่างไร | René Descartes, Jaegwon Kim | Mind-Body Problem & Explanatory Gap | `established_knowledge` |
| 02 | `pom-easy-vs-hard-problem` | ปัญหาง่ายกับปัญหายากของจิตสำนึก: การประมวลผลข้อมูลไม่เท่ากับการมีประสบการณ์ | David Chalmers | Easy Problems vs. Hard Problem of Consciousness | `established_knowledge` |
| 03 | `pom-marys-room-qualia` | ห้องของ Mary: แม้รู้ฟิสิกส์ของสีแดงทั้งหมด แต่เมื่อเห็นสีแดงจริงจะได้รู้อะไรใหม่ไหม | Frank Jackson | Knowledge Argument & Epiphenomenal Qualia | `established_knowledge` |
| 04 | `pom-bat-subjectivity` | การเป็นค้างคาวมีความรู้สึกอย่างไร: ขีดจำกัดของมุมมองบุคคลที่สาม | Thomas Nagel | Subjective Character of Experience | `established_knowledge` |
| 05 | `pom-physicalism-reduction` | กายภาพนิยมและทฤษฎีเอกลักษณ์: จิตคือสภาพสมองใช่หรือไม่ | J.J.C. Smart, Hilary Putnam | Type Identity Theory vs. Multiple Realizability | `established_knowledge` |
| 06 | `pom-functionalism-turing` | ฟังก์ชันนิยม: จิตใจไม่ได้ขึ้นกับเนื้อสมอง แต่อยู่ที่บทบาทเชิงหน้าที่ | Hilary Putnam, Jerry Fodor | Functionalism & Computational Mind | `established_knowledge` |
| 07 | `pom-chinese-room` | ห้องภาษาจีนของ Searle: การจัดเรียงสัญลักษณ์อย่างแม่นยำก่อให้เกิดความเข้าใจหรือไม่ | John Searle | Syntax vs. Semantics & Strong AI Critique | `established_knowledge` |
| 08 | `pom-eliminative-materialism` | จิตวิทยาพื้นบ้านกำลังจะตายหรือยัง: ข้อเสนอวัตถุนิยมเชิงกำจัดของ Churchland | Patricia Churchland, Paul Churchland | Folk Psychology vs. Neurophilosophy | `theoretical_proposition` |
| 09 | `pom-intentionality-aboutness` | ความมุ่งหมายของจิต (Intentionality): เหตุใดความคิดจึง "เกี่ยวกับ" สิ่งอื่นได้เสมอ | Franz Brentano, John Searle | Intentionality & Mental Representation | `established_knowledge` |
| 10 | `pom-global-workspace` | โรงละครแห่งจิตสำนึก: ทฤษฎีพื้นที่ทำงานสากลในสมอง | Bernard Baars, Stanislas Dehaene | Global Neuronal Workspace Theory | `research_interpretation` |
| 11 | `pom-integrated-information` | ทฤษฎีข้อมูลบูรณาการ (IIT): จิตสำนึกวัดจากระดับความเชื่อมโยงภายใน ($\Phi$) | Giulio Tononi, Christof Koch | Integrated Information Theory | `theoretical_proposition` |
| 12 | `pom-predictive-processing` | สมองนักคาดการณ์: การรับรู้คือภาพหลอนที่ถูกความจริงภายนอกคอยแก้คำผิด | Karl Friston, Andy Clark | Free Energy Principle & Predictive Coding | `research_interpretation` |
| 13 | `pom-enactivism-embodied` | จิตใจไม่ได้ถูกขังในกะโหลก แต่เกิดจากการปฏิสัมพันธ์ระหว่างกายกับสิ่งแวดล้อม | Francisco Varela, Evan Thompson | Enactivism & 4E Cognition | `research_interpretation` |
| 14 | `pom-extended-mind` | เมื่อสมุดบันทึกและแอปกลายเป็นส่วนหนึ่งของจิต: ทฤษฎีจิตใจขยายขอบเขต | Andy Clark, David Chalmers | Extended Mind Thesis | `theoretical_proposition` |
| 15 | `pom-illusionism-dennett` | จิตสำนึกเป็นภาพลวงตาของผู้ใช้หรือไม่: ข้อโต้แย้งของ Dennett และ Frankish | Daniel Dennett, Keith Frankish | Multiple Drafts & Illusionism | `theoretical_proposition` |
| 16 | `pom-panpsychism-revival` | หรือจิตสำนึกจะเป็นคุณสมบัติพื้นฐานของจักรวาล: การกลับมาของสรรพจิตนิยม | Galen Strawson, Philip Goff | Panpsychism & Combination Problem | `theoretical_proposition` |
| 17 | `pom-free-will-libet` | เจตจำนงอิสระมีจริงหรือไม่: จากการทดลองของ Libet สู่ความรับผิดชอบทางศีลธรรม | Benjamin Libet, Alfred Mele | Readiness Potential & Compatibilism | `research_interpretation` |
| 18 | `pom-personal-identity-parfit` | เราเป็นคนเดียวกับเมื่อสิบปีก่อนหรือไม่: ปัญหาอัตลักษณ์บุคคลข้ามกาลเวลา | John Locke, Derek Parfit | Psychological Continuity & Teletransportation | `established_knowledge` |
| 19 | `pom-split-brain-unity` | เมื่อสมองสองซีกไม่คุยกัน: ปริศนาความเป็นเอกภาพของจิตสำนึก | Roger Sperry, Michael Gazzaniga | Split-Brain & Left-Hemisphere Interpreter | `established_knowledge` |
| 20 | `pom-color-ontology-synthesis` | ปริศนาเรื่องสีในปรัชญาจิต: บทสังเคราะห์ระหว่าง Hardin, Byrne-Hilbert และ Chirimuuta | C.L. Hardin, Jonathan Cohen, Mazviita Chirimuuta | Subjectivism, Physicalism & Color Relationalism | `archron_synthesis` |
