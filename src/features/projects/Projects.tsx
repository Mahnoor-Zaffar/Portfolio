import { projects, type CaseStudy } from "@/content/site";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/Reveal";
import { trackEvent } from "@/lib/posthog";
import { useTrackInView } from "@/hooks/useTrackInView";

function CaseStudyCard({ study, index }: { study: CaseStudy; index: number }) {
  const cardRef = useTrackInView(() => trackEvent("project_view", { project_name: study.name, project_domain: study.domain }));
  return (
    <article ref={cardRef} className="case-study group border border-hairline bg-surface-card">
      <header className="grid gap-5 border-b border-hairline p-6 sm:p-8 lg:grid-cols-[7rem_1fr_auto] lg:items-start">
        <span className="font-display text-fluid-2xl font-bold text-outline" aria-hidden>0{index + 1}</span>
        <div className="max-w-3xl">
          <span className="eyebrow text-signal">{study.domain}</span>
          <h3 className="mt-2 text-fluid-xl font-bold uppercase leading-none">{study.name}</h3>
          <p className="mt-3 text-fluid-base leading-relaxed text-body">{study.tagline}</p>
        </div>
        <a
          href={study.href}
          target="_blank"
          rel="noreferrer"
          onClick={() => trackEvent("github_click", { location: "case_study", project_name: study.name, url: study.href })}
          className="pill-ghost self-start"
        >
          {study.linkLabel} ↗
        </a>
      </header>
      <div className="grid lg:grid-cols-2">
        <div className="border-b border-hairline p-6 sm:p-8 lg:border-b-0 lg:border-r">
          <div>
            <p className="case-label">01 // Problem</p>
            <p className="mt-3 leading-relaxed text-body">{study.problem}</p>
          </div>
          <div className="mt-8 border-t border-hairline pt-7">
            <p className="case-label">02 // Solution</p>
            <p className="mt-3 leading-relaxed text-body">{study.solution}</p>
          </div>
        </div>
        <div className="p-6 sm:p-8">
          <p className="case-label">03 // Results</p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
            {study.results.map((result) => (
              <li key={result} className="border-l border-accent/70 bg-accent/5 px-4 py-3 font-mono text-fluid-caption leading-relaxed text-ink">{result}</li>
            ))}
          </ul>
          <div className="mt-8 border-t border-hairline pt-7">
            <p className="case-label">04 // Impact</p>
            <p className="mt-3 leading-relaxed text-body">{study.impact}</p>
          </div>
          <div className="mt-7 flex flex-wrap gap-2">{study.tags.map((tag) => <span key={tag} className="chip">{tag}</span>)}</div>
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  const sectionRef = useTrackInView(() => trackEvent("section_view", { section: "systems" }));
  return (
    <Section id="systems" className="section-grid border-b border-hairline" ref={sectionRef}>
      <SectionHeading eyebrow="Proof of work" index="03" title={projects.heading} description={projects.description} />
      <Reveal stagger className="mt-12 grid gap-6">
        {projects.items.map((study, index) => <CaseStudyCard key={study.name} study={study} index={index} />)}
      </Reveal>
      <a href={projects.more.href} target="_blank" rel="noreferrer" onClick={() => trackEvent("github_click", { location: "projects_more", url: projects.more.href })} className="pill-ghost mt-9">{projects.more.label} ↗</a>
    </Section>
  );
}
