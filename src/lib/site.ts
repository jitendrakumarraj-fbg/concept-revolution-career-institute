import type { IconName } from "@/components/icons";

export type Tone = "violet" | "magenta" | "gold" | "plum";

export type Programme = {
  title: string;
  kicker: string;
  description: string;
  href: string;
  icon: IconName;
  tone: Tone;
  tags: string[];
};

export type Course = {
  name: string;
  description: string;
  icon: IconName;
};

export type SchoolStage = {
  id: string;
  title: string;
  classes: string;
  description: string;
  icon: IconName;
  tone: Tone;
};

export type Reason = {
  title: string;
  description: string;
  icon: IconName;
};

export type Faq = {
  question: string;
  answer: string;
};

export type FacultyCategory = {
  title: string;
  scope: string;
  icon: IconName;
  tone: Tone;
};

export type FacultyProfile = {
  name: string;
  initials: string;
  tone: Tone;
  source: string;
  note: string;
};

export type ResultPlaceholder = {
  title: string;
  state: string;
  description: string;
  icon: IconName;
  tone: Tone;
};

export type GalleryGroup = {
  id: string;
  title: string;
  description: string;
  items: {
    title: string;
    caption: string;
    icon: IconName;
    tone: Tone;
    aspect: string;
  }[];
};

const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000";

export const site = {
  name: "Concept Revolution Career Institute",
  shortName: "Concept Revolution",
  developmentBrand: "JK Digital Solutions",
  tagline: "A Ray of Shine to Your Career",
  description:
    "Concept Revolution Career Institute, Simrahi Bazar, Supaul, offers school education for Classes VI–XII in all subjects, preparation for government exams including SSC, Railway, BPSC TRE, Bihar Daroga and Bihar Police, and entrance exam guidance for Olympiad, NTSE, Polytechnic, Paramedical, Sainik School, Navodaya and Simultala.",
  url: rawSiteUrl.replace(/\/+$/, ""),
  locale: "en_IN",
  address: {
    line1: "NH-57, Machhli Market",
    line2: "Simrahi Bazar",
    locality: "Supaul",
    region: "Bihar",
    country: "India",
    countryCode: "IN",
    full: "NH-57, Machhli Market, Simrahi Bazar, Supaul, Bihar, India",
    mapsQuery:
      "NH-57, Machhli Market, Simrahi Bazar, Supaul, Bihar, India",
  },
  phones: ["9591217463", "7676235524"],
  whatsappMessage:
    "Namaste, I would like to enquire about admission at Concept Revolution Career Institute.",
  /**
   * Phone and WhatsApp actions stay disabled until the owner confirms the
   * advertisement's contact numbers. Set NEXT_PUBLIC_CONTACT_VERIFIED=true
   * only after verification.
   */
  contactVerified: process.env.NEXT_PUBLIC_CONTACT_VERIFIED === "true",
  hindiMessage:
    "नव विकसित भारत में अब शिक्षा के लिए पटना, कोटा एवं दिल्ली जाने की कोई आवश्यकता नहीं है, क्योंकि अच्छी पढ़ाई बड़े शहरों की मोहताज नहीं होती।",
  hindiMessageEnglish:
    "In a newly developed India, there is no longer any need to go to Patna, Kota or Delhi for education, because good learning does not depend on big cities.",
} as const;

export const navLinks = [
  { href: "/", label: "Home", shortLabel: "Home" },
  { href: "/about", label: "About Us", shortLabel: "About" },
  { href: "/school-classes", label: "School Classes", shortLabel: "School" },
  {
    href: "/government-exams",
    label: "Government Exam Courses",
    shortLabel: "Govt Exams",
  },
  {
    href: "/entrance-exams",
    label: "Entrance Exam Courses",
    shortLabel: "Entrance",
  },
  { href: "/faculty", label: "Faculty", shortLabel: "Faculty" },
  { href: "/results", label: "Results & Achievements", shortLabel: "Results" },
  { href: "/why-choose-us", label: "Why Choose Us", shortLabel: "Why Us" },
  { href: "/gallery", label: "Institute Gallery", shortLabel: "Gallery" },
  { href: "/contact", label: "Contact & Location", shortLabel: "Contact" },
] as const;

/**
 * Header order: Home, About Us, Courses (dropdown), Faculty, Results,
 * Gallery, Contact. Courses is inserted separately by the header and mobile
 * navigation so the three programme pages remain grouped.
 */
export const primaryNavLinks = [
  { href: "/", label: "Home", shortLabel: "Home" },
  { href: "/about", label: "About Us", shortLabel: "About" },
  { href: "/faculty", label: "Faculty", shortLabel: "Faculty" },
  { href: "/results", label: "Results", shortLabel: "Results" },
  { href: "/gallery", label: "Gallery", shortLabel: "Gallery" },
  { href: "/contact", label: "Contact", shortLabel: "Contact" },
] as const;

export const courseNavLinks = [
  {
    href: "/school-classes",
    label: "School Classes",
    shortLabel: "School Classes",
    description: "Classes VI–XII · All subjects",
    icon: "book",
    tone: "violet",
  },
  {
    href: "/government-exams",
    label: "Government Exam Courses",
    shortLabel: "Government Exams",
    description: "SSC · Railway · BPSC TRE · Bihar Daroga · Bihar Police",
    icon: "shield",
    tone: "magenta",
  },
  {
    href: "/entrance-exams",
    label: "Entrance Exam Courses",
    shortLabel: "Entrance Exams",
    description:
      "Olympiad · NTSE · Polytechnic · Paramedical · Sainik School · Navodaya · Simultala",
    icon: "compass",
    tone: "gold",
  },
] as const;

export const programmes: Programme[] = [
  {
    title: "School Education",
    kicker: "Classes VI–XII · All subjects",
    description:
      "School-level learning from middle school through senior secondary, as listed in the institute's advertisement.",
    href: "/school-classes",
    icon: "book",
    tone: "violet",
    tags: ["Class VI–XII", "All subjects"],
  },
  {
    title: "Government Exam Preparation",
    kicker: "Five exam pathways",
    description:
      "Preparation for the government job examinations named in the institute's advertisement.",
    href: "/government-exams",
    icon: "shield",
    tone: "magenta",
    tags: ["SSC", "Railway", "BPSC TRE", "Bihar Daroga", "Bihar Police"],
  },
  {
    title: "Entrance Exam Preparation",
    kicker: "Seven entrance pathways",
    description:
      "Guidance for competitive entrance examinations across school, polytechnic, paramedical and defence pathways.",
    href: "/entrance-exams",
    icon: "compass",
    tone: "gold",
    tags: [
      "Olympiad",
      "NTSE",
      "Polytechnic",
      "Paramedical",
      "Sainik School",
      "Navodaya",
      "Simultala",
    ],
  },
];

export const schoolStages: SchoolStage[] = [
  {
    id: "middle-school",
    title: "Middle school",
    classes: "Classes VI–VIII",
    description:
      "All subjects for Classes VI, VII and VIII — a steady base for the years ahead.",
    icon: "book",
    tone: "violet",
  },
  {
    id: "high-school",
    title: "High school",
    classes: "Classes IX–X",
    description:
      "All subjects for Classes IX and X, with a clear focus on the school curriculum.",
    icon: "notebook",
    tone: "magenta",
  },
  {
    id: "senior-secondary",
    title: "Senior secondary",
    classes: "Classes XI–XII",
    description:
      "All subjects for Classes XI and XII. Stream and subject combinations can be confirmed with the institute.",
    icon: "graduation",
    tone: "gold",
  },
];

export const schoolClasses = [
  "Class VI",
  "Class VII",
  "Class VIII",
  "Class IX",
  "Class X",
  "Class XI",
  "Class XII",
];

export const governmentExams: Course[] = [
  {
    name: "SSC",
    description:
      "Staff Selection Commission recruitment examinations for central government posts.",
    icon: "shield",
  },
  {
    name: "Railway",
    description: "Railway recruitment examinations.",
    icon: "train",
  },
  {
    name: "BPSC TRE",
    description: "Bihar Teacher Recruitment Examination.",
    icon: "graduation",
  },
  {
    name: "Bihar Daroga",
    description:
      "Bihar Police Sub-Inspector (Daroga) recruitment examination.",
    icon: "badge",
  },
  {
    name: "Bihar Police",
    description: "Bihar Police recruitment examinations.",
    icon: "users",
  },
];

export const entranceExams: Course[] = [
  {
    name: "Olympiad",
    description:
      "School-level competitive assessments that test subject depth and problem-solving.",
    icon: "spark",
  },
  {
    name: "NTSE",
    description: "National Talent Search Examination preparation.",
    icon: "award",
  },
  {
    name: "Polytechnic",
    description:
      "Entrance preparation for polytechnic diploma programmes.",
    icon: "building",
  },
  {
    name: "Paramedical",
    description:
      "Entrance preparation for paramedical and allied health programmes.",
    icon: "heart",
  },
  {
    name: "Sainik School",
    description: "Entrance preparation for Sainik School.",
    icon: "shield",
  },
  {
    name: "Navodaya",
    description:
      "Jawahar Navodaya Vidyalaya selection examination preparation.",
    icon: "school",
  },
  {
    name: "Simultala",
    description:
      "Simultala Awasiya Vidyalaya entrance examination preparation.",
    icon: "star",
  },
];

export const whyUs: Reason[] = [
  {
    title: "All subjects, Classes VI–XII",
    description:
      "School education from middle school to senior secondary is part of the institute's advertised offering.",
    icon: "book",
  },
  {
    title: "Government exam pathways",
    description:
      "Preparation is listed for SSC, Railway, BPSC TRE, Bihar Daroga and Bihar Police.",
    icon: "shield",
  },
  {
    title: "Entrance exam guidance",
    description:
      "The institute also lists Olympiad, NTSE, Polytechnic, Paramedical, Sainik School, Navodaya and Simultala.",
    icon: "compass",
  },
  {
    title: "One local destination",
    description:
      "School, government exam and entrance exam pathways share one address in Simrahi Bazar.",
    icon: "mapPin",
  },
  {
    title: "Close to home",
    description:
      "The institute's message makes the case for quality learning without a move to Patna, Kota or Delhi.",
    icon: "sun",
  },
  {
    title: "A clear next step",
    description:
      "Admission and contact pages make it straightforward to begin a conversation about the right pathway.",
    icon: "message",
  },
];

export const values = [
  {
    title: "Access",
    description:
      "Good learning should be within reach of students in and around Simrahi Bazar.",
    icon: "mapPin" as IconName,
  },
  {
    title: "Breadth",
    description:
      "School subjects, government exams and entrance exams share one Simrahi Bazar address.",
    icon: "layers" as IconName,
  },
  {
    title: "Readiness",
    description:
      "Every pathway is aimed at the next academic or examination milestone.",
    icon: "target" as IconName,
  },
  {
    title: "Ambition",
    description:
      "Big aspirations do not have to begin with a move to a bigger city.",
    icon: "sun" as IconName,
  },
];

/**
 * Faculty names supplied from the advertisement. They are draft profiles:
 * designations, subjects, experience and photographs must be confirmed by the
 * institute before publication. Do not add invented credentials here.
 */
export const draftFaculty: FacultyProfile[] = [
  {
    name: "Er. Navkant Navin",
    initials: "NN",
    tone: "violet",
    source: "Name as printed in the advertisement",
    note: "Designation, subject, experience and photograph awaiting owner verification.",
  },
  {
    name: "Satish Chandra Jha",
    initials: "SCJ",
    tone: "magenta",
    source: "Name as printed in the advertisement",
    note: "Designation, subject, experience and photograph awaiting owner verification.",
  },
  {
    name: "Er. Ravikant Ravi",
    initials: "RR",
    tone: "gold",
    source: "Name as printed in the advertisement",
    note: "Designation, subject, experience and photograph awaiting owner verification.",
  },
];

export const resultPlaceholders: ResultPlaceholder[] = [
  {
    title: "Selection results",
    state: "Awaiting a verified list",
    description:
      "Exam-wise selections will be published only after the institute supplies a verified list and consent to publish it.",
    icon: "award",
    tone: "violet",
  },
  {
    title: "Toppers & ranks",
    state: "Awaiting verified data",
    description:
      "No rank, percentage or score is shown here. A result must be confirmed before it can become an achievement card.",
    icon: "star",
    tone: "gold",
  },
  {
    title: "Batch outcomes",
    state: "Awaiting verified data",
    description:
      "Student counts, success rates and batch statistics are not invented. These cards remain placeholders until real data is approved.",
    icon: "target",
    tone: "magenta",
  },
];

export const testimonialPlaceholders = [
  {
    label: "Student testimonial 01",
    note: "Awaiting a real student review and written consent.",
  },
  {
    label: "Student testimonial 02",
    note: "No student name, photograph or quote will be invented.",
  },
  {
    label: "Guardian testimonial 01",
    note: "A guardian review can be added once permission is supplied.",
  },
];


const instituteGalleryItems = [
  {
    title: "Institute building",
    caption: "Official building photograph pending",
    icon: "building" as const,
    tone: "plum" as const,
    aspect: "aspect-[4/5]",
  },
  {
    title: "Entrance & signage",
    caption: "Official entrance photograph pending",
    icon: "mapPin" as const,
    tone: "magenta" as const,
    aspect: "aspect-square",
  },
  {
    title: "Study spaces",
    caption: "Official study-space photograph pending",
    icon: "book" as const,
    tone: "violet" as const,
    aspect: "aspect-[3/2]",
  },
  {
    title: "Learning resources",
    caption: "Official learning-resource photograph pending",
    icon: "layers" as const,
    tone: "gold" as const,
    aspect: "aspect-[3/2]",
  },
];

const classroomGalleryItems = [
  {
    title: "Classroom",
    caption: "Official classroom photograph pending",
    icon: "school" as const,
    tone: "violet" as const,
    aspect: "aspect-[4/5]",
  },
  {
    title: "Class in session",
    caption: "Official classroom-session photograph pending",
    icon: "notebook" as const,
    tone: "magenta" as const,
    aspect: "aspect-square",
  },
  {
    title: "Guidance",
    caption: "Official guidance photograph pending",
    icon: "message" as const,
    tone: "gold" as const,
    aspect: "aspect-[4/5]",
  },
  {
    title: "Institute life",
    caption: "Official institute-life photograph pending",
    icon: "users" as const,
    tone: "plum" as const,
    aspect: "aspect-[3/2]",
  },
];

export const galleryGroups: GalleryGroup[] = [
  {
    id: "institute",
    title: "Institute gallery",
    description:
      "Official photographs of the building, entrance, study spaces and learning resources will replace these labelled frames.",
    items: instituteGalleryItems,
  },
  {
    id: "classrooms",
    title: "Classroom gallery",
    description:
      "Classroom and guidance photographs are still to be supplied by the institute, with permission to publish.",
    items: classroomGalleryItems,
  },
];

export const facultyGalleryItems = draftFaculty.map((member) => ({
  title: member.name,
  caption: "Official photograph pending · draft profile",
  icon: "users" as const,
  tone: member.tone,
  aspect: "aspect-[4/5]",
}));

export const homeFaqs: Faq[] = [
  {
    question: "Which classes does the institute teach?",
    answer:
      "The institute's advertisement lists school education for Classes VI to XII in all subjects.",
  },
  {
    question: "Which government exams are covered?",
    answer:
      "The advertisement lists preparation for SSC, Railway, BPSC TRE, Bihar Daroga and Bihar Police.",
  },
  {
    question: "Which entrance exams are covered?",
    answer:
      "The advertisement lists Olympiad, NTSE, Polytechnic, Paramedical, Sainik School, Navodaya and Simultala.",
  },
  {
    question: "Where is the institute located?",
    answer: `The institute is at ${site.address.full}.`,
  },
  {
    question: "Are course fees listed on this website?",
    answer:
      "No. Course fees are not published here. Please contact the institute directly for current fee details.",
  },
  {
    question: "Are results or testimonials published?",
    answer:
      "Not yet. No verified selection data, rank, percentage or student review has been supplied. The results page shows clearly labelled placeholders until the institute approves real information.",
  },
];

export const schoolFaqs: Faq[] = [
  {
    question: "Which classes are included in school education?",
    answer:
      "Classes VI to XII, as stated in the institute's advertisement.",
  },
  {
    question: "Are all subjects covered?",
    answer:
      "Yes. The advertisement lists all subjects for Class VI to Class XII. Subject-wise batch details can be confirmed with the institute.",
  },
  {
    question: "Are Class XI–XII stream combinations listed?",
    answer:
      "The advertisement states all subjects but does not list stream combinations. Please confirm the available subjects and streams with the institute.",
  },
  {
    question: "How do I enquire about a school class?",
    answer:
      "Use the admission enquiry form and mention the student's current class. The institute can then confirm batch details.",
  },
];

export const governmentFaqs: Faq[] = [
  {
    question: "Which government exams are listed?",
    answer:
      "SSC, Railway, BPSC TRE, Bihar Daroga and Bihar Police.",
  },
  {
    question: "Does the website list batch timings or eligibility?",
    answer:
      "No. Batch schedules, syllabus coverage and eligibility guidance are not published here. Please confirm the latest details directly with the institute.",
  },
  {
    question: "Are course fees shown?",
    answer:
      "No. Fees are not published on this website. Contact the institute for current fee details.",
  },
  {
    question: "How do I choose the right exam pathway?",
    answer:
      "Start with the recruitment examination you are targeting and your current preparation stage. The admission enquiry form lets you share that context.",
  },
];

export const entranceFaqs: Faq[] = [
  {
    question: "Which entrance exams are listed?",
    answer:
      "Olympiad, NTSE, Polytechnic, Paramedical, Sainik School, Navodaya and Simultala.",
  },
  {
    question: "Are age limits and eligibility details available?",
    answer:
      "No. Eligibility, age limits and current exam patterns change. Please confirm the latest details with the institute before applying.",
  },
  {
    question: "Can school students enquire about entrance preparation?",
    answer:
      "Yes. Mention the student's current class and the entrance examination of interest in the admission enquiry form.",
  },
  {
    question: "Are course fees shown?",
    answer:
      "No. Fees are not published on this website. Contact the institute for current fee details.",
  },
];

export const admissionFaqs: Faq[] = [
  {
    question: "What details should I keep ready?",
    answer:
      "The student's name and current class, the course or exam pathway of interest, and a phone number the institute can use to respond.",
  },
  {
    question: "Does this demo form send my details?",
    answer:
      "No. This website demo validates the form in your browser but does not transmit or store the information. The official enquiry channel will be connected before launch.",
  },
  {
    question: "Are the phone and WhatsApp links active?",
    answer:
      "The numbers from the advertisement are listed, but call and WhatsApp actions are awaiting owner verification. The contact page explains the current status.",
  },
  {
    question: "Can I visit the institute?",
    answer:
      "The address is NH-57, Machhli Market, Simrahi Bazar, Supaul, Bihar. Please confirm visit timing with the institute before travelling.",
  },
];

export const resultsFaqs: Faq[] = [
  {
    question: "Why are no results shown on this page?",
    answer:
      "No verified selection list, rank, percentage or achievement has been supplied by the institute. This demo does not invent student outcomes.",
  },
  {
    question: "What will appear once results are supplied?",
    answer:
      "Only verified achievements with a named examination, year and publication consent. Counts and percentages will be added only if the institute provides evidence.",
  },
  {
    question: "Are testimonials from students published?",
    answer:
      "Not yet. Testimonials require a real quote and consent from the student or guardian. Until then, this page clearly labels the testimonial area as a placeholder.",
  },
];

export function formatPhone(phone: string) {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 10) {
    return `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;
  }
  return phone;
}

export function telHref(phone: string) {
  return `tel:+91${phone.replace(/\D/g, "")}`;
}

export function whatsappHref(
  phone: string,
  message: string = site.whatsappMessage,
) {
  return `https://wa.me/91${phone.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
}

export function mapsHref() {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address.mapsQuery)}`;
}
