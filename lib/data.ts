export const profile = {
  name: "Md. Mizanur Rahman",
  title: "AI Virtual Assistant | Presentation Designer | Canva Expert | Research & Data Support Specialist",
  email: "hello@mizanurrahman.com",
  location: "Dhaka, Bangladesh",
  resumeUrl: "/resume.pdf"
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" }
];

export const socialLinks = [
  { label: "LinkedIn", href: "https://linkedin.com/in/mizanur-rahman", icon: "linkedin" },
  { label: "GitHub", href: "https://github.com/mizanur-rahman", icon: "github" },
  { label: "Fiverr", href: "https://fiverr.com/mizanur_rahman", icon: "fiverr" },
  { label: "Upwork", href: "https://upwork.com/freelancers/mizanurrahman", icon: "upwork" },
  { label: "Facebook", href: "https://facebook.com/mizanur.rahman", icon: "facebook" },
  { label: "Instagram", href: "https://instagram.com/mizanur.rahman", icon: "instagram" }
];

export const stats = [
  { label: "Projects Completed", value: 180, suffix: "+" },
  { label: "Happy Clients", value: 96, suffix: "+" },
  { label: "Hours Worked", value: 3200, suffix: "+" },
  { label: "Years Learning", value: 4, suffix: "+" }
];

export const services = [
  {
    icon: "Bot",
    title: "AI Virtual Assistant",
    description:
      "Ongoing administrative and research support powered by AI tools, so your inbox, calendar, and to-do list stay under control.",
    features: ["Inbox & calendar management", "AI-assisted research", "Meeting notes & summaries"],
    price: "From $8/hr",
    href: "#contact"
  },
  {
    icon: "LayoutTemplate",
    title: "Presentation Design",
    description:
      "Investor decks, academic defenses, and business pitches redesigned into slides that hold a room's attention.",
    features: ["Pitch & investor decks", "Academic defense slides", "Brand-consistent templates"],
    price: "From $25/deck",
    href: "#contact"
  },
  {
    icon: "Palette",
    title: "Canva Graphic Design",
    description:
      "Social posts, banners, and brand kits built in Canva for teams who need fast turnarounds without sacrificing polish.",
    features: ["Social media kits", "Brand color & type systems", "Print-ready exports"],
    price: "From $10/design",
    href: "#contact"
  },
  {
    icon: "FileText",
    title: "Document Formatting",
    description:
      "Reports, theses, and manuals cleaned up with consistent styles, headers, and a table of contents that actually works.",
    features: ["Style guide setup", "Headers, TOC & citations", "Print & PDF-ready output"],
    price: "From $6/doc",
    href: "#contact"
  },
  {
    icon: "FileSpreadsheet",
    title: "Microsoft Office",
    description:
      "Word, PowerPoint, and Outlook work handled end-to-end, from templates to mail-merge and formatting fixes.",
    features: ["Word & PowerPoint templates", "Mail merge setup", "File cleanup & conversion"],
    price: "From $6/hr",
    href: "#contact"
  },
  {
    icon: "Cloud",
    title: "Google Workspace",
    description:
      "Docs, Sheets, Slides, and Forms configured and organized so your team collaborates without the chaos.",
    features: ["Shared drive structure", "Docs & Slides templates", "Form + response automation"],
    price: "From $7/hr",
    href: "#contact"
  },
  {
    icon: "Table",
    title: "Excel & Google Sheets",
    description:
      "Dashboards, trackers, and formulas that turn raw spreadsheets into decision-ready data.",
    features: ["Formulas & pivot tables", "Interactive dashboards", "Data cleanup & validation"],
    price: "From $12/sheet",
    href: "#contact"
  },
  {
    icon: "BarChart3",
    title: "SPSS Data Support",
    description:
      "Survey data coded, cleaned, and analyzed in SPSS with clear output tables ready for your thesis or report.",
    features: ["Data coding & cleaning", "Descriptive & inferential stats", "Output interpretation"],
    price: "From $15/dataset",
    href: "#contact"
  },
  {
    icon: "Search",
    title: "Research Assistance",
    description:
      "Literature reviews, source verification, and structured summaries for researchers, students, and NGOs.",
    features: ["Literature review support", "Source verification", "Structured summaries"],
    price: "From $9/hr",
    href: "#contact"
  },
  {
    icon: "Keyboard",
    title: "Data Entry",
    description:
      "Accurate, fast data entry across spreadsheets, CRMs, and databases with built-in quality checks.",
    features: ["Bulk data entry", "Quality-checked accuracy", "CRM & database entry"],
    price: "From $5/hr",
    href: "#contact"
  },
  {
    icon: "FileOutput",
    title: "PDF Conversion",
    description:
      "Files converted between PDF, Word, and Excel while keeping formatting, tables, and layout intact.",
    features: ["PDF to Word/Excel", "Scanned document OCR", "Fillable PDF forms"],
    price: "From $5/file",
    href: "#contact"
  },
  {
    icon: "Instagram",
    title: "Social Media Content Design",
    description:
      "On-brand post templates and content calendars designed to keep your feed consistent and on schedule.",
    features: ["Post & story templates", "Content calendar design", "Platform-optimized sizing"],
    price: "From $10/set",
    href: "#contact"
  }
];

export const portfolioCategories = [
  "All",
  "Presentation Design",
  "Canva Graphics",
  "Research Projects",
  "Excel Dashboards",
  "Google Sheets",
  "Document Formatting",
  "Social Media Designs"
] as const;

export const portfolioProjects = [
  {
    title: "Series A Investor Deck",
    category: "Presentation Design",
    description: "18-slide fundraising deck for an agri-tech startup, rebuilt for clarity and investor flow.",
    tech: ["PowerPoint", "Canva", "Brand Kit"],
    image: "/portfolio/presentation-1.jpg"
  },
  {
    title: "University Thesis Defense",
    category: "Presentation Design",
    description: "Academic defense slides with data visualizations simplified for a non-specialist committee.",
    tech: ["PowerPoint", "Excel Charts"],
    image: "/portfolio/presentation-2.jpg"
  },
  {
    title: "NGO Social Campaign Kit",
    category: "Canva Graphics",
    description: "30-post Instagram and Facebook kit for a rural education awareness campaign.",
    tech: ["Canva", "Brand Colors"],
    image: "/portfolio/canva-1.jpg"
  },
  {
    title: "Product Launch Banner Set",
    category: "Canva Graphics",
    description: "Web banners and email headers for a small business product launch.",
    tech: ["Canva", "Figma Export"],
    image: "/portfolio/canva-2.jpg"
  },
  {
    title: "Farmer Survey Analysis",
    category: "Research Projects",
    description: "SPSS-coded survey of 240 respondents with descriptive statistics and summary report.",
    tech: ["SPSS", "Excel", "Word"],
    image: "/portfolio/research-1.jpg"
  },
  {
    title: "Literature Review Compilation",
    category: "Research Projects",
    description: "Structured literature review across 40+ sources for a graduate research proposal.",
    tech: ["Google Docs", "Zotero"],
    image: "/portfolio/research-2.jpg"
  },
  {
    title: "Sales Performance Dashboard",
    category: "Excel Dashboards",
    description: "Interactive Excel dashboard tracking monthly sales, regions, and rep performance.",
    tech: ["Excel", "Pivot Tables", "Power Query"],
    image: "/portfolio/excel-1.jpg"
  },
  {
    title: "Household Budget Tracker",
    category: "Excel Dashboards",
    description: "Automated shared-expense tracker with formulas for eight housemates.",
    tech: ["Excel", "Conditional Formatting"],
    image: "/portfolio/excel-2.jpg"
  },
  {
    title: "Team Task & OKR Sheet",
    category: "Google Sheets",
    description: "Google Sheets OKR tracker with automated status colors and progress bars.",
    tech: ["Google Sheets", "Apps Script"],
    image: "/portfolio/sheets-1.jpg"
  },
  {
    title: "Client Onboarding Tracker",
    category: "Google Sheets",
    description: "Shared onboarding pipeline sheet with form-linked responses for a small agency.",
    tech: ["Google Sheets", "Google Forms"],
    image: "/portfolio/sheets-2.jpg"
  },
  {
    title: "Research Manuscript Formatting",
    category: "Document Formatting",
    description: "40-page manuscript reformatted to journal style with citations and table of contents.",
    tech: ["Word", "Zotero", "APA Style"],
    image: "/portfolio/doc-1.jpg"
  },
  {
    title: "Company Policy Handbook",
    category: "Document Formatting",
    description: "Employee handbook redesigned with consistent headers, numbering, and branding.",
    tech: ["Word", "Style Guide"],
    image: "/portfolio/doc-2.jpg"
  },
  {
    title: "Founder Personal Brand Kit",
    category: "Social Media Designs",
    description: "LinkedIn carousel templates and post covers for a startup founder's personal brand.",
    tech: ["Canva", "LinkedIn"],
    image: "/portfolio/social-1.jpg"
  },
  {
    title: "Monthly Content Calendar",
    category: "Social Media Designs",
    description: "30-day content calendar with matching templates for a boutique agency client.",
    tech: ["Canva", "Notion"],
    image: "/portfolio/social-2.jpg"
  }
];

export const skills = [
  { name: "Canva", level: 96 },
  { name: "Photoshop", level: 78 },
  { name: "Illustrator", level: 65 },
  { name: "PowerPoint", level: 95 },
  { name: "Word", level: 92 },
  { name: "Excel", level: 88 },
  { name: "Google Docs", level: 94 },
  { name: "Google Sheets", level: 90 },
  { name: "Google Slides", level: 93 },
  { name: "SPSS", level: 80 },
  { name: "AI Tools", level: 90 },
  { name: "ChatGPT", level: 92 },
  { name: "Gemini", level: 85 },
  { name: "Claude", level: 88 },
  { name: "Perplexity", level: 84 },
  { name: "Internet Research", level: 93 },
  { name: "Data Entry", level: 95 },
  { name: "Document Formatting", level: 91 },
  { name: "Presentation Design", level: 96 }
];

export const experience = [
  {
    type: "education",
    title: "B.Sc. in Agriculture",
    org: "IUBAT — College of Agricultural Sciences",
    period: "2023 — Present",
    description:
      "Studying agricultural sciences while building digital tools and design skills alongside coursework."
  },
  {
    type: "work",
    title: "Freelance Digital Services",
    org: "Self-employed",
    period: "2022 — Present",
    description:
      "Delivering AI-assisted virtual assistance, presentation design, and document support to international clients."
  },
  {
    type: "work",
    title: "Research Assistance",
    org: "Independent & academic projects",
    period: "2022 — Present",
    description:
      "Supporting researchers and students with literature reviews, data coding in SPSS, and summary reports."
  },
  {
    type: "work",
    title: "Presentation Design",
    org: "Freelance clients",
    period: "2021 — Present",
    description:
      "Designing pitch decks, academic slides, and business presentations that communicate clearly under time pressure."
  },
  {
    type: "work",
    title: "Social Media Design",
    org: "Small businesses & NGOs",
    period: "2021 — Present",
    description:
      "Building on-brand Canva templates and content calendars to keep client feeds consistent and on schedule."
  }
];

export const testimonials = [
  {
    name: "Sarah Whitfield",
    role: "Founder, GreenLeaf Consulting",
    quote:
      "Mizanur turned a messy 40-slide draft into a pitch deck our investors actually complimented. Fast turnaround, zero hand-holding needed.",
    avatar: "/testimonials/avatar-1.jpg"
  },
  {
    name: "Daniel Osei",
    role: "PhD Candidate, University of Ghana",
    quote:
      "The SPSS coding and summary tables saved me two weeks of work. Everything was clean, labeled, and ready for my committee.",
    avatar: "/testimonials/avatar-2.jpg"
  },
  {
    name: "Priya Nair",
    role: "Operations Lead, Bloom NGO",
    quote:
      "Our social content finally looks like one brand instead of five. He set up templates our whole team can reuse.",
    avatar: "/testimonials/avatar-3.jpg"
  },
  {
    name: "Marcus Feld",
    role: "Small Business Owner",
    quote:
      "Reliable, responsive, and genuinely good with Excel. My sales dashboard now updates itself every week.",
    avatar: "/testimonials/avatar-4.jpg"
  }
];

export const faqs = [
  {
    question: "Why should I hire you?",
    answer:
      "You get a single point of contact who combines AI-assisted research, presentation design, and document support, so you are not managing three different freelancers for one project."
  },
  {
    question: "How quickly do you respond?",
    answer:
      "I reply within 2-4 hours on weekdays and within 24 hours on weekends. Urgent projects can be flagged for a faster first response."
  },
  {
    question: "Do you offer revisions?",
    answer:
      "Yes. Every package includes at least two rounds of revisions so the final file matches what you had in mind."
  },
  {
    question: "Can you work with international clients?",
    answer:
      "Yes. I regularly work across US, UK, EU, and Gulf time zones and communicate in clear written English throughout the project."
  },
  {
    question: "Can you create custom packages?",
    answer:
      "Yes. If your project mixes services, for example research plus a final presentation, I will scope a single custom package with one combined price."
  }
];

export const budgetRanges = [
  "Under $50",
  "$50 - $150",
  "$150 - $500",
  "$500 - $1,000",
  "$1,000+"
];

export const serviceOptions = services.map((s) => s.title);
