import {
  projects,
  actionLinkClass,
  actionLinkVariants,
} from "../data/portfolioData";
import { useLanguage } from "../context/LanguageContext";

function ProjectCard({ project, projectCount, text }) {
  const projectText = text?.projectItems?.[project.number];

  return (
    <article className="min-w-0 py-10 first:pt-0 last:pb-0 sm:py-14">
      <div className="grid gap-8 lg:grid-cols-[1.12fr_0.88fr] lg:gap-12">
        <div className="min-w-0">
          <figure className="overflow-hidden border border-line bg-[#eef0f4]">
            <img
              alt={projectText?.coverAlt ?? project.cover.alt}
              className={`w-full ${project.cover.fit === "cover" ? "aspect-[1.4] object-cover object-center sm:aspect-[1.65]" : "aspect-[1.65] object-contain"}`}
              loading="lazy"
              src={project.cover.src}
            />
            <figcaption className="flex items-center justify-between gap-4 border-t border-line bg-white px-4 py-3 text-xs font-medium text-muted sm:px-5">
              <span>{projectText?.coverCaption ?? project.cover.caption}</span>
              <span className="font-mono">
                01 / 0{project.verificationScreenshots.length + 1}
              </span>
            </figcaption>
          </figure>

          {project.verificationScreenshots.length > 0 && (
            <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4">
              {project.verificationScreenshots.map((screenshot, index) => (
                <figure className="min-w-0" key={screenshot.src}>
                  <div className="overflow-hidden border border-line bg-white">
                    <img
                      alt={
                        projectText?.screenshots?.[index]?.alt ?? screenshot.alt
                      }
                      className="aspect-[1.5] w-full object-cover object-top"
                      loading="lazy"
                      src={screenshot.src}
                    />
                  </div>
                  <figcaption className="mt-2 flex items-center justify-between gap-2 text-[10px] font-semibold text-muted sm:text-xs">
                    <span>
                      {projectText?.screenshots?.[index]?.label ??
                        screenshot.label}
                    </span>
                    <span className="font-mono">0{index + 2} / 03</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
        </div>

        <div className="flex min-w-0 flex-col">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-cobalt">
              {projectText?.category ?? project.category}
            </p>
            <span className="font-mono text-xs text-muted">
              {project.number} / 0{projectCount}
            </span>
          </div>
          <h3 className="mt-4 font-display text-4xl font-semibold leading-none text-ink sm:text-5xl">
            {project.title}
          </h3>
          <p className="mt-3 font-display text-lg font-medium leading-snug text-muted sm:text-xl">
            {projectText?.subtitle ?? project.subtitle}
          </p>
          <p className="mt-6 text-sm leading-7 text-muted sm:text-base">
            {projectText?.description ?? project.description}
          </p>

          <div className="mt-7 border-t border-line pt-5">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.12em] text-ink">
              {projectText?.resultsTitle ?? project.resultsTitle}
            </p>
            <div className="grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              {project.results.map((result, index) => (
                <div className="min-w-0" key={result.label}>
                  <p className="font-display text-2xl font-semibold text-ink sm:text-3xl">
                    {projectText?.resultValues?.[index] ?? result.value}
                  </p>
                  <p className="mt-1 text-[11px] leading-5 text-muted sm:text-xs">
                    {projectText?.resultLabels?.[index] ?? result.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-7 border-t border-line pt-5">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.12em] text-ink">
              {projectText?.stackTitle ??
                project.stackTitle ??
                text?.projectsSection?.technology ??
                "Teknologi"}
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
            {projectText?.actionLabel ??
              project.actionLabel ??
              text?.projectsSection?.repository ??
              "Lihat repository"}{" "}
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </article>
  );
}

function Projects() {
  const { copy } = useLanguage();
  const sectionText = copy?.projectsSection;

  return (
    <section
      className="mx-auto w-full max-w-7xl px-6 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-24"
      id="projects"
    >
      <div className="mb-10 flex flex-col gap-5 border-b border-line pb-7 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.14em] text-cobalt">
            02 / {sectionText?.eyebrow ?? "Karya pilihan"}
          </p>
          <h2 className="font-display text-4xl font-medium leading-tight text-ink sm:text-5xl">
            {sectionText?.heading ?? "Dari ide, menjadi sesuatu."}
          </h2>
        </div>
        <p className="max-w-md text-sm leading-6 text-muted sm:text-base">
          {sectionText?.description ??
            "Proyek pilihan yang menunjukkan cara saya berpikir, membangun, dan belajar."}
        </p>
      </div>

      <div className="divide-y-2 divide-ink/25">
        {projects.map((project) => (
          <ProjectCard
            key={project.number}
            project={project}
            projectCount={projects.length}
            text={copy}
          />
        ))}
      </div>
    </section>
  );
}

export default Projects;
