import { useEffect, useState } from "react";
import {
  Atom,
  Braces,
  CircuitBoard,
  Code2,
  Cpu,
  Database,
  BriefcaseBusiness,
  Fingerprint,
  KeyRound,
  Layers2,
  LayoutGrid,
  Mail,
  Palette,
  QrCode,
  Radio,
  Send,
  FileStack,
  Wrench,
} from "lucide-react";
import {
  SiFacebook,
  SiGithub,
  SiInstagram,
} from "@icons-pack/react-simple-icons";

const navigation = [
  { label: "Tentang", href: "#about" },
  { label: "Proyek", href: "#projects" },
  { label: "Sertifikat", href: "#certificates" },
  { label: "Toolkit", href: "#toolkit" },
  { label: "Kontak", href: "#contact" },
];

const projects = [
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

const certificates = [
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

const certificateUrl = (file) =>
  `https://github.com/HanifRoi/my-certificates/blob/main/sertifikat/${file}`;

const toolGroups = [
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

const socialLinks = [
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

const toolIcons = {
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

const actionLinkClass =
  "items-center justify-center gap-3 border border-ink font-bold text-ink shadow-[2px_2px_0_0_#18201d] transition duration-200 hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt";

const actionLinkVariants = {
  paper: "bg-paper hover:bg-signal",
  cobalt: "bg-cobalt text-white hover:bg-signal hover:text-ink",
  signal: "bg-signal hover:bg-cobalt hover:text-white",
};

function App() {
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const sections = navigation
      .map((item) => document.querySelector(item.href))
      .filter(Boolean);

    const updateActiveSection = () => {
      const marker = window.innerHeight * 0.32;
      const currentSection = sections.reduce((activeId, section) => {
        return section.getBoundingClientRect().top <= marker
          ? section.id
          : activeId;
      }, "");

      setActiveSection((previousSection) =>
        previousSection === currentSection ? previousSection : currentSection,
      );
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  return (
    <div className="overflow-x-clip">
      <header className="sticky top-0 z-50 border-b border-line bg-paper/95 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-5 px-6 py-4 sm:px-10 lg:px-16">
          <a
            className="shrink-0 font-display text-sm font-bold uppercase tracking-[0.12em] text-ink"
            href="#home"
            aria-label="Kembali ke beranda"
          >
            HANIF ROIHAN<span className="text-cobalt">.</span>
          </a>
          <nav
            aria-label="Navigasi utama"
            className="hidden items-center gap-5 lg:flex xl:gap-8"
          >
            {navigation
              .filter((item) => item.href !== "#contact")
              .map((item) => {
                const isActive = activeSection === item.href.slice(1);

                return (
                  <a
                    aria-current={isActive ? "location" : undefined}
                    className={`group relative py-2 text-sm font-semibold transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:transition-transform after:content-[''] ${isActive ? "text-ink after:scale-x-100 after:bg-cobalt" : "text-muted after:scale-x-0 after:bg-ink hover:text-ink hover:after:scale-x-100"}`}
                    href={item.href}
                    key={item.href}
                  >
                    {item.label}
                  </a>
                );
              })}
          </nav>
          <a
            aria-current={activeSection === "contact" ? "location" : undefined}
            className={`inline-flex ${actionLinkClass} ${actionLinkVariants.cobalt} min-h-10 shrink-0 px-3 text-xs lg:min-h-12 lg:px-5 lg:text-sm`}
            href="#contact"
          >
            Hubungi saya <span aria-hidden="true">↗</span>
          </a>
        </div>
        <nav
          aria-label="Navigasi ringkas"
          className="border-t border-line/80 lg:hidden"
        >
          <div className="mx-auto flex w-full max-w-7xl gap-6 overflow-x-auto px-6 py-2.5 sm:px-10 scrollbar-none">
            {navigation
              .filter((item) => item.href !== "#contact")
              .map((item) => {
                const isActive = activeSection === item.href.slice(1);

                return (
                  <a
                    aria-current={isActive ? "location" : undefined}
                    className={`group relative shrink-0 py-2 text-xs font-semibold transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:transition-transform after:content-[''] ${isActive ? "text-ink after:scale-x-100 after:bg-cobalt" : "text-muted after:scale-x-0 after:bg-ink hover:text-ink hover:after:scale-x-100"}`}
                    href={item.href}
                    key={item.href}
                  >
                    {item.label}
                  </a>
                );
              })}
          </div>
        </nav>
      </header>

      <main>
        <section
          className="mx-auto grid min-h-[min(760px,calc(100svh-80px))] w-full max-w-7xl items-center gap-12 px-6 pb-20 pt-10 sm:px-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16 lg:px-16 lg:pb-28 lg:pt-4"
          id="home"
        >
          <div className="relative z-10">
            <p className="mb-7 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.14em] text-muted">
              <span className="h-2 w-2 rounded-full bg-cobalt" />
              Fresh graduate ilmu komputer
            </p>
            <h1 className="max-w-3xl font-display leading-[0.98]">
              <span className="block text-4xl font-medium text-muted sm:text-5xl lg:text-6xl">
                Hai, saya
              </span>
              <span className="mt-2 block text-5xl font-bold text-ink sm:text-6xl lg:text-7xl">
                Hanif Roihan.
              </span>
            </h1>
            <p className="mt-8 max-w-xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
              Saya tertarik mengubah ide menjadi produk digital yang berguna,
              mudah dipahami, dan dibuat dengan perhatian pada detail.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                className={`inline-flex ${actionLinkClass} ${actionLinkVariants.paper} min-h-12 px-5 text-sm`}
                href="#projects"
              >
                Jelajahi Proyek <span aria-hidden="true">↘</span>
              </a>
              <a
                className={`hidden ${actionLinkClass} ${actionLinkVariants.cobalt} min-h-12 px-5 text-sm sm:inline-flex`}
                href="#contact"
              >
                Hubungi saya <span aria-hidden="true">↗</span>
              </a>
              <a
                className={`inline-flex ${actionLinkClass} ${actionLinkVariants.signal} min-h-12 px-5 text-sm`}
                download="CV_Hanif_Roihan.pdf"
                href="/CV_Hanif_Roihan.pdf"
              >
                Unduh CV
                <span aria-hidden="true" className="font-mono text-base">
                  ↓
                </span>
              </a>
            </div>
            <div className="mt-14 flex items-center gap-4 border-t border-line pt-5 text-xs font-semibold uppercase tracking-widest text-muted sm:mt-20">
              <span className="text-ink">01</span>
              <span className="h-px w-10 bg-line" />
              <span>Portofolio · 2026</span>
            </div>
          </div>

          <figure className="overflow-hidden border border-line bg-white">
            <img
              alt="Hanif Roihan berdiri dengan tangan terlipat"
              className="aspect-4/5 w-full object-cover object-center"
              fetchPriority="high"
              height="650"
              src="/images/hanif-roihan.png"
              width="823"
            />
            <figcaption className="flex items-center justify-between gap-4 border-t border-line px-4 py-3 text-xs font-semibold text-muted sm:px-5">
              <span>Hanif Roihan</span>
              <span className="font-mono uppercase tracking-[0.08em]">
                Web Developer · 2026
              </span>
            </figcaption>
          </figure>
        </section>

        <section className="border-y border-line bg-white/50" id="about">
          <div className="mx-auto grid w-full max-w-7xl gap-6 px-6 py-16 sm:px-10 sm:py-20 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16 lg:px-16 lg:py-24">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-cobalt">
              Sedikit tentang saya
            </p>
            <div>
              <h2 className="max-w-3xl font-display text-3xl font-medium leading-tight text-ink sm:text-4xl">
                Rasa ingin tahu membawa saya dari baris kode ke solusi yang
                benar-benar dipakai orang.
              </h2>
              <p className="mt-6 max-w-2xl text-base leading-7 text-muted">
                Selama kuliah dan mengerjakan proyek, saya belajar mengurai
                masalah, menguji ide, dan bekerja bersama tim. Saya senang
                memperluas kemampuan dari fondasi ilmu komputer hingga produk
                yang dekat dengan kebutuhan penggunanya.
              </p>
            </div>
          </div>
        </section>

        <section
          className="mx-auto w-full max-w-7xl px-6 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-24"
          id="projects"
        >
          <div className="mb-10 flex flex-col gap-5 border-b border-line pb-7 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.14em] text-cobalt">
                02 / Karya pilihan
              </p>
              <h2 className="font-display text-4xl font-medium leading-tight text-ink sm:text-5xl">
                Dari ide, menjadi sesuatu.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-muted sm:text-base">
              Proyek pilihan yang menunjukkan cara saya berpikir, membangun, dan
              belajar.
            </p>
          </div>

          <div className="divide-y-2 divide-ink/25">
            {projects.map((project) => (
              <article
                className="min-w-0 py-10 first:pt-0 last:pb-0 sm:py-14"
                key={project.number}
              >
                <div className="grid gap-8 lg:grid-cols-[1.12fr_0.88fr] lg:gap-12">
                  <div className="min-w-0">
                    <figure className="overflow-hidden border border-line bg-[#eef0f4]">
                      <img
                        alt={project.cover.alt}
                        className={`w-full ${project.cover.fit === "cover" ? "aspect-[1.4] object-cover object-center sm:aspect-[1.65]" : "aspect-[1.65] object-contain"}`}
                        loading="lazy"
                        src={project.cover.src}
                      />
                      <figcaption className="flex items-center justify-between gap-4 border-t border-line bg-white px-4 py-3 text-xs font-medium text-muted sm:px-5">
                        <span>{project.cover.caption}</span>
                        <span className="font-mono">
                          01 / 0{project.verificationScreenshots.length + 1}
                        </span>
                      </figcaption>
                    </figure>

                    {project.verificationScreenshots.length > 0 && (
                      <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4">
                        {project.verificationScreenshots.map(
                          (screenshot, index) => (
                            <figure className="min-w-0" key={screenshot.src}>
                              <div className="overflow-hidden border border-line bg-white">
                                <img
                                  alt={screenshot.alt}
                                  className="aspect-[1.5] w-full object-cover object-top"
                                  loading="lazy"
                                  src={screenshot.src}
                                />
                              </div>
                              <figcaption className="mt-2 flex items-center justify-between gap-2 text-[10px] font-semibold text-muted sm:text-xs">
                                <span>{screenshot.label}</span>
                                <span className="font-mono">
                                  0{index + 2} / 03
                                </span>
                              </figcaption>
                            </figure>
                          ),
                        )}
                      </div>
                    )}
                  </div>

                  <div className="flex min-w-0 flex-col">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <p className="text-xs font-bold uppercase tracking-[0.12em] text-cobalt">
                        {project.category}
                      </p>
                      <span className="font-mono text-xs text-muted">
                        {project.number} / 0{projects.length}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-4xl font-semibold leading-none text-ink sm:text-5xl">
                      {project.title}
                    </h3>
                    <p className="mt-3 font-display text-lg font-medium leading-snug text-muted sm:text-xl">
                      {project.subtitle}
                    </p>
                    <p className="mt-6 text-sm leading-7 text-muted sm:text-base">
                      {project.description}
                    </p>

                    <div className="mt-7 border-t border-line pt-5">
                      <p className="mb-4 text-xs font-bold uppercase tracking-[0.12em] text-ink">
                        {project.resultsTitle}
                      </p>
                      <div className="grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                        {project.results.map((result) => (
                          <div className="min-w-0" key={result.label}>
                            <p className="font-display text-2xl font-semibold text-ink sm:text-3xl">
                              {result.value}
                            </p>
                            <p className="mt-1 text-[11px] leading-5 text-muted sm:text-xs">
                              {result.label}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-7 border-t border-line pt-5">
                      <p className="mb-3 text-xs font-bold uppercase tracking-[0.12em] text-ink">
                        {project.stackTitle || "Teknologi"}
                      </p>
                      <ul className="flex flex-wrap gap-2">
                        {project.stack.map((technology) => (
                          <li
                            className="border border-line bg-white px-2.5 py-1.5 text-xs font-medium text-muted"
                            key={technology}
                          >
                            {technology}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <a
                      className={`inline-flex ${actionLinkClass} ${actionLinkVariants.paper} mt-7 min-h-12 w-fit px-5 text-sm`}
                      href={project.repository}
                      rel="noreferrer"
                      target="_blank"
                    >
                      {project.actionLabel || "Lihat repository"} <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="border-y border-line bg-white/50" id="certificates">
          <div className="mx-auto grid w-full max-w-7xl gap-10 px-6 py-16 sm:px-10 sm:py-20 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16 lg:px-16 lg:py-24">
            <div className="lg:sticky lg:top-10 lg:self-start">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.14em] text-cobalt">
                03 / Sertifikat & pengakuan
              </p>
              <h2 className="max-w-md font-display text-4xl font-medium leading-tight text-ink sm:text-5xl">
                Terus belajar. Berani berkarya.
              </h2>
              <p className="mt-5 max-w-sm text-sm leading-6 text-muted sm:text-base sm:leading-7">
                Pilihan kursus, pengalaman, karya ilmiah, dan pencapaian selama
                perjalanan akademik dan profesional saya.
              </p>
              <a
                className={`inline-flex ${actionLinkClass} ${actionLinkVariants.signal} mt-7 min-h-11 px-4 text-sm`}
                href="https://github.com/HanifRoi/my-certificates"
                rel="noreferrer"
                target="_blank"
              >
                Buka arsip sertifikat <span aria-hidden="true">↗</span>
              </a>
            </div>

            <ol className="divide-y divide-line border-y border-line">
              {certificates.map((certificate, index) => (
                <li
                  className="grid gap-3 py-5 sm:grid-cols-[5.5rem_1fr_auto] sm:items-center sm:gap-5 sm:py-6"
                  key={certificate.file}
                >
                  <span className="font-mono text-xs font-medium text-muted">
                    {certificate.year} <span className="text-line">/</span>{" "}
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-cobalt sm:text-xs">
                      {certificate.type}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-semibold leading-snug text-ink sm:text-xl">
                      {certificate.title}
                    </h3>
                    <p className="mt-1 text-xs leading-5 text-muted sm:text-sm">
                      {certificate.issuer} · {certificate.date}
                    </p>
                  </div>
                  <a
                    aria-label={`Lihat dokumen: ${certificate.title}`}
                    className="inline-flex min-h-10 w-fit items-center gap-2 border border-line bg-white px-3 text-xs font-bold text-ink transition-colors hover:border-cobalt hover:bg-cobalt hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt sm:justify-self-end"
                    href={certificateUrl(certificate.file)}
                    rel="noreferrer"
                    target="_blank"
                  >
                    Lihat dokumen <span aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          className="mx-auto grid w-full max-w-7xl gap-12 px-6 py-16 sm:px-10 sm:py-20 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20 lg:px-16 lg:py-24"
          id="toolkit"
        >
          <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.14em] text-cobalt">
              04 / Toolkit
            </p>
            <h2 className="max-w-md font-display text-4xl font-medium leading-tight text-ink sm:text-5xl">
              Alat untuk mewujudkan ide.
            </h2>
            <p className="mt-5 max-w-sm text-sm leading-6 text-muted sm:text-base sm:leading-7">
              Teknologi yang pernah saya gunakan dalam proyek, karya akademik,
              dan proses belajar.
            </p>
          </div>

          <div className="divide-y divide-line border-y border-line">
            {toolGroups.map((group, index) => (
              <div
                className="grid gap-3 py-5 sm:grid-cols-[10rem_1fr] sm:gap-6 sm:py-6"
                key={group.category}
              >
                <p className="flex items-start gap-3 text-xs font-bold uppercase tracking-widest text-muted">
                  <span className="font-mono text-cobalt">
                    0{index + 1}
                  </span>
                  {group.category}
                </p>
                <ul className="flex flex-wrap gap-x-2 gap-y-2">
                  {group.tools.map((tool) => {
                    const ToolIcon = toolIcons[tool] || Wrench;

                    return (
                      <li
                        className="inline-flex items-center gap-2 border border-line bg-white px-3 py-2 text-xs font-semibold text-ink sm:text-sm"
                        key={tool}
                      >
                        <ToolIcon
                          aria-hidden="true"
                          className="text-muted"
                          size={14}
                          strokeWidth={1.8}
                        />
                        {tool}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="border-y border-line bg-ink text-paper" id="contact">
          <div className="mx-auto grid w-full max-w-7xl gap-10 px-6 py-16 sm:px-10 sm:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:px-16 lg:py-24">
            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.14em] text-signal">
                05 / Connect
              </p>
              <h2 className="max-w-md font-display text-4xl font-medium leading-tight sm:text-5xl">
                Ada ide atau peluang menarik?
              </h2>
              <a
                className="mt-7 inline-flex min-h-12 items-center gap-3 border border-signal bg-signal px-5 text-sm font-bold text-ink transition-colors hover:bg-transparent hover:text-signal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
                href="mailto:roi.hanifroihan@gmail.com"
              >
                Kirim email <span aria-hidden="true">↗</span>
              </a>
            </div>

            <nav aria-label="Media sosial dan kontak">
              <ul className="divide-y divide-white/20 border-y border-white/20">
                {socialLinks.map((social, index) => (
                  <li key={social.label}>
                    <a
                      className="group flex min-h-16 items-center justify-between gap-4 py-3 transition-colors hover:text-signal sm:min-h-18"
                      href={social.href}
                      rel={social.external === false ? undefined : "noreferrer"}
                      target={social.external === false ? undefined : "_blank"}
                    >
                      <span className="flex min-w-0 items-center gap-4 sm:gap-6">
                        <span className="font-mono text-xs text-signal">
                          0{index + 1}
                        </span>
                        <social.icon
                          aria-hidden="true"
                          className="shrink-0 text-signal"
                          size={18}
                          strokeWidth={1.8}
                        />
                        <span className="font-display text-lg font-semibold sm:text-xl">
                          {social.label}
                        </span>
                      </span>
                      <span className="flex min-w-0 items-center gap-3 text-right text-xs text-white/60 transition-colors group-hover:text-signal sm:text-sm">
                        <span className="truncate">{social.detail}</span>
                        <span aria-hidden="true" className="shrink-0 text-base">
                          ↗
                        </span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto grid w-full max-w-7xl gap-5 px-6 py-8 sm:grid-cols-[1fr_auto] sm:items-center sm:px-10 lg:px-16">
          <div>
            <p className="font-display text-sm font-semibold text-ink">
              Terbuka untuk peluang kerja dan kolaborasi.
            </p>
            <p className="mt-1 text-xs leading-5 text-muted">
              Untuk membahas posisi, proyek, atau kerja sama, kirim email ke{" "}
              <a
                className="font-semibold text-ink underline decoration-line underline-offset-4 transition-colors hover:decoration-cobalt"
                href="mailto:roi.hanifroihan@gmail.com"
              >
                roi.hanifroihan@gmail.com
              </a>
              .
            </p>
          </div>
          <p className="text-xs text-muted sm:text-right">
            © 2026 Hanif Roihan · Portofolio
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
