// Concept Roots & Lineage Families (ตระกูลแนวคิดและรากแนวคิด)
// ใช้แสดงลำดับการสืบทอดทางความคิด: Origin Root → Core Branches → Derived Concepts

export type RootDerivedNode = {
  slug: string;
  href: string;
  title: string;
  thai: string;
  relation: string;
  etymology?: string;
  desc: string;
};

export type RootBranchNode = {
  slug: string;
  href: string;
  title: string;
  thai: string;
  relation: string;
  etymology?: string;
  desc: string;
  children: RootDerivedNode[];
};

export type ConceptFamily = {
  id: string;
  name: string;
  discipline: string;
  founder: { label: string; href?: string };
  sourceBook: { label: string; href?: string };
  root: {
    slug: string;
    href: string;
    title: string;
    thai: string;
    etymology: string;
    desc: string;
  };
  branches: RootBranchNode[];
};

export const CONCEPT_FAMILIES: ConceptFamily[] = [
  {
    id: "analytical-psychology",
    name: "ตระกูล Analytical Psychology (จิตวิทยาวิเคราะห์)",
    discipline: "psychology",
    founder: { label: "Carl Gustav Jung", href: "/thinkers/carl-jung" },
    sourceBook: { label: "Collected Works (CW 7, 9i, 9ii)" },
    root: {
      slug: "concept",
      href: "/concepts/concept",
      title: "Psyche",
      thai: "ไซคี — ระบบชีวิตทางจิตทั้งหมด",
      etymology: "Greek: psukhē (ψυχή) — ลมหายใจ, ชีวิต, จิตวิญญาณ",
      desc: "รากแม่ของตระกูล: ครอบคลุมทั้งภาคจิตสำนึกและจิตไร้สำนึก ไม่จำกัดเฉพาะความคิดที่รู้ตัว",
    },
    branches: [
      {
        slug: "ego",
        href: "/concepts/ego",
        title: "Ego",
        thai: "อัตตา — ศูนย์กลางจิตสำนึก",
        relation: "part-of (เป็นส่วนหนึ่งของ Psyche)",
        etymology: "Latin: ego ('ฉัน')",
        desc: "จุดศูนย์กลางของการรับรู้ตัวตนและความต่อเนื่องของความสำนึกรู้",
        children: [
          {
            slug: "persona",
            href: "/concepts/persona",
            title: "Persona",
            thai: "หน้ากากทางสังคม",
            relation: "สืบทอดจาก Ego",
            etymology: "Latin: persona — หน้ากากของนักแสดงละคร",
            desc: "บทบาทที่ Ego สร้างขึ้นเพื่อปรับตัวและสื่อสารกับความคาดหวังของสังคม",
          },
          {
            slug: "shadow",
            href: "/concepts/shadow",
            title: "Shadow",
            thai: "เงา / ด้านที่ถูกซ่อน",
            relation: "ขั้วตรงข้ามของ Ego/Persona",
            etymology: "German: Schatten",
            desc: "คุณสมบัติและแรงขับที่ Ego ไม่ยอมรับ จึงถูกผลักลงสู่จิตไร้สำนึกส่วนบุคคล",
          },
        ],
      },
      {
        slug: "unconscious",
        href: "/concepts/unconscious",
        title: "Unconscious",
        thai: "จิตไร้สำนึก",
        relation: "part-of (ภาคใต้สำนึกของ Psyche)",
        etymology: "German: das Unbewusste",
        desc: "พื้นที่ของแรงขับ ความทรงจำ และแบบแผนที่ทำงานอยู่นอกเหนือการควบคุมของ Ego",
        children: [
          {
            slug: "archetype",
            href: "/concepts/archetype",
            title: "Archetype",
            thai: "แบบฉบับดั้งเดิม",
            relation: "โครงสร้างในจิตไร้สำนึกร่วม",
            etymology: "Greek: arkhetupon — ต้นแบบแรกเริ่ม",
            desc: "แบบแผนสากลที่ปรากฏซ้ำผ่านตำนาน สัญลักษณ์ และความฝันของมนุษย์",
          },
          {
            slug: "individuation",
            href: "/concepts/individuation",
            title: "Individuation",
            thai: "การผสานตนเองสู่ Self",
            relation: "กระบวนการปลายทางของตระกูล",
            etymology: "Latin: individuus (ไม่อาจแบ่งแยก)",
            desc: "กระบวนการบูรณาการภาคสำนึกและจิตไร้สำนึกเข้าสู่ความเป็นองค์รวม (Self)",
          },
          {
            slug: "self",
            href: "/concepts/self",
            title: "Self",
            thai: "ตัวตนทั้งหมด",
            relation: "ศูนย์รวมของ Psyche ทั้งหมด",
            etymology: "German: das Selbst",
            desc: "จุดศูนย์กลางและขอบเขตทั้งหมดของชีวิตทางจิต ทั้งส่วนที่รู้ตัวและไร้สำนึก",
          },
        ],
      },
    ],
  },
  {
    id: "philosophy-logos",
    name: "ตระกูล Philosophy & Logic (เหตุผลและการรู้)",
    discipline: "logic",
    founder: { label: "Aristotle · Kant", href: "/disciplines/logic" },
    sourceBook: { label: "Organon & Nicomachean Ethics" },
    root: {
      slug: "logos",
      href: "/disciplines/logic",
      title: "Logos",
      thai: "โลกอส — หลักแห่งเหตุผลและระเบียบ",
      etymology: "Greek: lógos (λόγος) — คำพูด, เหตุผล, สัดส่วน",
      desc: "รากแม่ของศาสตร์การให้เหตุผล ตรรกศาสตร์ และการแสวงหาความรู้ที่มีหลักฐานรองรับ",
    },
    branches: [
      {
        slug: "logic",
        href: "/disciplines/logic",
        title: "Logic",
        thai: "ตรรกศาสตร์",
        relation: "สืบทอดสายตรงจาก Logos",
        etymology: "Greek: logikē tekhnē",
        desc: "กติกาของการอนุมานที่สมเหตุสมผลและการตรวจสอบโครงสร้างข้อโต้แย้ง",
        children: [
          {
            slug: "validity-and-soundness",
            href: "/learning/lessons/validity-and-soundness",
            title: "Validity & Soundness",
            thai: "ความสมเหตุสมผล vs ความจริง",
            relation: "แกนหลักของ Logic",
            etymology: "Latin: validus",
            desc: "แยกความถูกต้องของโครงสร้างการอนุมานออกจากความจริงของข้อตั้งต้น",
          },
        ],
      },
      {
        slug: "epistemology",
        href: "/disciplines/philosophy",
        title: "Epistemology",
        thai: "ญาณวิทยา",
        relation: "แตกแขนงด้านที่มาของความรู้",
        etymology: "Greek: epistēmē + lógos",
        desc: "การศึกษาขอบเขต ความน่าเชื่อถือ และเกณฑ์ตัดสินว่าเรารู้อะไรได้จริง",
        children: [
          {
            slug: "fact-vs-interpretation",
            href: "/manifesto",
            title: "Fact vs Interpretation",
            thai: "ข้อเท็จจริง vs การตีความ",
            relation: "หลักบรรณาธิการ ARCHRON",
            etymology: "Latin: factum / interpretatio",
            desc: "แยกข้อมูลต้นทางออกจากการตีความเพื่อรักษาความเที่ยงตรงทางวิชาการ",
          },
        ],
      },
    ],
  },
  {
    id: "existence-meaning",
    name: "ตระกูล Existence & Meaning (การดำรงอยู่และความหมาย)",
    discipline: "philosophy",
    founder: { label: "Kierkegaard · Frankl · Arendt", href: "/disciplines/philosophy" },
    sourceBook: { label: "Man's Search for Meaning" },
    root: {
      slug: "being",
      href: "/disciplines/philosophy",
      title: "Being",
      thai: "การดำรงอยู่ (Ousia / Existence)",
      etymology: "Greek: ousia (การมีอยู่) · Latin: existentia",
      desc: "รากแม่ของคำถามเชิงภววิทยา: มนุษย์ดำรงอยู่และสร้างความหมายท่ามกลางข้อจำกัดอย่างไร",
    },
    branches: [
      {
        slug: "existentialism",
        href: "/disciplines/philosophy",
        title: "Existentialism",
        thai: "อัตถิภาวนิยม",
        relation: "สืบทอดด้านเสรีภาพและการเลือก",
        etymology: "Latin: ex-sistere (ก้าวออกมาดำรงอยู่)",
        desc: "แนวคิดที่ถือว่ามนุษย์ไม่ได้ถูกนิยามตายตัวล่วงหน้า แต่สร้างตนเองผ่านการตัดสินใจเลือก",
        children: [
          {
            slug: "choice-and-responsibility",
            href: "/about",
            title: "Choice & Story",
            thai: "การเลือกและความรับผิดชอบ",
            relation: "คติพจน์หลักของ ARCHRON",
            desc: "Nature gives us Being. Choice writes our Story. — เสรีภาพย่อมมาคู่ความรับผิดชอบ",
          },
        ],
      },
      {
        slug: "symbol-and-myth",
        href: "/articles/night-sea-journey",
        title: "Symbol & Myth",
        thai: "สัญลักษณ์และตำนาน",
        relation: "การสื่อความหมายเชิงวัฒนธรรม",
        etymology: "Greek: sumbolon (เครื่องหมายเชื่อมโยง)",
        desc: "ภาษาเชิงสัญลักษณ์ที่มนุษย์ใช้ถ่ายทอดประสบการณ์การเปลี่ยนผ่านและความหมายชีวิต",
        children: [
          {
            slug: "night-sea-journey",
            href: "/articles/night-sea-journey",
            title: "Night Sea Journey",
            thai: "การเดินทางทางทะเลในยามค่ำคืน",
            relation: "สัญลักษณ์การเปลี่ยนผ่าน",
            desc: "การเผชิญหน้ากับความมืดภายในเพื่อการเติบโตและกลับมาสู่ความเข้าใจใหม่",
          },
        ],
      },
    ],
  },
];
