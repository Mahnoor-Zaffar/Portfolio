import { leadership } from "@/content/site";
import { Reveal } from "@/components/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";
import { trackEvent } from "@/lib/posthog";
import { useTrackInView } from "@/hooks/useTrackInView";

export function Leadership() {
  const sectionRef = useTrackInView(() => trackEvent("section_view", { section: "leadership" }));

  return (
    <Section id="leadership" ref={sectionRef} className="section-grid border-b border-hairline">
      <SectionHeading eyebrow="Execution protocol" index="07" title={leadership.heading} description={leadership.description} />
      <div className="mt-12 grid gap-px border border-hairline bg-hairline lg:grid-cols-2">
        {leadership.principles.map((principle) => (
          <Reveal key={principle.number} className="group bg-surface-card p-6 sm:p-8">
            <div className="flex items-start gap-5">
              <span className="font-display text-fluid-xl font-bold text-accent/50 transition-colors group-hover:text-accent">{principle.number}</span>
              <div>
                <h3 className="text-fluid-lg font-semibold uppercase tracking-wide">{principle.title}</h3>
                <p className="mt-3 max-w-reading text-fluid-base text-body">{principle.text}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-8 border-l-2 border-accent bg-accent/5 p-6 sm:p-8">
        <p className="eyebrow">// operating principle</p>
        <blockquote className="mt-4 max-w-4xl font-display text-fluid-xl font-semibold leading-tight text-ink">“{leadership.quote}”</blockquote>
      </Reveal>
    </Section>
  );
}
