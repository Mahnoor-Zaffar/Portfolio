import { Reveal } from "@/components/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";
import { featuredWork, projects } from "@/content/site";
import { CaseStudyCard } from "@/features/projects/Projects";
import { useTrackInView } from "@/hooks/useTrackInView";
import { trackEvent } from "@/lib/posthog";

export function FeaturedWork() {
  const sectionRef = useTrackInView(() => trackEvent("section_view", { section: "featured_work" }));
  const caseStudies = featuredWork.items.map((item) => {
    const study = projects.items.find((project) => project.name === item.name);
    if (!study) throw new Error(`Missing case study for ${item.name}`);
    return study;
  });

  return (
    <Section id="featured-work" className="section-grid border-b border-hairline" ref={sectionRef}>
      <SectionHeading eyebrow="Evidence first" index="01" title={featuredWork.heading} description={featuredWork.description} />

      <Reveal stagger className="mt-12 grid gap-px border border-hairline bg-hairline lg:grid-cols-2">
        {featuredWork.items.map((item, index) => (
          <article key={item.name} className="group flex min-h-full flex-col bg-surface-card p-6 sm:p-8">
            <div className="flex items-center justify-between gap-4">
              <span className="font-mono text-fluid-caption uppercase tracking-widest text-signal">Featured.0{index + 1}</span>
              <span className="h-px flex-1 bg-gradient-to-r from-signal/50 to-transparent" aria-hidden />
            </div>
            <h3 className="mt-7 text-fluid-xl font-bold uppercase leading-none transition-colors group-hover:text-accent">{item.name}</h3>
            <p className="mt-4 text-fluid-base leading-relaxed text-body">{item.description}</p>
            <div className="mt-6 border-l-2 border-accent bg-accent/5 px-4 py-4">
              <p className="case-label">Concrete engineering detail</p>
              <p className="mt-2 text-fluid-sm leading-relaxed text-ink">{item.engineeringDetail}</p>
            </div>
            <div className="mt-auto flex flex-wrap gap-3 pt-7">
              <a href={`#case-${item.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`} className="pill-ghost">Inspect architecture record ↓</a>
              <a
                href={item.evidenceHref}
                target="_blank"
                rel="noreferrer"
                onClick={() => trackEvent("case_study_click", { project_name: item.name, destination: "github", url: item.evidenceHref })}
                className="pill-primary"
              >
                {item.evidenceLabel} ↗
              </a>
            </div>
          </article>
        ))}
      </Reveal>

      <div className="mt-14 flex items-center gap-4">
        <p className="case-label shrink-0">Detailed architecture records</p>
        <span className="h-px flex-1 bg-hairline" aria-hidden />
      </div>
      <Reveal stagger className="mt-7 grid gap-8">
        {caseStudies.map((study, index) => <CaseStudyCard key={study.name} study={study} index={index} idPrefix="featured" />)}
      </Reveal>
    </Section>
  );
}
