import { useLanguage } from "../context/LanguageContext";

function Footer() {
  const { copy } = useLanguage();
  const text = copy?.footer;

  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid w-full max-w-7xl gap-5 px-6 py-8 sm:grid-cols-[1fr_auto] sm:items-center sm:px-10 lg:px-16">
        <div>
          <p className="font-display text-sm font-semibold text-ink">
            {text?.open ?? "Terbuka untuk peluang kerja dan kolaborasi."}
          </p>
          <p className="mt-1 text-xs leading-5 text-muted">
            {text?.description ??
              "Untuk membahas posisi, proyek, atau kerja sama, kirim email ke "}
            <a
              className="font-semibold text-ink underline decoration-line underline-offset-4 transition-colors hover:decoration-cobalt"
              href="mailto:roi.hanifroihan@gmail.com"
            >
              roi.hanifroihan@gmail.com
            </a>
            {text?.ending ?? "."}
          </p>
        </div>
        <p className="text-xs text-muted sm:text-right">
          {text?.copyright ?? "© 2026 Hanif Roihan · Portofolio"}
        </p>
      </div>
    </footer>
  );
}

export default Footer;
