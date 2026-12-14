import {
  Atom,
  Braces,
  BriefcaseBusiness,
  CircuitBoard,
  Code2,
  Cpu,
  Database,
  FileStack,
  Fingerprint,
  KeyRound,
  Layers2,
  LayoutGrid,
  Mail,
  Palette,
  QrCode,
  Radio,
  Send,
} from "lucide-react";
import {
  SiFacebook,
  SiGithub,
  SiInstagram,
} from "@icons-pack/react-simple-icons";

export const navigation = [
  { label: "Tentang", href: "#about" },
  { label: "Proyek", href: "#projects" },
  { label: "Sertifikat", href: "#certificates" },
  { label: "Toolkit", href: "#toolkit" },
  { label: "Kontak", href: "#contact" },
];

export const projects = [
  {
    number: "01",
    category: "Tugas akhir · Aplikasi web",
    title: "CAZHSECURE",
    subtitle: "Sistem verifikasi e-sertifikat berbasis kriptografi",
    description:
      "Sistem informasi terpusat untuk menerbitkan, mengelola, dan memverifikasi keaslian e-sertifikat. Tanda tangan digital RSA 2048-bit dan hashing SHA3-512 membantu mendeteksi perubahan pada dokumen PDF.",
    cover: {
      src: "/images/cazhsecure-1.png",
      alt: "Dashboard admin CAZHSECURE dengan statistik e-sertifikat dan status kriptografi",
      caption: "Dashboard admin CAZHSECURE",
      fit: "contain",
    },
    verificationScreenshots: [
      {
        src: "/images/cazhsecure-7.png",
        alt: "CAZHSECURE menyatakan dokumen sertifikat asli valid",
        label: "Dokumen asli · valid",
      },
      {
        src: "/images/cazhsecure-8.png",
        alt: "CAZHSECURE mendeteksi dokumen sertifikat yang telah dimanipulasi",
        label: "Dokumen diubah · ditolak",
      },
    ],
    stack: [
      "Laravel 12",
      "PHP 8.2",
      "MySQL",
      "Tailwind CSS",
      "Chart.js",
      "SweetAlert2",
      "phpseclib3",
      "FPDI",
      "SimpleSoftwareIO/QrCode",
    ],
    results: [
      { value: "100%", label: "akurasi verifikasi · 20 dokumen" },
      { value: "0,216 dtk", label: "rata-rata penandatanganan" },
      { value: "51,56%", label: "sensitivitas hash" },
    ],
    resultsTitle: "Hasil pengujian skripsi",
    repository: "https://github.com/HanifRoi/sertifikat-secure",
  },
  {
    number: "02",
    category: "Capstone · Kelompok 6",
    title: "Smart Trash Bin IoT",
    subtitle: "Tempat sampah pintar dengan pemilahan otomatis",
    description:
      "Prototipe berbasis ESP32 yang memilah sampah logam dan non-logam secara otomatis. Sensor ultrasonik memantau kapasitas kompartemen; status dikirim ke Blynk dan peringatan Telegram dikirim saat tong mencapai 90%.",
    cover: {
      src: "/images/smart-trash-bin.jpeg",
      alt: "Prototipe Smart Trash Bin dengan kompartemen pemilah sampah logam dan non-logam",
      caption: "Prototipe pemilah sampah otomatis",
      fit: "cover",
    },
    verificationScreenshots: [],
    stack: [
      "ESP32",
      "C++",
      "Arduino IDE",
      "Blynk",
      "Telegram Bot API",
      "Sensor IR",
      "Proximity induktif",
      "HC-SR04",
      "Servo SG90",
      "LCD 16×2 I2C",
    ],
    results: [
      { value: "13", label: "jenis objek diuji" },
      { value: "90%", label: "ambang notifikasi penuh" },
    ],
    resultsTitle: "Pengujian sistem",
    repository: "https://github.com/HanifRoi/IOT-PemilahDanNotifSampah",
  },
  {
    number: "03",
    category: "WordPress · Website sekolah",
    title: "SD Muhammadiyah Al Kautsar",
    subtitle: "Profil sekolah dan informasi penerimaan siswa",
    description:
      "Website SD Muhammadiyah Al Kautsar Sruweng untuk mengenalkan profil dan kegiatan sekolah, membantu calon keluarga menemukan informasi SPMB, serta mengikuti kabar prestasi dan karya siswa.",
    cover: {
      src: "/images/sd-muhammadiyah-al-kautsar.png",
      alt: "Logo SD Muhammadiyah Al Kautsar",
      caption: "Identitas SD Muhammadiyah Al Kautsar",
      fit: "contain",
      surface: "bg-[#f5f7ed]",
    },
    verificationScreenshots: [],
    stack: ["WordPress"],
    stackTitle: "Platform",
    results: [
      { value: "SPMB", label: "informasi penerimaan siswa baru" },
      { value: "Berita", label: "prestasi, karya, dan kegiatan siswa" },
    ],
    resultsTitle: "Konten utama",
    repository: "https://sdmalkautsar.sch.id/",
    actionLabel: "Kunjungi website",
  },
  {
    number: "04",
    category: "WordPress · Portal perjalanan",
    title: "TitikJalan",
    subtitle: "Cerita destinasi, kuliner, dan perjalanan",
    description:
      "Portal perjalanan yang menyajikan artikel destinasi wisata dan kuliner, dari rekomendasi tempat hingga ulasan perjalanan. Situs juga menyediakan halaman booking dan kontak untuk pengunjung.",
    cover: {
      src: "/images/titikjalan-menganti.jpg",
      alt: "Pemandangan pantai dan jalur tebing di Pantai Menganti, Kebumen",
      caption: "Destinasi pilihan · Pantai Menganti",
      fit: "cover",
      surface: "bg-[#e9eef0]",
    },
    verificationScreenshots: [],
    stack: ["WordPress"],
    stackTitle: "Platform",
    results: [
      { value: "Wisata", label: "destinasi dan ulasan perjalanan" },
      { value: "Kuliner", label: "cerita dan rekomendasi kuliner" },
    ],
    resultsTitle: "Ruang eksplorasi",
    repository: "https://titikjalan.com/",
    actionLabel: "Kunjungi website",
  },
];

export const certificates = [
  {
    year: "2026",
    type: "Kursus SQL",
    title: "SQL 101: Belajar SQL dari Nol",
    issuer: "Ngulik Data",
    date: "Desember 2026",
    file: "sql-101-certificate_Hanif_Roihan.png",
    verificationUrl: "https://ngulikdata.com/certificates/5VhGeNJQOcho",
  },
  {
    year: "2026",
    type: "Kelas pengembangan web dengan AI",
    title: "Free Class Website Development with AI",
    issuer: "Special Skill Indonesia",
    date: "Desember 2026",
    file: "Sertifikat-Website Development with AI - Hanif Roihan.png",
  },
  {
    year: "2026",
    type: "Coding camp · Software Engineering",
    title: "Coding Camp Software Engineering",
    issuer: "RevoU",
    date: "Desember 2026",
    file: "CCSE_roi.hanifroihan@gmail.com_CCSE-301126-01-1-00033.pdf",
  },
  {
    year: "2026",
    type: "Hak Kekayaan Intelektual",
    title: "Aplikasi Deteksi & Keamanan Tanda Tangan Digital E-Sertifikat",
    issuer: "Kemenkumham RI",
    date: "Agustus 2026",
    file: "SuratCiptaan_EC002026140850.pdf",
  },
  {
    year: "2026",
    type: "Kursus profesional · 36,5 jam",
    title: "Laravel: Pemula sampai Mahir",
    issuer: "Programmer Zaman Now",
    date: "November 2026",
    file: "Sertifikat-Udemy-Laravel.pdf",
  },
  {
    year: "2026",
    type: "Kursus profesional · 10,5 jam",
    title: "React.js: Pemula sampai Mahir",
    issuer: "Programmer Zaman Now",
    date: "November 2026",
    file: "Sertifikat-Udemy-ReactJs.pdf",
  },
  {
    year: "2026",
    type: "Bootcamp",
    title: "Python Fundamentals: Your First Step Into Machine Learning",
    issuer: "Aksademy · Aksara Teknologi Mandiri",
    date: "November 2026",
    file: "HanifRoihan-sertifikat-AKS-26A0NF.pdf",
  },
  {
    year: "2026",
    type: "Konferensi · Presenter",
    title: "2nd National Conference on Informatics Education (NACIE)",
    issuer: "Universitas Trunodjoyo Madura",
    date: "September 2026",
    file: "HanifRoihan_Presenter_2ndNACIE.png",
  },
  {
    year: "2025–26",
    type: "Pengalaman profesional · Magang",
    title: "Web Developer Intern",
    issuer: "CAZH ACADEMY",
    date: "September 2025 – Februari 2026",
    file: "HanifRoihan_MAGANG.pdf",
  },
  {
    year: "2025",
    type: "Capstone project",
    title: "Peserta Capstone Project · EXPO CODEX",
    issuer: "Universitas Putra Bangsa",
    date: "2025",
    file: "Sertifikat-Peserta-EXPO-CODEX-HanifRoihan.pdf",
  },
  {
    year: "2024",
    type: "Kuliah umum",
    title: "Digital Marketing",
    issuer: "Universitas Kristen Maranatha & Andi Academy",
    date: "Januari 2024",
    file: "HanifRoihan_Digital_Marketing.pdf",
  },
  {
    year: "2023",
    type: "Kuliah umum",
    title: "Analisa dan Visualisasi Data Menggunakan Tableau",
    issuer: "Universitas Putra Bangsa",
    date: "Januari 2023",
    file: "Sertifikat-Tableau-HanifRoihan.pdf",
  },
];

export const certificateUrl = (file) =>
  `https://github.com/HanifRoi/my-certificates/blob/main/sertifikat/${encodeURIComponent(file)}`;

export const toolGroups = [
  {
    category: "Pengembangan web",
    tools: ["React", "Tailwind CSS", "Laravel", "PHP", "WordPress"],
  },
  {
    category: "Data & database",
    tools: ["MySQL"],
  },
  {
    category: "IoT & perangkat",
    tools: ["C++", "ESP32", "Arduino IDE", "Blynk", "Telegram Bot API"],
  },
  {
    category: "Keamanan & dokumen",
    tools: ["RSA 2048-bit", "SHA3-512", "FPDI", "QR Code"],
  },
];

export const socialLinks = [
  {
    label: "GitHub",
    detail: "HanifRoi",
    href: "https://github.com/HanifRoi/",
    icon: SiGithub,
  },
  {
    label: "LinkedIn",
    detail: "Hanif Roihan",
    href: "https://www.linkedin.com/in/hanif-roihan-30756437a/",
    icon: BriefcaseBusiness,
  },
  {
    label: "Instagram",
    detail: "@roi.hanifroihan",
    href: "https://www.instagram.com/roi.hanifroihan/",
    icon: SiInstagram,
  },
  {
    label: "Facebook",
    detail: "Hanif Roihan",
    href: "https://www.facebook.com/hanifroihannn/",
    icon: SiFacebook,
  },
  {
    label: "Email",
    detail: "roi.hanifroihan@gmail.com",
    href: "mailto:roi.hanifroihan@gmail.com",
    external: false,
    icon: Mail,
  },
];

export const toolIcons = {
  React: Atom,
  "Tailwind CSS": Palette,
  Laravel: Layers2,
  PHP: Braces,
  WordPress: LayoutGrid,
  MySQL: Database,
  "C++": Code2,
  ESP32: Cpu,
  "Arduino IDE": CircuitBoard,
  Blynk: Radio,
  "Telegram Bot API": Send,
  "RSA 2048-bit": KeyRound,
  "SHA3-512": Fingerprint,
  FPDI: FileStack,
  "QR Code": QrCode,
};

export const actionLinkClass =
  "items-center justify-center gap-3 border border-ink font-bold text-ink shadow-[2px_2px_0_0_#18201d] transition duration-200 hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt";

export const actionLinkVariants = {
  paper: "bg-paper hover:bg-signal",
  cobalt: "bg-cobalt text-white hover:bg-signal hover:text-ink",
  signal: "bg-signal hover:bg-cobalt hover:text-white",
};
