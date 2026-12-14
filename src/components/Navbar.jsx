import {
  navigation,
  actionLinkClass,
  actionLinkVariants,
} from "../data/portfolioData";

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
  const sectionLinks = navigation.filter((item) => item.href !== "#contact");

  return (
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
          {sectionLinks.map((item) => (
            <NavigationLink
              activeSection={activeSection}
              item={item}
              key={item.href}
            />
          ))}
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
