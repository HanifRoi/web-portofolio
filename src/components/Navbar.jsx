import { navigation, actionLinkClass, actionLinkVariants } from "../data/portfolioData";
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
  const labels = copy?.navigation;
  const sectionLinks = navigation
    .filter((item) => item.href !== "#contact")
    .map((item) => ({
      ...item,
      label:
        labels?.[
          { "#about": "about", "#projects": "projects", "#certificates": "certificates", "#toolkit": "toolkit" }[item.href]
        ] ?? item.label,
    }));

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/95 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-1 px-4 py-4 sm:gap-5 sm:px-10 lg:px-16">
        <a
          className="shrink-0 font-display text-xs font-bold uppercase tracking-[0.12em] text-ink sm:text-sm"
          href="#home"
          aria-label={labels?.homeLabel ?? "Kembali ke beranda"}
        >
          HANIF ROIHAN<span className="text-cobalt">.</span>
        </a>
        <nav
          aria-label={labels?.mainLabel ?? "Navigasi utama"}
          className="hidden items-center gap-5 lg:flex xl:gap-8"
        >
          {sectionLinks.map((item) => (
            <NavigationLink
              activeSection={activeSection}
              item={item}
              key={item.href}
            />
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-1 sm:gap-3">
          <div
            aria-label={labels?.languageLabel ?? "Pilih bahasa"}
            className="inline-flex border border-line p-0.5"
            role="group"
          >
            {["id", "en"].map((option) => (
              <button
                aria-label={option === "id" ? "Bahasa Indonesia" : "English"}
                aria-pressed={language === option}
                className={`min-h-8 min-w-8 px-1.5 text-[11px] font-bold uppercase transition-colors ${language === option ? "bg-ink text-paper" : "text-muted hover:text-ink"}`}
                key={option}
                onClick={() => setLanguage(option)}
                type="button"
              >
                {option}
              </button>
            ))}
          </div>
          <a
            aria-label={labels?.contactMe ?? "Hubungi saya"}
            aria-current={activeSection === "contact" ? "location" : undefined}
            className={`inline-flex ${actionLinkClass} ${actionLinkVariants.cobalt} min-h-10 shrink-0 px-2 text-xs sm:px-3 lg:min-h-12 lg:px-5 lg:text-sm`}
            href="#contact"
          >
            <span>{labels?.contactMe ?? "Hubungi saya"}</span>
            <span aria-hidden="true" className="hidden sm:inline">↗</span>
          </a>
        </div>
      </div>
      <nav
        aria-label={labels?.compactLabel ?? "Navigasi ringkas"}
        className="border-t border-line/80 lg:hidden"
      >
        <div className="mx-auto flex w-full max-w-7xl gap-6 overflow-x-auto px-6 py-2.5 sm:px-10 scrollbar-none">
          {sectionLinks.map((item) => (
            <NavigationLink
              activeSection={activeSection}
              compact
              item={item}
              key={item.href}
            />
          ))}
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
