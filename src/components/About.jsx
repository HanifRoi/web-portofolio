import { useLanguage } from "../context/LanguageContext";

function About() {
  const { copy } = useLanguage();
  const text = copy?.about;

  return (
    <section className="border-y border-line bg-white/50" id="about">
      <div className="mx-auto grid w-full max-w-7xl gap-6 px-6 py-16 sm:px-10 sm:py-20 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16 lg:px-16 lg:py-24">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-cobalt">
          {text?.eyebrow ?? "Sedikit tentang saya"}
        </p>
        <div>
          <h2 className="max-w-3xl font-display text-3xl font-medium leading-tight text-ink sm:text-4xl">
            {text?.heading ?? (
              <>
                Karya digital yang baik berawal dari rasa ingin tahu dan kemauan
                untuk terus belajar.
              </>
            )}
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-7 text-muted">
            {text?.description ?? (
              <>
                Latar belakang Ilmu Komputer membentuk cara saya mengurai masalah
                dan mempelajari teknologi baru. Saya tertarik pada pengembangan web,
                WordPress, serta eksplorasi IoT dan keamanan digital melalui proyek
                akademik maupun mandiri.
              </>
            )}
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;
