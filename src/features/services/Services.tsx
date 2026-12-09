import { capabilities } from "@/content/site";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/Reveal";
import { trackEvent } from "@/lib/posthog";
import { useTrackInView } from "@/hooks/useTrackInView";

export function Services() {
  const sectionRef = useTrackInView(() => trackEvent("section_view", { section: "capabilities" }));
  return (
    <Section id="capabilities" className="section-grid border-b border-hairline" ref={sectionRef}>
      <SectionHeading eyebrow="Architecture modules" index="04" title={capabilities.heading} description={capabilities.description} />
      <Reveal stagger className="mt-12 grid gap-5 md:grid-cols-2">
        {capabilities.items.map((capability) => (
          <article key={capability.code} className="cyber-card group flex min-h-full flex-col p-6 sm:p-8">
            <div className="flex items-center justify-between gap-4">
              <span className="font-mono text-fluid-caption uppercase tracking-widest text-accent">{capability.code}</span>
              <span className="h-px flex-1 bg-gradient-to-r from-accent/50 to-transparent" aria-hidden />
              <span className="status-dot" aria-hidden />
            </div>
            <h3 className="mt-7 text-fluid-xl font-bold uppercase leading-tight transition-colors group-hover:text-accent">{capability.title}</h3>
            <p className="mt-4 text-fluid-base leading-relaxed text-body">{capability.description}</p>
            <ul className="mt-6 grid gap-2 border-y border-hairline py-4 sm:grid-cols-3">
              {capability.outcomes.map((outcome) => <li key={outcome} className="font-mono text-fluid-caption text-ink"><span className="text-signal">›</span> {outcome}</li>)}
            </ul>
            <div className="mt-auto flex flex-wrap gap-2 pt-6">{capability.tags.map((tag) => <span key={tag} className="chip">{tag}</span>)}</div>
          </article>
        ))}
      </Reveal>
    </Section>
  );
}
