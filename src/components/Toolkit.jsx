import { Wrench } from "lucide-react";
import { toolGroups, toolIcons } from "../data/portfolioData";
import { useLanguage } from "../context/LanguageContext";

function Toolkit() {
  const { copy } = useLanguage();
  const text = copy?.toolkit;

  return (
    <section
      className="mx-auto grid w-full max-w-7xl gap-12 px-6 py-16 sm:px-10 sm:py-20 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20 lg:px-16 lg:py-24"
      id="toolkit"
    >
      <div>
        <p className="mb-4 text-xs font-bold uppercase tracking-[0.14em] text-cobalt">
          04 / {text?.eyebrow ?? "Toolkit"}
        </p>
        <h2 className="max-w-md font-display text-4xl font-medium leading-tight text-ink sm:text-5xl">
          {text?.heading ?? "Alat untuk mewujudkan ide."}
        </h2>
        <p className="mt-5 max-w-sm text-sm leading-6 text-muted sm:text-base sm:leading-7">
          {text?.description ?? (
            <>
              Teknologi yang pernah saya gunakan dalam proyek, karya akademik, dan
              proses belajar.
            </>
          )}
        </p>
      </div>

      <div className="divide-y divide-line border-y border-line">
        {toolGroups.map((group, index) => (
          <div
            className="grid gap-3 py-5 sm:grid-cols-[10rem_1fr] sm:gap-6 sm:py-6"
            key={group.category}
          >
            <p className="flex items-start gap-3 text-xs font-bold uppercase tracking-widest text-muted">
              <span className="font-mono text-cobalt">0{index + 1}</span>
              {text?.categories[index] ?? group.category}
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
  );
}

export default Toolkit;
