export const englishCopy = {
  navigation: {
    about: "About",
    projects: "Projects",
    certificates: "Certificates",
    toolkit: "Toolkit",
    contact: "Contact",
    contactMe: "Get in touch",
    homeLabel: "Back to home",
    mainLabel: "Main navigation",
    compactLabel: "Quick navigation",
    languageLabel: "Choose language",
    switchToEnglish: "Switch language to English",
    switchToIndonesian: "Switch language to Indonesian",
  },
  hero: {
    role: "Computer Science graduate",
    greeting: "Hi, I'm",
    intro:
      "I'm interested in turning ideas into useful, easy-to-understand digital products, built with care for the details.",
    explore: "Explore projects",
    contact: "Get in touch",
    download: "Download CV",
    portfolio: "Portfolio · 2026",
    portraitAlt: "Hanif Roihan standing with his arms folded",
  },
  about: {
    eyebrow: "A little about me",
    heading:
      "Great digital work starts with curiosity and a willingness to keep learning.",
    description:
      "My Computer Science background shaped how I break down problems and learn new technologies. I'm interested in web development, WordPress, and exploring IoT and digital security through academic and independent projects.",
  },
  projectsSection: {
    eyebrow: "Selected work",
    heading: "From idea to something real.",
    description:
      "Selected projects that show how I think, build, and learn.",
    technology: "Technology",
    repository: "View repository",
  },
  projectItems: {
    "01": {
      category: "Thesis · Web application",
      subtitle: "A cryptography-based e-certificate verification system",
      description:
        "A centralized information system for issuing, managing, and verifying e-certificates. RSA 2048-bit digital signatures and SHA3-512 hashing help detect changes to PDF documents.",
      coverAlt:
        "CAZHSECURE admin dashboard with e-certificate statistics and cryptographic status",
      coverCaption: "CAZHSECURE admin dashboard",
      screenshots: [
        { alt: "CAZHSECURE confirms an original certificate is valid", label: "Original document · valid" },
        { alt: "CAZHSECURE detects a manipulated certificate document", label: "Modified document · rejected" },
      ],
      resultsTitle: "Thesis test results",
      resultLabels: [
        "verification accuracy · 20 documents",
        "average signing time",
        "hash sensitivity",
      ],
      resultValues: ["100%", "0.216 s", "51.56%"],
    },
    "02": {
      category: "Capstone · Team of 6",
      subtitle: "A smart bin with automatic waste sorting",
      description:
        "An ESP32-based prototype that automatically sorts metal and non-metal waste. Ultrasonic sensors monitor compartment capacity; status updates are sent to Blynk, with Telegram alerts when a bin reaches 90% capacity.",
      coverAlt:
        "Smart Trash Bin prototype with compartments for sorting metal and non-metal waste",
      coverCaption: "Automatic waste-sorting prototype",
      resultsTitle: "System testing",
      resultLabels: ["object types tested", "full-bin alert threshold"],
    },
    "03": {
      category: "WordPress · School website",
      subtitle: "School profile and admissions information",
      description:
        "A website for SD Muhammadiyah Al Kautsar Sruweng that introduces the school's profile and activities, helps prospective families find admissions information, and shares student achievements and work.",
      coverAlt: "SD Muhammadiyah Al Kautsar logo",
      coverCaption: "SD Muhammadiyah Al Kautsar identity",
      resultsTitle: "Key content",
      resultLabels: ["new student admissions information", "student achievements, work, and activities"],
      stackTitle: "Platform",
      actionLabel: "Visit website",
    },
    "04": {
      category: "WordPress · Travel portal",
      subtitle: "Stories about destinations, food, and travel",
      description:
        "A travel portal featuring destination and food articles, from place recommendations to travel reviews. The site also provides booking and contact pages for visitors.",
      coverAlt: "Coastal view and cliffside trail at Menganti Beach, Kebumen",
      coverCaption: "Featured destination · Menganti Beach",
      resultsTitle: "Explore",
      resultLabels: ["destinations and travel reviews", "food stories and recommendations"],
      stackTitle: "Platform",
      actionLabel: "Visit website",
    },
  },
  certificates: {
    eyebrow: "Certificates & recognition",
    heading: "Keep learning. Dare to create.",
    description:
      "Selected courses, experience, research, and achievements throughout my academic and professional journey.",
    archive: "Browse certificate archive",
    viewDocument: "View document",
    ariaViewDocument: "View document: ",
    types: [
      "Intellectual property rights",
      "Professional course · 36.5 hours",
      "Professional course · 10.5 hours",
      "Bootcamp",
      "Conference · Presenter",
      "Professional experience · Internship",
      "Capstone project",
      "Public lecture",
      "Public lecture",
    ],
    titles: [
      "E-Certificate Digital Signature Detection & Security Application",
      "Laravel: Beginner to Advanced",
      "React.js: Beginner to Advanced",
      "Python Fundamentals: Your First Step Into Machine Learning",
      "2nd National Conference on Informatics Education (NACIE)",
      "Web Developer Intern",
      "Capstone Project Participant · EXPO CODEX",
      "Digital Marketing",
      "Data Analysis and Visualization Using Tableau",
    ],
    dates: [
      "August 2026",
      "November 2026",
      "November 2026",
      "November 2026",
      "September 2026",
      "September 2025 – February 2026",
      "2025",
      "January 2024",
      "January 2023",
    ],
  },
  toolkit: {
    eyebrow: "Toolkit",
    heading: "Tools for bringing ideas to life.",
    description:
      "Technologies I've used in projects, academic work, and the learning process.",
    categories: ["Web development", "Data & databases", "IoT & hardware", "Security & documents"],
  },
  contact: {
    eyebrow: "Connect",
    heading: "Have an idea or an interesting opportunity?",
    sendEmail: "Send an email",
    socialLabel: "Social media and contact",
  },
  footer: {
    open: "Open to job opportunities and collaboration.",
    description: "To discuss a role, project, or collaboration, email ",
    ending: ".",
    copyright: "© 2026 Hanif Roihan · Portfolio",
  },
};
