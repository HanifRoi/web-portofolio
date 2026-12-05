import { actionLinkClass, actionLinkVariants } from "../data/portfolioData";
import { useLanguage } from "../context/LanguageContext";

function Hero() {
  const { copy } = useLanguage();
  const text = copy?.hero;

  return (
    <section
      className="mx-auto grid min-h-[min(760px,calc(100svh-80px))] w-full max-w-7xl items-center gap-12 px-6 pb-20 pt-10 sm:px-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16 lg:px-16 lg:pb-28 lg:pt-4"
      id="home"
    >
      <div className="relative z-10">
        <p className="mb-7 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.14em] text-muted">
          <span className="h-2 w-2 rounded-full bg-cobalt" />
          {text?.role ?? "Fresh graduate ilmu komputer"}
        </p>
        <h1 className="max-w-3xl font-display leading-[0.98]">
          <span className="block text-4xl font-medium text-muted sm:text-5xl lg:text-6xl">
            {text?.greeting ?? "Hai, saya"}
          </span>
          <span className="mt-2 block text-5xl font-bold text-ink sm:text-6xl lg:text-7xl">
            Hanif Roihan.
          </span>
        </h1>
        <p className="mt-8 max-w-xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
          {text?.intro ?? (
            <>
              Saya tertarik mengubah ide menjadi produk digital yang berguna, mudah
              dipahami, dan dibuat dengan perhatian pada detail.
            </>
          )}
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-4">
          <a
            className={`inline-flex ${actionLinkClass} ${actionLinkVariants.paper} min-h-12 px-5 text-sm`}
            href="#projects"
          >
            {text?.explore ?? "Jelajahi Proyek"} <span aria-hidden="true">↘</span>
          </a>
          <a
            className={`hidden ${actionLinkClass} ${actionLinkVariants.cobalt} min-h-12 px-5 text-sm sm:inline-flex`}
            href="#contact"
          >
            {text?.contact ?? "Hubungi saya"} <span aria-hidden="true">↗</span>
          </a>
          <a
            className={`inline-flex ${actionLinkClass} ${actionLinkVariants.signal} min-h-12 px-5 text-sm`}
            download="CV_Hanif_Roihan.pdf"
            href="/CV_Hanif_Roihan.pdf"
          >
            {text?.download ?? "Unduh CV"}
            <span aria-hidden="true" className="font-mono text-base">
              ↓
            </span>
          </a>
        </div>
        <div className="mt-14 flex items-center gap-4 border-t border-line pt-5 text-xs font-semibold uppercase tracking-widest text-muted sm:mt-20">
          <span className="text-ink">01</span>
          <span className="h-px w-10 bg-line" />
          <span>{text?.portfolio ?? "Portofolio · 2026"}</span>
        </div>
      </div>

      <figure className="overflow-hidden border border-line bg-white">
        <img
          alt={text?.portraitAlt ?? "Hanif Roihan berdiri dengan tangan terlipat"}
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
  );
}

export default Hero;
