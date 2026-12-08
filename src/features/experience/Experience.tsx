import { career } from "@/content/site";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/Reveal";
import { trackEvent } from "@/lib/posthog";
import { useTrackInView } from "@/hooks/useTrackInView";

export function Experience() {
  const sectionRef = useTrackInView(() => trackEvent("section_view", { section: "evolution" }));
  return (
    <Section id="evolution" className="section-grid border-b border-hairline" ref={sectionRef}>
      <SectionHeading eyebrow="Career narrative" index="01" title={career.heading} description={career.description} />
      <div className="relative mt-14">
        <div className="absolute bottom-0 left-[1.45rem] top-0 w-px bg-gradient-to-b from-accent via-signal to-transparent sm:left-[3.45rem]" aria-hidden />
        <div className="space-y-6">
          {career.chapters.map((chapter) => (
            <Reveal key={chapter.phase} className="relative grid gap-4 pl-14 sm:grid-cols-[7rem_1fr] sm:pl-0">
              <div className="relative hidden pt-7 sm:block">
                <span className="font-display text-fluid-xl font-bold text-accent/50">{chapter.phase}</span>
                <span className="absolute right-[-0.32rem] top-9 h-2.5 w-2.5 rotate-45 border border-accent bg-canvas" aria-hidden />
              </div>
              <span className="absolute left-[1.17rem] top-8 h-2.5 w-2.5 rotate-45 border border-accent bg-canvas sm:hidden" aria-hidden />
              <article className="cyber-card p-6 sm:p-8">
                <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
                  <div>
                    <p className="font-mono text-fluid-caption uppercase tracking-widest text-signal">{chapter.period}</p>
                    <h3 className="mt-3 text-fluid-xl font-bold uppercase leading-tight">{chapter.title}</h3>
                    <p className="mt-4 text-fluid-sm font-semibold text-ink">{chapter.role}</p>
                    <p className="mt-1 font-mono text-fluid-caption text-mute">{chapter.organization}</p>
                  </div>
                  <div>
                    <p className="eyebrow text-accent">{chapter.context}</p>
                    <p className="mt-3 text-fluid-base leading-relaxed text-body">{chapter.narrative}</p>
                    <ul className="mt-5 space-y-3">
                      {chapter.evidence.map((point) => <li key={point} className="flex gap-3 text-fluid-sm leading-relaxed text-body"><span className="mt-2 h-px w-4 shrink-0 bg-signal" aria-hidden />{point}</li>)}
                    </ul>
                    {chapter.milestone && <p className="mt-5 border-l border-accent bg-accent/5 px-4 py-3 font-mono text-fluid-caption text-ink">{chapter.milestone}</p>}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
