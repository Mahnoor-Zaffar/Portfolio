import { projects, type CaseStudy } from "@/content/site";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/Reveal";
import { trackEvent } from "@/lib/posthog";
import { useTrackInView } from "@/hooks/useTrackInView";

export function CaseStudyCard({ study, index, idPrefix = "selected" }: { study: CaseStudy; index: number; idPrefix?: string }) {
  const cardRef = useTrackInView(() => trackEvent("project_view", { project_name: study.name, project_domain: study.domain }));
  const destination = study.href.includes("github.com") ? "github" : "product";
  const slug = study.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  const headingId = `${idPrefix}-${slug}`;

  return (
    <article id={`case-${slug}`} ref={cardRef} className="case-study group scroll-mt-24 overflow-hidden border border-hairline bg-surface-card" aria-labelledby={headingId}>
      <header className="case-study-header grid gap-6 border-b border-hairline p-6 sm:p-8 lg:grid-cols-[8rem_1fr_auto] lg:items-start">
        <div>
          <span className="eyebrow text-signal">ARC record</span>
          <span className="mt-2 block font-display text-fluid-2xl font-bold text-outline" aria-hidden>0{index + 1}</span>
        </div>
        <div className="max-w-3xl">
          <span className="eyebrow text-signal">{study.domain}</span>
          <h3 id={headingId} className="mt-2 text-fluid-xl font-bold uppercase leading-none">{study.name}</h3>
          <p className="mt-4 text-fluid-base leading-relaxed text-body">{study.tagline}</p>
        </div>
        <a href={study.href} target="_blank" rel="noreferrer" onClick={() => trackEvent("case_study_click", { project_name: study.name, destination, url: study.href })} className="pill-ghost self-start">
          {study.linkLabel} ↗
        </a>
      </header>

      <dl className="grid border-b border-hairline sm:grid-cols-3">
        {[["Role", study.role], ["Scope", study.scope], ["System state", study.status]].map(([label, value]) => (
          <div key={label} className="border-b border-hairline px-6 py-5 last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0 sm:px-8">
            <dt className="case-label">{label}</dt>
            <dd className="mt-2 font-display text-sm font-semibold uppercase leading-snug text-ink">{value}</dd>
          </div>
        ))}
      </dl>

      <div className="grid border-b border-hairline lg:grid-cols-[0.9fr_1.1fr]">
        <div className="border-b border-hairline p-6 sm:p-8 lg:border-b-0 lg:border-r">
          <p className="case-label">01 // Problem frame</p>
          <p className="mt-4 leading-relaxed text-body">{study.problem}</p>
        </div>
        <div className="p-6 sm:p-8">
          <p className="case-label">Architecture constraints</p>
          <ul className="mt-4 grid gap-3">
            {study.constraints.map((constraint, constraintIndex) => (
              <li key={constraint} className="grid grid-cols-[2rem_1fr] gap-3 border-l border-signal/60 bg-signal/5 px-4 py-3 text-sm leading-relaxed text-body">
                <span className="font-mono text-signal">C{constraintIndex + 1}</span>
                <span>{constraint}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <section className="border-b border-hairline p-6 sm:p-8" aria-labelledby={`topology-${index}`}>
        <p className="case-label">02 // Solution topology</p>
        <h4 id={`topology-${index}`} className="mt-3 font-display text-xl font-bold uppercase text-ink">How the system moves</h4>
        <ol className="architecture-flow mt-7 grid gap-4 md:grid-cols-4">
          {study.architecture.map((node, nodeIndex) => (
            <li key={node.label} className="architecture-node relative border border-hairline bg-surface px-5 py-5">
              <span className="font-mono text-xs uppercase tracking-widest text-accent">NODE.0{nodeIndex + 1}</span>
              <h5 className="mt-3 font-display text-sm font-bold uppercase text-ink">{node.label}</h5>
              <p className="mt-2 text-sm leading-relaxed text-muted">{node.detail}</p>
            </li>
          ))}
        </ol>
        <p className="mt-7 max-w-4xl border-l-2 border-accent pl-5 leading-relaxed text-body">{study.solution}</p>
      </section>

      <section className="border-b border-hairline p-6 sm:p-8" aria-labelledby={`decisions-${index}`}>
        <p className="case-label">03 // Decision ledger</p>
        <h4 id={`decisions-${index}`} className="mt-3 font-display text-xl font-bold uppercase text-ink">Tradeoffs made explicit</h4>
        <div className="mt-7 grid gap-4 lg:grid-cols-3">
          {study.decisions.map((decision, decisionIndex) => (
            <article key={decision.choice} className="decision-card border border-hairline bg-surface p-5">
              <span className="font-mono text-xs text-signal">ADR.0{decisionIndex + 1}</span>
              <h5 className="mt-3 font-display text-base font-bold uppercase text-ink">{decision.choice}</h5>
              <p className="mt-4 text-sm leading-relaxed text-body">{decision.why}</p>
              <div className="mt-5 border-t border-hairline pt-4">
                <span className="case-label">Tradeoff</span>
                <p className="mt-2 text-sm leading-relaxed text-muted">{decision.tradeoff}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer className="grid lg:grid-cols-[1fr_1.05fr]">
        <div className="border-b border-hairline p-6 sm:p-8 lg:border-b-0 lg:border-r">
          <p className="case-label">04 // Evidence</p>
          <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-4">
            {study.evidence.map((item) => (
              <div key={item.label} className="evidence-tile border border-hairline bg-surface px-3 py-4 sm:px-4">
                <strong className="block font-display text-fluid-lg font-bold leading-none text-signal">{item.value}</strong>
                <span className="mt-2 block text-xs leading-snug text-muted">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="p-6 sm:p-8">
          <p className="case-label">05 // Operational impact</p>
          <p className="mt-4 leading-relaxed text-body">{study.impact}</p>
          <div className="mt-6 flex flex-wrap gap-2">{study.tags.map((tag) => <span key={tag} className="chip">{tag}</span>)}</div>
        </div>
      </footer>
    </article>
  );
}

export function Projects() {
  const sectionRef = useTrackInView(() => trackEvent("section_view", { section: "systems" }));
  const selectedProjects = projects.items.filter((study) => study.name === "ContainerOps AI" || study.name === "LinkedKraft");
  return (
    <Section id="systems" className="section-grid border-b border-hairline" ref={sectionRef}>
      <SectionHeading eyebrow="Selected architecture records" index="05" title="Selected work" description="Additional systems showing governed infrastructure automation and multilingual AI product architecture." />
      <Reveal stagger className="mt-12 grid gap-8">
        {selectedProjects.map((study, index) => <CaseStudyCard key={study.name} study={study} index={index} />)}
      </Reveal>
      <a href={projects.more.href} target="_blank" rel="noreferrer" onClick={() => trackEvent("github_click", { location: "projects_more", url: projects.more.href })} className="pill-ghost mt-9">{projects.more.label} ↗</a>
    </Section>
  );
}
