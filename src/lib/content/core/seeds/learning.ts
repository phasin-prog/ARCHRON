import type {
  LearningPathItem,
  CourseItem,
  FlashcardSeedItem,
  LessonItem,
} from "@/types/content-schemas";

export const LEARNING_PATHS: LearningPathItem[] = [
  {
    id: "lp-depth-psychology",
    slug: "foundations-of-human-psyche",
    title: "รากฐานการเข้าใจจิตใจมนุษย์ (Foundations of Human Psyche)",
    description:
      "เส้นทางการเรียนรู้สำหรับผู้เริ่มต้น เพื่อทำความเข้าใจโครงสร้างจิตสำนึก จิตไร้สำนึก บทบาททางสังคม และกระบวนการผสานตัวตนอย่างเป็นลำดับ",
    objectives: [
      "แยกแยะความแตกต่างระหว่าง Ego, Persona, Shadow และ Self ได้",
      "เข้าใจบทบาทของจิตไร้สำนึกและสัญลักษณ์ต่อพฤติกรรมประจำวัน",
      "นำกรอบการคิดเชิงวิเคราะห์ไปสังเกตประสบการณ์ของตนเองอย่างมีวิจารณญาณ",
    ],
    prerequisites: [],
    courseSlugs: ["analytical-psychology-101"],
    estimatedHours: 3,
    difficulty: "beginner",
    featured: true,
    status: "published",
  },
  {
    id: "lp-critical-inquiry",
    slug: "critical-inquiry-and-reasoning",
    title: "การคิดอย่างมีระบบและญาณวิทยาเบื้องต้น",
    description:
      "ฝึกฝนเครื่องมือทางตรรกศาสตร์และปรัชญาเพื่อแยกแยะข้อเท็จจริง การตีความ และความน่าเชื่อถือของแหล่งอ้างอิง",
    objectives: [
      "เข้าใจโครงสร้างข้อโต้แย้งและความสมเหตุสมผลเบื้องต้น",
      "แยกแยะระหว่างแหล่งปฐมภูมิ แหล่งทุติยภูมิ และการตีความ",
      "ลดอคติทางปัญญาในการอ่านงานวิชาการ",
    ],
    prerequisites: [],
    courseSlugs: ["logic-and-epistemology-basics"],
    estimatedHours: 2.5,
    difficulty: "beginner",
    featured: true,
    status: "published",
  },
];

export const COURSES: CourseItem[] = [
  {
    id: "course-ap-101",
    slug: "analytical-psychology-101",
    title: "บทนำสู่จิตวิทยาวิเคราะห์ (Analytical Psychology 101)",
    description:
      "ปูพื้นฐานแนวคิดสำคัญของ Carl Gustav Jung ตั้งแต่โครงสร้างของ Psyche, Ego, Persona, Shadow ไปจนถึงแนวคิดเรื่อง Individuation",
    discipline: "psychology",
    difficulty: "beginner",
    estimatedMinutes: 90,
    objectives: [
      "อธิบายความหมายของ Psyche ในฐานะระบบรวมของจิตสำนึกและจิตไร้สำนึก",
      "วิเคราะห์ปฏิสัมพันธ์ระหว่าง Persona (หน้ากากทางสังคม) กับ Shadow (เงา)",
      "เข้าใจเป้าหมายของกระบวนการ Individuation",
    ],
    prerequisites: [],
    status: "published",
    modules: [
      {
        id: "mod-ap-1",
        title: "หน่วยที่ 1: โครงสร้างของจิตสำนึกและตัวตน",
        description: "ทำความรู้จักศูนย์กลางของจิตสำนึกและหน้ากากที่เราใช้ในสังคม",
        lessons: [
          {
            id: "les-ap-1",
            slug: "psyche-and-ego",
            title: "Psyche และ Ego: ศูนย์กลางของการรับรู้ตัวตน",
            summary: "ความแตกต่างระหว่างพื้นที่ทั้งหมดของจิตใจ (Psyche) กับจุดศูนย์กลางของความสำนึกรู้ (Ego)",
            estimatedMinutes: 15,
            status: "published",
            bodyMarkdown: `## พื้นที่ทั้งหมดของจิตใจ (Psyche)

ในกรอบจิตวิทยาวิเคราะห์ **Psyche** ไม่ได้หมายถึงเพียงความคิดหรืออารมณ์ที่เรารู้ตัวในขณะหนึ่ง แต่หมายถึงระบบชีวิตทางจิตทั้งหมด ทั้งส่วนที่รู้ตัว (Conscious) และส่วนที่ทำงานอยู่ใต้สำนึก (Unconscious)

## บทบาทของ Ego

**Ego** คือศูนย์กลางของจิตสำนึก เป็นจุดที่ทำให้เรารู้สึกถึงความต่อเนื่องของ "ฉัน" ในการรับรู้ ความทรงจำ และการตัดสินใจ อย่างไรก็ตาม Ego เป็นเพียงส่วนหนึ่งของ Psyche ไม่ใช่ทั้งหมดของจิตใจ

### ประเด็นสำคัญเพื่อการสังเกต
- Ego ทำหน้าที่คัดกรองประสบการณ์เข้าสู่ความสำนึกรู้
- สิ่งที่ Ego ไม่ยอมรับหรือไม่ได้รับการใส่ใจไม่ได้หายไป แต่ย้ายไปทำงานในส่วนไร้สำนึก
- การเข้าใจขอบเขตของ Ego ช่วยลดความเข้าใจผิดว่า "ฉันคือทั้งหมดของจิตใจฉัน"`,
            exercises: [
              {
                id: "ex-ap-1-1",
                type: "multiple-choice",
                category: "knowledge-check",
                prompt: "ข้อใดอธิบายความสัมพันธ์ระหว่าง Psyche และ Ego ได้ถูกต้องที่สุด?",
                options: [
                  "Ego เป็นส่วนศูนย์กลางของจิตสำนึกที่อยู่ภายในระบบใหญ่กว่าคือ Psyche",
                  "Ego และ Psyche มีความหมายเหมือนกันทุกประการ",
                  "Psyche เป็นส่วนย่อยที่อยู่ภายใต้การควบคุมทั้งหมดของ Ego",
                  "Ego หมายถึงจิตไร้สำนึกร่วมเท่านั้น",
                ],
                correctAnswers: ["Ego เป็นส่วนศูนย์กลางของจิตสำนึกที่อยู่ภายในระบบใหญ่กว่าคือ Psyche"],
                explanation:
                  "ในจิตวิทยาวิเคราะห์ Psyche คือระบบรวมทั้งหมดของชีวิตทางจิต ส่วน Ego เป็นเพียงศูนย์กลางของภาคจิตสำนึกเท่านั้น",
                allowRetry: true,
              },
              {
                id: "ex-ap-1-2",
                type: "true-false",
                category: "knowledge-check",
                prompt: "สิ่งที่ Ego ปฏิเสธหรือไม่รับรู้ จะถูกลบหายไปจากระบบจิตใจโดยสมบูรณ์",
                options: ["จริง", "เท็จ"],
                correctAnswers: ["เท็จ"],
                explanation: "เนื้อหาที่ถูกผลักออกจากการรับรู้ของ Ego จะยังคงทำงานอยู่ในจิตไร้สำนึก",
                allowRetry: true,
              },
            ],
            references: [
              {
                sourceType: "primary-source",
                author: "C. G. Jung",
                title: "Collected Works, Vol. 9i: The Archetypes and the Collective Unconscious",
              },
            ],
          },
          {
            id: "les-ap-2",
            slug: "persona-and-shadow",
            title: "Persona และ Shadow: หน้ากากทางสังคมกับด้านที่ถูกซ่อน",
            summary: "ทำความเข้าใจสมดุลระหว่างบทบาทที่เราแสดงต่อโลกกับด้านที่ไม่สอดคล้องกับภาพลักษณ์ตัวตน",
            estimatedMinutes: 20,
            status: "published",
            bodyMarkdown: `## Persona: อินเทอร์เฟซทางสังคม

**Persona** คือบทบาทหรือหน้ากากที่เราพัฒนาขึ้นเพื่อปรับตัวเข้ากับความคาดหวังของสังคม Persona มีประโยชน์เพราะช่วยให้การอยู่ร่วมกันราบรื่น แต่ปัญหาเกิดขึ้นเมื่อบุคคลหลงคิดว่าตนเอง *คือ* Persona นั้นทั้งหมด

## Shadow: ส่วนที่ถูกผลักไว้เบื้องหลัง

**Shadow** ประกอบด้วยแรงขับ ความรู้สึก หรือคุณสมบัติที่ Ego ไม่ยอมรับว่าเข้ากับภาพลักษณ์ที่อยากเป็น เงาไม่ได้มีแต่ด้านลบ แต่อาจรวมถึงศักยภาพที่ถูกเก็บกดไว้ด้วย

### การทำงานร่วมกัน
1. Persona ยิ่งแข็งทื่อ Shadow มักยิ่งสะสมพลังอยู่เบื้องหลัง
2. การตระหนักรู้ Shadow ไม่ใช่การปล่อยตามอำเภอใจ แต่คือการรับรู้เพื่อลดการฉายภาพ (Projection) ใส่ผู้อื่น`,
            exercises: [
              {
                id: "ex-ap-2-1",
                type: "multiple-select",
                category: "practice-exercise",
                prompt: "ข้อใดบ้างที่เป็นลักษณะของ Shadow ตามแนวคิดจิตวิทยาวิเคราะห์? (เลือกได้มากกว่า 1 ข้อ)",
                options: [
                  "คุณสมบัติที่ Ego ไม่ยอมรับหรือไม่สอดคล้องกับภาพลักษณ์ที่อยากเป็น",
                  "อาจมีทั้งด้านที่สังคมมองว่าลบและศักยภาพที่ถูกเก็บกดไว้",
                  "เป็นหน้ากากที่ใช้เพื่อสื่อสารตามมารยาทสังคมโดยเฉพาะ",
                  "มักแสดงออกผ่านการฉายภาพ (Projection) เมื่อเราไม่รู้ตัว",
                ],
                correctAnswers: [
                  "คุณสมบัติที่ Ego ไม่ยอมรับหรือไม่สอดคล้องกับภาพลักษณ์ที่อยากเป็น",
                  "อาจมีทั้งด้านที่สังคมมองว่าลบและศักยภาพที่ถูกเก็บกดไว้",
                  "มักแสดงออกผ่านการฉายภาพ (Projection) เมื่อเราไม่รู้ตัว",
                ],
                explanation:
                  "หน้ากากทางสังคมคือ Persona ส่วน Shadow คือด้านที่ถูกเก็บซ่อนและมักฉายออกไปสู่ผู้อื่นเมื่อขาดการตระหนักรู้",
                allowRetry: true,
              },
            ],
            references: [
              {
                sourceType: "primary-source",
                author: "C. G. Jung",
                title: "Two Essays on Analytical Psychology (CW 7)",
              },
            ],
          },
        ],
      },
      {
        id: "mod-ap-2",
        title: "หน่วยที่ 2: กระบวนการผสานตัวตน (Individuation)",
        description: "การบูรณาการจิตสำนึกและจิตไร้สำนึกเข้าสู่ความเป็นองค์รวม",
        lessons: [
          {
            id: "les-ap-3",
            slug: "path-of-individuation",
            title: "Individuation และ Self: การเดินทางสู่ความเป็นองค์รวม",
            summary: "ความหมายของ Individuation ในฐานะกระบวนการตลอดชีวิต ไม่ใช่ความสมบูรณ์แบบ",
            estimatedMinutes: 20,
            status: "published",
            bodyMarkdown: `## Individuation ไม่ใช่การปลีกตัวหนีสังคม

**Individuation** คือกระบวนการที่บุคคลค่อย ๆ พัฒนาความเป็นตัวของตัวเองอย่างแท้จริง โดยบูรณาการประสบการณ์จากทั้งจิตสำนึกและจิตไร้สำนึกเข้าด้วยกัน

## Self ในฐานะจุดศูนย์รวม

ในขณะที่ Ego เป็นศูนย์กลางของจิตสำนึก **Self** คือศูนย์กลางและขอบเขตทั้งหมดของ Psyche การตระหนักถึง Self ช่วยให้ Ego ไม่ยึดตนเองเป็นศูนย์กลางของโลกภายในอย่างคับแคบ`,
            exercises: [
              {
                id: "ex-ap-3-1",
                type: "reflection",
                category: "practice-exercise",
                prompt:
                  "ลองสะท้อนคิด: ในชีวิตประจำวัน บทบาททางสังคม (Persona) ใดที่คุณสวมใส่อยู่บ่อยที่สุด และความคาดหวังนั้นทำให้คุณมองข้ามความรู้สึกใดของตนเองไปบ้าง?",
                explanation:
                  "คำถามสะท้อนคิดไม่มีคำตอบถูกหรือผิด จุดประสงค์เพื่อฝึกการสังเกตประสบการณ์ของตนเองอย่างซื่อตรง",
                allowRetry: true,
              },
            ],
            references: [
              {
                sourceType: "primary-source",
                author: "C. G. Jung",
                title: "Collected Works, Vol. 9ii: Aion",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "course-logic-101",
    slug: "logic-and-epistemology-basics",
    title: "ตรรกศาสตร์และการแยกแยะแหล่งความรู้เบื้องต้น",
    description:
      "ฝึกโครงสร้างการให้เหตุผลแบบนิรนัย อุปนัย และหลักการตรวจสอบแหล่งอ้างอิงทางวิชาการตามแนวทาง ARCHRON",
    discipline: "logic",
    difficulty: "beginner",
    estimatedMinutes: 60,
    objectives: [
      "แยกแยะข้อเท็จจริง (Fact) การตีความ (Interpretation) และความเห็น (Opinion)",
      "ระบุความแตกต่างระหว่างข้ออ้างที่สมเหตุสมผล (Valid) กับข้ออ้างที่เป็นจริง (Sound)",
    ],
    prerequisites: [],
    status: "published",
    modules: [
      {
        id: "mod-logic-1",
        title: "หน่วยที่ 1: โครงสร้างข้อโต้แย้งและหลักฐาน",
        description: "ทำความเข้าใจข้อตั้ง ข้อสรุป และระดับของแหล่งข้อมูล",
        lessons: [
          {
            id: "les-logic-1",
            slug: "validity-and-soundness",
            title: "Validity กับ Soundness: ความสมเหตุสมผลกับความจริง",
            summary: "เหตุใดข้อโต้แย้งที่สมเหตุสมผลตามรูปตรรกะจึงอาจมีข้อสรุปที่ผิดได้",
            estimatedMinutes: 15,
            status: "published",
            bodyMarkdown: `## โครงสร้างข้อโต้แย้ง

ข้อโต้แย้งประกอบด้วย **ข้อตั้ง (Premises)** และ **ข้อสรุป (Conclusion)**

## ความสมเหตุสมผล (Validity) vs ความสมบูรณ์จริง (Soundness)

- **Valid:** หากข้อตั้งเป็นจริง ข้อสรุป *จำเป็นต้อง* เป็นจริงตามโครงสร้าง
- **Sound:** โครงสร้าง Valid *และ* ข้อตั้งทุกข้อเป็นจริงในโลกความเป็นจริง

การแยกสองสิ่งนี้ออกช่วยให้เราตรวจสอบได้ทั้ง "ตรรกะของการเชื่อมโยง" และ "ความถูกต้องของหลักฐานตั้งต้น"`,
            exercises: [
              {
                id: "ex-logic-1-1",
                type: "multiple-choice",
                category: "knowledge-check",
                prompt: "ข้อโต้แย้งแบบ Sound Argument ต้องมีคุณสมบัติใดบ้าง?",
                options: [
                  "มีโครงสร้างสมเหตุสมผล (Valid) และข้อตั้งทุกข้อเป็นจริง",
                  "ใช้ภาษาที่โน้มน้าวใจและมีคนเห็นด้วยจำนวนมาก",
                  "ข้อสรุปต้องตรงกับความเชื่อเดิมของผู้อ่าน",
                  "มีข้อตั้งเป็นเท็จแต่โครงสร้างถูกต้อง",
                ],
                correctAnswers: ["มีโครงสร้างสมเหตุสมผล (Valid) และข้อตั้งทุกข้อเป็นจริง"],
                explanation: "Soundness = Validity (โครงสร้างถูกต้อง) + True Premises (ข้อตั้งเป็นจริง)",
                allowRetry: true,
              },
            ],
            references: [
              {
                sourceType: "secondary-source",
                author: "Irving M. Copi",
                title: "Introduction to Logic",
              },
            ],
          },
        ],
      },
    ],
  },
];

export const FLASHCARD_SEEDS: FlashcardSeedItem[] = [
  {
    id: "fc-psyche",
    front: "Psyche ในจิตวิทยาวิเคราะห์หมายถึงอะไร?",
    back: "ระบบชีวิตทางจิตทั้งหมดของมนุษย์ รวมทั้งจิตสำนึก (Conscious) และจิตไร้สำนึก (Unconscious)",
    explanation: "Psyche มีขอบเขตกว้างกว่า Ego ซึ่งเป็นเพียงศูนย์กลางของภาคจิตสำนึก",
    source: "C. G. Jung - Collected Works",
    tags: ["psychology", "jung", "psyche"],
    difficulty: "beginner",
  },
  {
    id: "fc-persona",
    front: "Persona แตกต่างจากตัวตนที่แท้จริงอย่างไร?",
    back: "Persona คือหน้ากากหรือบทบาททางสังคมที่สร้างขึ้นเพื่อปรับตัวต่อความคาดหวังของผู้อื่น ไม่ใช่ตัวตนทั้งหมด",
    explanation: "การยึดติดกับ Persona เกินไปทำให้ขาดการเชื่อมโยงกับความรู้สึกภายใน",
    source: "C. G. Jung - Two Essays on Analytical Psychology",
    tags: ["psychology", "persona"],
    difficulty: "beginner",
  },
  {
    id: "fc-shadow",
    front: "Shadow (เงา) คืออะไร?",
    back: "ส่วนของจิตใจที่ Ego ไม่ยอมรับหรือผลักออกจากภาพลักษณ์ตัวตน ซึ่งรวมถึงแรงขับและศักยภาพที่ถูกเก็บกด",
    explanation: "เมื่อไม่รู้ตัว Shadow มักแสดงออกผ่านการฉายภาพ (Projection) ใส่ผู้อื่น",
    source: "C. G. Jung - Aion",
    tags: ["psychology", "shadow"],
    difficulty: "beginner",
  },
  {
    id: "fc-validity-soundness",
    front: "ความแตกต่างระหว่าง Valid กับ Sound ในตรรกศาสตร์คืออะไร?",
    back: "Valid คือโครงสร้างการอนุมานถูกต้อง ส่วน Sound คือโครงสร้าง Valid และข้อตั้งทุกข้อเป็นจริงด้วย",
    explanation: "ข้อโต้แย้งที่ Valid อาจไม่ Sound หากข้อตั้งเริ่มต้นไม่เป็นความจริง",
    source: "Irving M. Copi - Introduction to Logic",
    tags: ["logic", "reasoning"],
    difficulty: "beginner",
  },
];

export function getPublishedLearningPaths(): LearningPathItem[] {
  return LEARNING_PATHS.filter((p) => p.status === "published");
}

export function getLearningPathBySlug(slug: string): LearningPathItem | undefined {
  return getPublishedLearningPaths().find((p) => p.slug === slug);
}

export function getPublishedCourses(): CourseItem[] {
  return COURSES.filter((c) => c.status === "published");
}

export function getCourseBySlug(slug: string): CourseItem | undefined {
  return getPublishedCourses().find((c) => c.slug === slug);
}

export function findLessonBySlug(
  lessonSlug: string
): { course: CourseItem; moduleTitle: string; lesson: LessonItem; prevSlug?: string; nextSlug?: string } | undefined {
  for (const course of getPublishedCourses()) {
    const flat: { moduleTitle: string; lesson: LessonItem }[] = [];
    for (const mod of course.modules) {
      for (const lesson of mod.lessons) {
        if (lesson.status === "published") {
          flat.push({ moduleTitle: mod.title, lesson });
        }
      }
    }
    const idx = flat.findIndex((item) => item.lesson.slug === lessonSlug);
    if (idx !== -1) {
      return {
        course,
        moduleTitle: flat[idx].moduleTitle,
        lesson: flat[idx].lesson,
        prevSlug: idx > 0 ? flat[idx - 1].lesson.slug : undefined,
        nextSlug: idx < flat.length - 1 ? flat[idx + 1].lesson.slug : undefined,
      };
    }
  }
  return undefined;
}
