import type { PrdDisciplineSlug } from "@/types/content";

export type PrdDiscipline = {
  slug: PrdDisciplineSlug;
  thaiTitle: string;
  enTitle: string;
  summary: string;
  introduction: string;
  scopeOfStudy: string[];
  majorBranches: { name: string; description: string }[];
  keyTopics: string[];
  importantConcepts: { slug: string; label: string }[];
  majorTheories: string[];
  keyAuthors: string[];
  recommendedReading: { title: string; author: string; note?: string }[];
  relatedDisciplines: PrdDisciplineSlug[];
};

export const PRD_DISCIPLINES: PrdDiscipline[] = [
  {
    slug: "psychology",
    thaiTitle: "จิตวิทยา",
    enTitle: "Psychology",
    summary: "ศึกษาโครงสร้างจิตใจ กระบวนการรู้คิด อารมณ์ แรงจูงใจ และพฤติกรรมของมนุษย์อย่างเป็นระบบ",
    introduction:
      "จิตวิทยาคือศาสตร์ว่าด้วยจิตใจและพฤติกรรมมนุษย์ ครอบคลุมทั้งกระบวนการที่รู้ตัวและกลไกที่ทำงานอยู่ใต้สำนึก ตั้งแต่การรับรู้ ความจำ อารมณ์ ไปจนถึงการพัฒนาบุคลิกภาพ",
    scopeOfStudy: [
      "โครงสร้างของจิต: จิตสำนึก จิตใต้สำนึก และจิตไร้สำนึก",
      "การรับรู้ ความจำ การเรียนรู้ และกระบวนการรู้คิด (Cognition)",
      "อารมณ์ แรงขับ และแรงจูงใจของมนุษย์",
      "พัฒนาการของบุคคลและโครงสร้างบุคลิกภาพ",
    ],
    majorBranches: [
      { name: "Analytical & Depth Psychology", description: "ศึกษาจิตไร้สำนึก สัญลักษณ์ และกระบวนการผสานตนเอง (Individuation)" },
      { name: "Cognitive Psychology", description: "ศึกษากระบวนการประมวลผลข้อมูล ความจำ การตัดสินใจ และภาษา" },
      { name: "Developmental Psychology", description: "ศึกษาการเปลี่ยนแปลงทางจิตใจและพฤติกรรมตลอดช่วงชีวิต" },
      { name: "Personality Psychology", description: "ศึกษารูปแบบความแตกต่างระหว่างบุคคลและโครงสร้างอุปนิสัย" },
    ],
    keyTopics: ["บุคลิกภาพ", "จิตสำนึกและจิตไร้สำนึก", "พัฒนาการมนุษย์", "แรงจูงใจและอารมณ์"],
    importantConcepts: [
      { slug: "concept", label: "Psyche (ไซคี)" },
      { slug: "ego", label: "Ego (อัตตา)" },
      { slug: "shadow", label: "Shadow (เงา)" },
      { slug: "persona", label: "Persona (หน้ากากทางสังคม)" },
      { slug: "individuation", label: "Individuation (การผสานตนเอง)" },
    ],
    majorTheories: ["จิตวิทยาวิเคราะห์ (Analytical Psychology)", "จิตวิเคราะห์ (Psychoanalysis)", "ทฤษฎีพัฒนาการทางสติปัญญา"],
    keyAuthors: ["Carl Gustav Jung", "Sigmund Freud", "William James", "Jean Piaget"],
    recommendedReading: [
      { title: "Man and His Symbols", author: "Carl G. Jung", note: "บทนำสู่สัญลักษณ์และจิตไร้สำนึก" },
      { title: "The Principles of Psychology", author: "William James", note: "รากฐานจิตวิทยาสมัยใหม่" },
    ],
    relatedDisciplines: ["psychiatry", "neuroscience", "behavioral-science", "philosophy"],
  },
  {
    slug: "philosophy",
    thaiTitle: "ปรัชญา",
    enTitle: "Philosophy",
    summary: "ตั้งคำถามเชิงวิพากษ์ต่อความจริง ความรู้ คุณค่า จริยธรรม และความหมายของการดำรงอยู่",
    introduction:
      "ปรัชญาคือการแสวงหาความเข้าใจพื้นฐานที่สุดเกี่ยวกับความจริง ความรู้ เหตุผล และชีวิตที่ดี ผ่านการวิเคราะห์มโนทัศน์และการโต้แย้งอย่างมีระบบ",
    scopeOfStudy: [
      "อภิปรัชญา (Metaphysics): ธรรมชาติของความจริงและการมีอยู่",
      "ญาณวิทยา (Epistemology): ขอบเขตและที่มาของความรู้",
      "จริยศาสตร์ (Ethics): เกณฑ์ความดี ความถูกต้อง และชีวิตที่ดี",
      "ปรัชญาจิต (Philosophy of Mind): ความสัมพันธ์ระหว่างจิตและกาย",
    ],
    majorBranches: [
      { name: "Metaphysics & Ontology", description: "ศึกษาธรรมชาติของสรรพสิ่งและการดำรงอยู่" },
      { name: "Epistemology", description: "ศึกษาว่ามนุษย์รู้อะไรได้บ้าง และอะไรคือความจริงของความรู้" },
      { name: "Ethics & Moral Philosophy", description: "ศึกษาหลักคุณค่า การตัดสินใจเชิงศีลธรรม และความรับผิดชอบ" },
      { name: "Existentialism & Phenomenology", description: "ศึกษาประสบการณ์ตรงของจิตสำนึก เสรีภาพ และการเลือก" },
    ],
    keyTopics: ["จิตสำนึก", "ธรรมชาติของมนุษย์", "เจตจำนงเสรี", "ความหมายและคุณค่า"],
    importantConcepts: [
      { slug: "self", label: "Self (ตัวตน)" },
      { slug: "archetype", label: "Archetype (แบบฉบับดั้งเดิม)" },
    ],
    majorTheories: ["ปรากฏการณ์วิทยา (Phenomenology)", "อัตถิภาวนิยม (Existentialism)", "จริยศาสตร์คุณธรรม (Virtue Ethics)"],
    keyAuthors: ["Aristotle", "Immanuel Kant", "Søren Kierkegaard", "Hannah Arendt"],
    recommendedReading: [
      { title: "Nicomachean Ethics", author: "Aristotle", note: "จริยศาสตร์ว่าด้วยความเจริญงอกงามของมนุษย์" },
      { title: "The Problems of Philosophy", author: "Bertrand Russell", note: "บทนำญาณวิทยาและอภิปรัชญา" },
    ],
    relatedDisciplines: ["logic", "psychology", "theology", "sociology"],
  },
  {
    slug: "psychiatry",
    thaiTitle: "จิตเวชศาสตร์",
    enTitle: "Psychiatry",
    summary: "ศึกษาความผิดปกติทางจิต กลไกทางชีว-จิต-สังคม และการทำความเข้าใจภาวะทุกข์ทางใจในกรอบการแพทย์",
    introduction:
      "จิตเวชศาสตร์เชื่อมโยงความรู้ทางการแพทย์ ประสาทวิทยาศาสตร์ และจิตวิทยาคลินิก เพื่อทำความเข้าใจพยาธิสภาพของจิตใจ การวินิจฉัย และกรอบการดูแลอย่างมีหลักฐาน",
    scopeOfStudy: [
      "การจัดจำแนกและเกณฑ์ทำความเข้าใจภาวะทางจิต (Nosology)",
      "ปฏิสัมพันธ์ระหว่างชีววิทยา จิตใจ และสิ่งแวดล้อม (Biopsychosocial Model)",
      "ประวัติศาสตร์ของแนวคิดเรื่องความปกติและความผิดปกติทางจิต",
    ],
    majorBranches: [
      { name: "Descriptive Psychopathology", description: "การสังเกตและจัดระบบปรากฏการณ์ทางจิตและอาการ" },
      { name: "Biological Psychiatry", description: "ความสัมพันธ์ระหว่างสารสื่อประสาท พันธุกรรม และภาวะทางจิต" },
      { name: "Psychodynamic Psychiatry", description: "การทำความเข้าใจความขัดแย้งภายในและพัฒนาการทางอารมณ์" },
    ],
    keyTopics: ["พยาธิสภาพทางจิต", "ความเครียดและการปรับตัว", "กรอบชีว-จิต-สังคม"],
    importantConcepts: [
      { slug: "unconscious", label: "Unconscious (จิตไร้สำนึก)" },
      { slug: "ego", label: "Ego (อัตตา)" },
    ],
    majorTheories: ["Biopsychosocial Model", "Psychodynamic Formulation"],
    keyAuthors: ["Emil Kraepelin", "Karl Jaspers", "Viktor Frankl"],
    recommendedReading: [
      { title: "General Psychopathology", author: "Karl Jaspers", note: "รากฐานปรากฏการณ์วิทยาทางจิตเวช" },
    ],
    relatedDisciplines: ["psychology", "neuroscience", "behavioral-science"],
  },
  {
    slug: "anthropology",
    thaiTitle: "มานุษยวิทยา",
    enTitle: "Anthropology",
    summary: "ศึกษามนุษย์ในฐานะสิ่งมีวัฒนธรรม โครงสร้างความหมาย พิธีกรรม และวิวัฒนาการร่วมของสังคมมนุษย์",
    introduction:
      "มานุษยวิทยาสำรวจความหลากหลายและความเป็นสากลของมนุษย์ ตั้งแต่รากฐานทางชีวภาพไปจนถึงระบบสัญลักษณ์ ภาษา พิธีกรรม และโครงสร้างวัฒนธรรม",
    scopeOfStudy: [
      "วัฒนธรรม ระบบสัญลักษณ์ และวิธีที่มนุษย์สร้างความหมายร่วมกัน",
      "พิธีกรรมเปลี่ยนผ่าน ตำนาน และความเชื่อดั้งเดิม",
      "วิวัฒนาการทางชีวภาพและสังคมของมนุษย์",
    ],
    majorBranches: [
      { name: "Cultural Anthropology", description: "ศึกษาวิถีชีวิต ค่านิยม และระบบสัญลักษณ์ของสังคมต่าง ๆ" },
      { name: "Symbolic Anthropology", description: "ศึกษาว่าสัญลักษณ์และพิธีกรรมหล่อหลอมความเข้าใจโลกอย่างไร" },
      { name: "Biological Anthropology", description: "ศึกษาวิวัฒนาการและการปรับตัวทางกายภาพของมนุษย์" },
    ],
    keyTopics: ["ธรรมชาติของมนุษย์", "วัฒนธรรมและสัญลักษณ์", "พิธีกรรมและตำนาน"],
    importantConcepts: [
      { slug: "archetype", label: "Archetype (แบบฉบับดั้งเดิม)" },
      { slug: "night-sea-journey", label: "Night Sea Journey" },
    ],
    majorTheories: ["Structural Anthropology", "Thick Description"],
    keyAuthors: ["Claude Lévi-Strauss", "Clifford Geertz", "Victor Turner"],
    recommendedReading: [
      { title: "The Interpretation of Cultures", author: "Clifford Geertz", note: "วัฒนธรรมในฐานะเครือข่ายความหมาย" },
    ],
    relatedDisciplines: ["sociology", "psychology", "theology", "philosophy"],
  },
  {
    slug: "sociology",
    thaiTitle: "สังคมวิทยา",
    enTitle: "Sociology",
    summary: "ศึกษาโครงสร้างสังคม สถาบัน ปฏิสัมพันธ์ระหว่างบุคคล และพลังทางสังคมที่หล่อหลอมพฤติกรรม",
    introduction:
      "สังคมวิทยาวิเคราะห์ความสัมพันธ์ระหว่างปัจเจกบุคคลกับโครงสร้างสังคม สถาบัน บรรทัดฐาน อำนาจ และการเปลี่ยนแปลงทางสังคม",
    scopeOfStudy: [
      "โครงสร้างสังคม ชนชั้น และสถาบันทางสังคม",
      "กระบวนการขัดเกลาทางสังคม (Socialization) และอัตลักษณ์",
      "พฤติกรรมรวมหมู่และการเปลี่ยนแปลงทางสังคม",
    ],
    majorBranches: [
      { name: "Microsociology", description: "ศึกษาปฏิสัมพันธ์ในชีวิตประจำวันและการสร้างความหมายร่วม" },
      { name: "Macrosociology", description: "ศึกษาระบบโครงสร้างขนาดใหญ่ สถาบัน และพลวัตทางประวัติศาสตร์" },
      { name: "Sociology of Knowledge", description: "ศึกษาว่าบริบททางสังคมกำหนดสิ่งที่เราเรียกว่า 'ความรู้' อย่างไร" },
    ],
    keyTopics: ["พฤติกรรมทางสังคม", "บทบาทและอัตลักษณ์", "สถาบันและบรรทัดฐาน"],
    importantConcepts: [{ slug: "persona", label: "Persona (หน้ากากทางสังคม)" }],
    majorTheories: ["Symbolic Interactionism", "Structural Functionalism", "Social Constructionism"],
    keyAuthors: ["Max Weber", "Émile Durkheim", "Erving Goffman"],
    recommendedReading: [
      { title: "The Presentation of Self in Everyday Life", author: "Erving Goffman", note: "บทบาททางสังคมในชีวิตประจำวัน" },
    ],
    relatedDisciplines: ["anthropology", "behavioral-science", "philosophy"],
  },
  {
    slug: "behavioral-science",
    thaiTitle: "พฤติกรรมศาสตร์",
    enTitle: "Behavioral Science",
    summary: "ศึกษาการตัดสินใจ นิสัย การเรียนรู้ และปฏิสัมพันธ์ระหว่างสิ่งแวดล้อมกับพฤติกรรมมนุษย์เชิงประจักษ์",
    introduction:
      "พฤติกรรมศาสตร์บูรณาการจิตวิทยา เศรษฐศาสตร์พฤติกรรม และสังคมศาสตร์ เพื่ออธิบายว่ามนุษย์ตัดสินใจ เรียนรู้ และสร้างนิสัยอย่างไรในโลกจริง",
    scopeOfStudy: [
      "อคติทางปัญญา (Cognitive Biases) และทางลัดทางความคิด (Heuristics)",
      "การก่อตัวของนิสัย แรงจูงใจ และการเสริมแรง",
      "การออกแบบบริบทและสภาพแวดล้อมต่อการตัดสินใจ",
    ],
    majorBranches: [
      { name: "Behavioral Economics", description: "ศึกษาข้อจำกัดของเหตุผลในการตัดสินใจทางเศรษฐกิจและชีวิต" },
      { name: "Behavior Analysis", description: "ศึกษาความสัมพันธ์ระหว่างสิ่งเร้า พฤติกรรม และผลลัพธ์" },
    ],
    keyTopics: ["การตัดสินใจและเหตุผล", "นิสัยและการเรียนรู้", "พฤติกรรมทางสังคม"],
    importantConcepts: [{ slug: "ego", label: "Ego (อัตตา)" }],
    majorTheories: ["Dual-Process Theory (System 1 & 2)", "Prospect Theory", "Operant Conditioning"],
    keyAuthors: ["Daniel Kahneman", "Amos Tversky", "B. F. Skinner"],
    recommendedReading: [
      { title: "Thinking, Fast and Slow", author: "Daniel Kahneman", note: "ระบบการคิดสองแบบและการตัดสินใจ" },
    ],
    relatedDisciplines: ["psychology", "neuroscience", "sociology"],
  },
  {
    slug: "neuroscience",
    thaiTitle: "ประสาทวิทยาศาสตร์",
    enTitle: "Neuroscience",
    summary: "ศึกษาโครงสร้างและการทำงานของสมอง ระบบประสาท และรากฐานทางชีวภาพของจิตสำนึกและพฤติกรรม",
    introduction:
      "ประสาทวิทยาศาสตร์สำรวจกลไกตั้งแต่ระดับเซลล์ประสาท เครือข่ายสมอง ไปจนถึงการรับรู้ ความทรงจำ อารมณ์ และความสัมพันธ์กับประสบการณ์จิตสำนึก",
    scopeOfStudy: [
      "โครงสร้างสมองและระบบประสาทส่วนกลาง",
      "ความยืดหยุ่นของสมอง (Neuroplasticity) และการเรียนรู้",
      "รากฐานทางประสาทของอารมณ์ ความจำ และความใส่ใจ",
    ],
    majorBranches: [
      { name: "Cognitive Neuroscience", description: "ศึกษากระบวนการคิดและความจำในระดับเครือข่ายสมอง" },
      { name: "Affective Neuroscience", description: "ศึกษาระบบประสาทที่เกี่ยวข้องกับอารมณ์และแรงจูงใจ" },
    ],
    keyTopics: ["จิตสำนึก", "ความจำและการเรียนรู้", "สมองและอารมณ์"],
    importantConcepts: [{ slug: "concept", label: "Psyche (ไซคี)" }],
    majorTheories: ["Predictive Processing", "Hebbian Learning"],
    keyAuthors: ["Antonio Damasio", "Eric Kandel", "Oliver Sacks"],
    recommendedReading: [
      { title: "Descartes' Error", author: "Antonio Damasio", note: "บทบาทของอารมณ์และร่างกายต่อเหตุผล" },
    ],
    relatedDisciplines: ["psychology", "psychiatry", "behavioral-science"],
  },
  {
    slug: "logic",
    thaiTitle: "ตรรกศาสตร์",
    enTitle: "Logic",
    summary: "ศึกษากฎเกณฑ์ของการให้เหตุผลที่สมเหตุสมผล โครงสร้างข้อโต้แย้ง และความผิดพลาดทางเหตุผล",
    introduction:
      "ตรรกศาสตร์เป็นเครื่องมือพื้นฐานของการคิดอย่างมีระบบ ช่วยแยกแยะข้ออ้างอิงที่สมเหตุสมผลออกจากการสรุปที่คลาดเคลื่อนและเหตุผลวิบัติ",
    scopeOfStudy: [
      "การนิรนัย (Deduction) และการอุปนัย (Induction)",
      "โครงสร้างประพจน์ ความสมเหตุสมผล (Validity) และความจริง (Soundness)",
      "เหตุผลวิบัติเชิงรูปนัยและอรูปนัย (Formal & Informal Fallacies)",
    ],
    majorBranches: [
      { name: "Formal & Symbolic Logic", description: "ศึกษาโครงสร้างการอนุมานในรูปสัญลักษณ์และระบบกติกา" },
      { name: "Critical Reasoning & Informal Logic", description: "การประเมินข้อโต้แย้งในภาษาธรรมชาติและงานวิชาการ" },
    ],
    keyTopics: ["โครงสร้างข้อโต้แย้ง", "เหตุผลวิบัติ", "การวิเคราะห์หลักฐาน"],
    importantConcepts: [{ slug: "ego", label: "Ego (อัตตา)" }],
    majorTheories: ["Syllogistic Logic", "Propositional & Predicate Logic"],
    keyAuthors: ["Aristotle", "Gottlob Frege", "Charles Sanders Peirce"],
    recommendedReading: [
      { title: "Introduction to Logic", author: "Irving M. Copi", note: "คู่มือพื้นฐานการให้เหตุผลและตรรกศาสตร์" },
    ],
    relatedDisciplines: ["philosophy", "behavioral-science", "psychology"],
  },
  {
    slug: "theology",
    thaiTitle: "เทววิทยาและศาสนาศึกษา",
    enTitle: "Theology",
    summary: "ศึกษาความหมายเชิงจิตวิญญาณ ความเชื่อเรื่องสิ่งศักดิ์สิทธิ์ จริยธรรม และคำถามต่อความหมายสูงสุดของชีวิต",
    introduction:
      "เทววิทยาและศาสนาศึกษาสำรวจวิธีที่มนุษย์เข้าใจความศักดิ์สิทธิ์ ความหมายสูงสุด ประเพณีทางจิตวิญญาณ และบทสนทนาระหว่างศรัทธากับเหตุผล",
    scopeOfStudy: [
      "แนวคิดเรื่องความศักดิ์สิทธิ์ ความหมาย และจุดมุ่งหมายของชีวิต",
      "การตีความคัมภีร์ สัญลักษณ์ และประเพณีทางศาสนา",
      "ความสัมพันธ์ระหว่างเทววิทยา ปรัชญา และประสบการณ์ทางจิตใจ",
    ],
    majorBranches: [
      { name: "Comparative Religion & Theology", description: "เปรียบเทียบแนวคิดหลักของประเพณีทางจิตวิญญาณต่าง ๆ" },
      { name: "Philosophical Theology", description: "สำรวจคำถามเรื่องความหมายและความจริงสูงสุดด้วยเหตุผลทางปรัชญา" },
    ],
    keyTopics: ["ความหมายสูงสุด", "สัญลักษณ์และความศักดิ์สิทธิ์", "จริยธรรมและจิตวิญญาณ"],
    importantConcepts: [
      { slug: "self", label: "Self (ตัวตน)" },
      { slug: "archetype", label: "Archetype (แบบฉบับดั้งเดิม)" },
    ],
    majorTheories: ["Comparative Mythology & Religion", "Hermeneutics of Sacred Texts"],
    keyAuthors: ["Mircea Eliade", "Paul Tillich", "Rudolf Otto"],
    recommendedReading: [
      { title: "The Sacred and the Profane", author: "Mircea Eliade", note: "พื้นที่และเวลาศักดิ์สิทธิ์ในประสบการณ์มนุษย์" },
    ],
    relatedDisciplines: ["philosophy", "anthropology", "psychology"],
  },
];

export function getPrdDisciplineBySlug(slug: string): PrdDiscipline | undefined {
  return PRD_DISCIPLINES.find((d) => d.slug === slug);
}
