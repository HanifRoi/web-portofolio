import {
  actionLinkClass,
  actionLinkVariants,
  certificateUrl,
  certificates,
} from "../data/portfolioData";
import { useLanguage } from "../context/LanguageContext";

function Certificates() {
  const { copy } = useLanguage();
  const text = copy?.certificates;

  return (
    <section className="border-y border-line bg-white/50" id="certificates">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-6 py-16 sm:px-10 sm:py-20 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16 lg:px-16 lg:py-24">
        <div className="lg:sticky lg:top-10 lg:self-start">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.14em] text-cobalt">
            03 / {text?.eyebrow ?? "Sertifikat & pengakuan"}
          </p>
          <h2 className="max-w-md font-display text-4xl font-medium leading-tight text-ink sm:text-5xl">
            {text?.heading ?? "Terus belajar. Berani berkarya."}
          </h2>
          <p className="mt-5 max-w-sm text-sm leading-6 text-muted sm:text-base sm:leading-7">
            {text?.description ??
              "Pilihan kursus, pengalaman, karya ilmiah, dan pencapaian selama perjalanan akademik dan profesional saya."}
          </p>
          <a
            className={`inline-flex ${actionLinkClass} ${actionLinkVariants.signal} mt-7 min-h-11 px-4 text-sm`}
            href="https://github.com/HanifRoi/my-certificates"
            rel="noreferrer"
            target="_blank"
          >
            {text?.archive ?? "Buka arsip sertifikat"}{" "}
            <span aria-hidden="true">↗</span>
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
                  {text?.types?.[index] ?? certificate.type}
                </p>
                <h3 className="mt-1 font-display text-lg font-semibold leading-snug text-ink sm:text-xl">
                  {text?.titles?.[index] ?? certificate.title}
                </h3>
                <p className="mt-1 text-xs leading-5 text-muted sm:text-sm">
                  {certificate.issuer} ·{" "}
                  {text?.dates?.[index] ?? certificate.date}
                </p>
              </div>
              <div className="flex flex-wrap gap-2 sm:justify-self-end">
                <a
                  aria-label={`${text?.ariaViewDocument ?? "Lihat dokumen: "}${text?.titles?.[index] ?? certificate.title}`}
                  className="inline-flex min-h-10 w-fit items-center gap-2 border border-line bg-white px-3 text-xs font-bold text-ink transition-colors hover:border-cobalt hover:bg-cobalt hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt"
                  href={certificateUrl(certificate.file)}
                  rel="noreferrer"
                  target="_blank"
                >
                  {text?.viewDocument ?? "Lihat dokumen"}{" "}
                  <span aria-hidden="true">↗</span>
                </a>
                {certificate.verificationUrl && (
                  <a
                    aria-label={`Verifikasi sertifikat: ${certificate.title}`}
                    className="inline-flex min-h-10 w-fit items-center gap-2 border border-line bg-white px-3 text-xs font-bold text-ink transition-colors hover:border-cobalt hover:bg-cobalt hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt"
                    href={certificate.verificationUrl}
                    rel="noreferrer"
                    target="_blank"
                  >
                    Verifikasi <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default Certificates;
