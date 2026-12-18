// ARCHRON Site Navigation Map - แหล่งกลางของโครงสร้างเมนูทั้งเว็บ (single source of truth)
// Header / Footer / หน้า hub ต่าง ๆ อ่านรายการจากที่นี่เพื่อไม่ให้เมนูไม่ตรงกัน

export interface SiteLink {
  readonly label: string;
  readonly href: string;
  readonly description: string;
}

/** 6 ศูนย์กลางหลักของเว็บ (ต้องตรงกับลำดับและป้ายใน SiteHeader) */
export const PRIMARY_HUBS = [
  {
    label: "คลังความรู้",
    href: "/library",
    description: "ค้นหาและกรองบทความ แนวคิด หนังสือ และชุดการอ่านทั้งหมด",
  },
  {
    label: "พจนานุกรม",
    href: "/lexicon",
    description: "พจนานุกรมศัพท์บัญญัติ 50 คำ พร้อมเส้นแบ่งกระบวนทัศน์",
  },
  {
    label: "แผนที่",
    href: "/constellation",
    description: "แผนที่ความสัมพันธ์ระหว่างแนวคิดและนักปราชญ์",
  },
  {
    label: "ห้องทดลอง",
    href: "/labs",
    description: "แบบทดสอบปฏิสัมพันธ์เพื่อสังเกตกลไกของจิตใจตนเอง",
  },
  {
    label: "นักปราชญ์",
    href: "/thinkers",
    description: "ดัชนีนักคิด นักปราชญ์ และสำนักคิดที่เกี่ยวข้อง",
  },
  {
    label: "ตู้นิรภัย",
    href: "/vault",
    description: "บันทึกส่วนตัว บุ๊กมาร์ก และความก้าวหน้าในเครื่องของคุณ",
  },
] as const satisfies readonly SiteLink[];

/** ทางเข้าสำรวจเพิ่มเติมในโครงข่ายคลังความรู้ (ทุกปลายทางเป็นหน้าจริง ไม่ใช่ redirect) */
export const EXPLORE_LINKS = [
  {
    label: "แขนงวิชา",
    href: "/disciplines",
    description: "ภาพรวม 9 แขนงศาสตร์ที่ ARCHRON ศึกษา",
  },
  {
    label: "สำนักคิด",
    href: "/schools",
    description: "ไดเรกทอรีสำนักคิดและนักปราชญ์ผู้ก่อตั้ง",
  },
  {
    label: "เส้นทางการเรียนรู้",
    href: "/learning",
    description: "เส้นทางการเรียน หลักสูตร และบทเรียนแบบมีลำดับ",
  },
  {
    label: "แฟลชการ์ดทบทวน",
    href: "/learning/flashcards",
    description: "ทบทวนความรู้ด้วยระบบ Retrieval Practice และ Spaced Repetition",
  },
  {
    label: "ค้นหาความรู้",
    href: "/search",
    description: "ค้นหาบทความ แนวคิด แหล่งข้อมูล และหน้าต่าง ๆ จากช่องเดียว",
  },
] as const satisfies readonly SiteLink[];

/** ลิงก์ธรรมาภิบาลและโครงการ */
export const PROJECT_LINKS = [
  {
    label: "เกี่ยวกับ ARCHRON",
    href: "/about",
    description: "จุดยืน พันธกิจ และนโยบายของโครงการ",
  },
  {
    label: "ปฏิญญา (Manifesto)",
    href: "/manifesto",
    description: "ปรัชญาและหลักการของ ARCHRON",
  },
  {
    label: "คำถามที่พบบ่อย",
    href: "/faq",
    description: "คำอธิบายการใช้งาน ระดับเนื้อหา และวิธีอ้างอิง",
  },
  {
    label: "สนับสนุนโครงการ",
    href: "/support",
    description: "ช่องทางสนับสนุนการพัฒนาคลังความรู้",
  },
] as const satisfies readonly SiteLink[];
