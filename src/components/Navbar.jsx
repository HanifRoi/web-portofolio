import {
  navigation,
  actionLinkClass,
  actionLinkVariants,
} from "../data/portfolioData";
import { useLanguage } from "../context/LanguageContext";

function NavigationLink({ item, activeSection, compact = false }) {
  const isActive = activeSection === item.href.slice(1);

  return (
    <a
      aria-current={isActive ? "location" : undefined}
      className={`group relative ${compact ? "shrink-0 py-2 text-xs" : "py-2 text-sm"} font-semibold transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:transition-transform after:content-[''] ${isActive ? "text-ink after:scale-x-100 after:bg-cobalt" : "text-muted after:scale-x-0 after:bg-ink hover:text-ink hover:after:scale-x-100"}`}
      href={item.href}
    >
      {item.label}
    </a>
  );
}

function Navbar({ activeSection }) {
  const { language, setLanguage, copy } = useLanguage();
  const text = copy?.navigation;
  const sectionLinks = navigation.filter((item) => item.href !== "#contact");
  const labels = {
    about: text?.about ?? "Tentang",
    projects: text?.projects ?? "Proyek",
    certificates: text?.certificates ?? "Sertifikat",
    toolkit: text?.toolkit ?? "Toolkit",
  };

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/95 backdrop-blur-md">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-[1fr_auto] items-center gap-3 px-6 py-4 sm:px-10 lg:px-16">
        <div className="flex min-w-0 items-center gap-6">
          <a
            className="shrink-0 font-display text-sm font-bold uppercase tracking-[0.12em] text-ink"
            href="#home"
            aria-label={text?.homeLabel ?? "Kembali ke beranda"}
          >
            HANIF ROIHAN<span className="text-cobalt">.</span>
          </a>
          <nav
            aria-label={text?.mainLabel ?? "Navigasi utama"}
            className="hidden items-center gap-5 xl:flex"
          >
            {sectionLinks.map((item) => (
              <NavigationLink
                activeSection={activeSection}
                item={{
                  ...item,
                  label: labels[item.href.slice(1)] ?? item.label,
                }}
                key={item.href}
              />
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-2 justify-self-end">
          <div
            aria-label={text?.languageLabel ?? "Pilih bahasa"}
            className="inline-flex items-center gap-0.5 border border-line bg-white p-0.5"
            role="group"
          >
            {["id", "en"].map((option) => (
              <button
                aria-current={language === option ? "true" : undefined}
                aria-pressed={language === option}
                className={`min-h-8 min-w-9 px-2 text-[10px] font-bold uppercase transition-colors ${language === option ? "bg-cobalt text-white" : "text-muted hover:bg-paper hover:text-ink"}`}
                key={option}
                onClick={() => setLanguage(option)}
                title={
                  option === "en"
                    ? text?.switchToEnglish
                    : text?.switchToIndonesian
                }
                type="button"
              >
                {option}
              </button>
            ))}
          </div>
          <a
            aria-current={activeSection === "contact" ? "location" : undefined}
            className={`${actionLinkClass} ${actionLinkVariants.cobalt} inline-flex min-h-10 shrink-0 px-3 text-xs lg:min-h-12 lg:px-5 lg:text-sm`}
            href="#contact"
          >
            {text?.contactMe ?? "Hubungi saya"}{" "}
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
      <nav
        aria-label={text?.compactLabel ?? "Navigasi ringkas"}
        className="border-t border-line/80 lg:hidden"
      >
        <div className="mx-auto flex w-full max-w-7xl gap-6 overflow-x-auto px-6 py-2.5 sm:px-10 scrollbar-none">
          {sectionLinks.map((item) => (
            <NavigationLink
              activeSection={activeSection}
              item={{
                ...item,
                label: labels[item.href.slice(1)] ?? item.label,
              }}
              compact
              key={item.href}
            />
          ))}
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
