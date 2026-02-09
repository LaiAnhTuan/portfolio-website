// ============================================================================
// PORTFOLIO DATA - THONG TIN CA NHAN
// ============================================================================
//
// Day la file duy nhat ban can chinh sua de cap nhat noi dung website.
// Chi can thay doi text trong dau ngoac kep "..." roi luu lai.
//
// HUONG DAN:
// - Khong xoa dau ngoac kep "" bao quanh noi dung
// - Khong xoa dau phay , o cuoi moi dong
// - Khong xoa dau ngoac nhon {} hoac ngoac vuong []
// - Neu muon them muc moi, copy mot muc co san roi sua lai noi dung
// - Neu muon xoa mot muc, xoa tu dau { den } (bao gom ca dau phay phia sau)
//
// ============================================================================

// --- THONG TIN CO BAN ---
export const siteConfig = {
  // Ten hien thi tren tab trinh duyet
  title: "Lai Anh Tuan | Hospitality Professional",

  // Mo ta ngan cho SEO (hien thi tren Google)
  description:
    "Portfolio of Lai Anh Tuan - Aspiring Hospitality Expert with hands-on experience in hotel reception and strong language proficiency.",

  // Ten viet tat hien thi o goc trai header
  logoText: "LAT",

  // Ngon ngu website
  language: "en",
}

// --- MENU DIEU HUONG ---
// label: ten hien thi, href: lien ket den phan tuong ung (khong doi)
export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Certifications", href: "#certifications" },
  { label: "Goals", href: "#goals" },
  { label: "Contact", href: "#contact" },
]

// --- PHAN HERO (MAN HINH CHINH) ---
export const heroData = {
  // Dong chu nho phia tren ten
  tagline: "Hospitality Professional",

  // Ten chinh
  name: "Lai Anh Tuan",

  // Mo ta ngan ben duoi ten
  description:
    "Senior university student with a passion for delivering exceptional guest experiences and a commitment to excellence in hospitality.",

  // Anh nen (dat file anh vao thu muc /public/images/)
  backgroundImage: "/images/hero-hotel.jpg",

  // Nut bam chinh
  primaryButton: {
    text: "Learn More",
    href: "#about",
  },

  // Nut LinkedIn
  linkedInButton: {
    text: "LinkedIn",
    href: "https://www.linkedin.com/in/lai-anh-tuan",
  },
}

// --- PHAN GIOI THIEU ---
export const aboutData = {
  // Tieu de nho
  tagline: "About",

  // Tieu de lon
  heading: "Dedicated to the Art of Hospitality",

  // Cac doan van gioi thieu (moi doan la mot chuoi trong mang)
  paragraphs: [
    "I'm Lai Anh Tuan, a senior university student building a career in the hospitality industry. My journey started with a genuine love for connecting with people and creating welcoming environments \u2014 values I bring to every interaction.",
    "With 7 months of hands-on experience as a Hotel Receptionist, I have developed strong skills in guest relations, front desk operations, and cross-cultural communication. My C1-level proficiency in English (certified through both VSTEP and EFSET) allows me to serve international guests with confidence and clarity.",
    "I believe that true hospitality is about anticipating needs, exceeding expectations, and creating memorable moments for every guest.",
  ],

  // Cac so lieu noi bat
  stats: [
    { value: "C1", label: "VSTEP Level" },
    { value: "C1", label: "EFSET Level" },
    { value: "7", label: "Months Experience" },
    { value: "Senior", label: "University Year" },
  ],
}

// --- PHAN KINH NGHIEM ---
export const experienceData = {
  // Tieu de nho
  tagline: "Experience",

  // Tieu de lon
  heading: "Professional Journey",

  // Danh sach cong viec (co the them nhieu cong viec)
  jobs: [
    {
      // Thoi gian
      period: "7 Months \u2014 Present",

      // Chuc danh
      title: "Hotel Receptionist",

      // Bo phan / phong ban
      department: "Front Desk Operations",

      // Mo ta cong viec (moi dong la mot muc)
      responsibilities: [
        "Managed guest check-in/check-out processes efficiently, ensuring smooth and welcoming arrivals and departures.",
        "Handled reservations, phone inquiries, and email correspondence with professionalism and attention to detail.",
        "Provided concierge services including local recommendations, transportation arrangements, and special request coordination.",
        "Collaborated with housekeeping, maintenance, and F&B teams to ensure seamless guest experiences.",
        "Resolved guest complaints and issues promptly while maintaining a calm, courteous demeanor.",
        "Communicated effectively with international guests leveraging C1-level English proficiency.",
      ],

      // Cac ky nang lien quan
      skills: [
        "Guest Relations",
        "Front Desk",
        "Reservations",
        "Communication",
        "Problem Solving",
        "Team Collaboration",
      ],
    },
    // DE THEM CONG VIEC MOI, copy mau ben duoi va bo dau // o dau dong:
    // {
    //   period: "Thoi gian lam viec",
    //   title: "Chuc danh",
    //   department: "Bo phan",
    //   responsibilities: [
    //     "Mo ta cong viec 1",
    //     "Mo ta cong viec 2",
    //   ],
    //   skills: ["Ky nang 1", "Ky nang 2"],
    // },
  ],
}

// --- PHAN CHUNG CHI ---
export const certificationsData = {
  // Tieu de nho
  tagline: "Certifications",

  // Tieu de lon
  heading: "Language Proficiency",

  // Danh sach chung chi
  certs: [
    {
      // Ten chung chi
      title: "VSTEP",

      // Cap do
      level: "C1",

      // Mo ta chi tiet
      description:
        "Vietnamese Standardized Test of English Proficiency. Demonstrates advanced-level communication skills in listening, reading, writing, and speaking.",

      // Ghi chu ngan
      detail: "Effective Operational Proficiency",
    },
    {
      title: "EFSET",
      level: "C1",
      description:
        "EF Standard English Test. An internationally recognized assessment validating advanced English proficiency across all language skills.",
      detail: "Advanced English",
    },
    // DE THEM CHUNG CHI MOI, copy mau ben duoi va bo dau //:
    // {
    //   title: "Ten chung chi",
    //   level: "Cap do",
    //   description: "Mo ta chi tiet ve chung chi",
    //   detail: "Ghi chu ngan",
    // },
  ],
}

// --- PHAN MUC TIEU ---
export const goalsData = {
  // Tieu de nho
  tagline: "Vision",

  // Tieu de lon
  heading: "Long-Term Goals",

  // Mo ta chung
  description:
    "My aspiration is to become an expert and fully-experienced professional in the hospitality field, driven by a commitment to service excellence and continuous growth.",

  // Cac muc tieu (buoc)
  milestones: [
    {
      step: "01",
      title: "Build a Strong Foundation",
      description:
        "Complete university education while gaining diverse hands-on experience in hotel operations and guest services.",
    },
    {
      step: "02",
      title: "Develop Expertise",
      description:
        "Pursue roles in reputable hotels and resorts, expanding knowledge across front office, F&B management, and event coordination.",
    },
    {
      step: "03",
      title: "Leadership & Management",
      description:
        "Advance into supervisory and management positions, leading teams to deliver outstanding hospitality experiences.",
    },
    {
      step: "04",
      title: "Industry Expert",
      description:
        "Become a fully-experienced hospitality professional, contributing to the industry through innovation, mentorship, and service excellence.",
    },
    // DE THEM MUC TIEU MOI:
    // {
    //   step: "05",
    //   title: "Ten muc tieu",
    //   description: "Mo ta muc tieu",
    // },
  ],
}

// --- PHAN LIEN HE ---
export const contactData = {
  // Tieu de nho
  tagline: "Contact",

  // Tieu de lon
  heading: "Let's Connect",

  // Mo ta
  description:
    "Whether you'd like to discuss opportunities in hospitality, share industry insights, or simply say hello \u2014 I'd love to hear from you.",

  // LinkedIn
  linkedin: {
    url: "https://www.linkedin.com/in/lai-anh-tuan",
    displayText: "linkedin.com/in/lai-anh-tuan",
  },

  // Email
  email: {
    address: "laianhtuan@email.com",
  },

  // Dia diem
  location: "Vietnam",
}

// --- PHAN FOOTER ---
export const footerData = {
  // Ten hien thi
  name: "Lai Anh Tuan",

  // Link LinkedIn
  linkedInUrl: "https://www.linkedin.com/in/lai-anh-tuan",

  // Dong ban quyen (thay doi nam neu can)
  copyright: "\u00A9 2026 Lai Anh Tuan. All rights reserved.",
}
