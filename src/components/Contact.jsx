import { socialLinks } from "../data/portfolioData";
import { useLanguage } from "../context/LanguageContext";

function Contact() {
  const { copy } = useLanguage();
  const text = copy?.contact;

  return (
    <section className="border-y border-line bg-ink text-paper" id="contact">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-6 py-16 sm:px-10 sm:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:px-16 lg:py-24">
        <div>
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.14em] text-signal">
            05 / {text?.eyebrow ?? "Connect"}
          </p>
          <h2 className="max-w-md font-display text-4xl font-medium leading-tight sm:text-5xl">
            {text?.heading ?? "Ada ide atau peluang menarik?"}
          </h2>
          <a
            className="mt-7 inline-flex min-h-12 items-center gap-3 border border-signal bg-signal px-5 text-sm font-bold text-ink transition-colors hover:bg-transparent hover:text-signal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
            href="mailto:roi.hanifroihan@gmail.com"
          >
            {text?.sendEmail ?? "Kirim email"} <span aria-hidden="true">↗</span>
          </a>
        </div>

        <nav aria-label={text?.socialLabel ?? "Media sosial dan kontak"}>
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
  );
}

export default Contact;
