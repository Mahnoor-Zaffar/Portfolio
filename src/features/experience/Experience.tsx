import { useEffect, useRef, useState } from "react";
import { career } from "@/content/site";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/Reveal";
import { trackEvent } from "@/lib/posthog";
import { useTrackInView } from "@/hooks/useTrackInView";

export function Experience() {
  const [activePhase, setActivePhase] = useState(career.chapters[0].phase);
  const chapterRefs = useRef<(HTMLElement | null)[]>([]);
  const sectionRef = useTrackInView(() => trackEvent("section_view", { section: "evolution" }));
  const activeIndex = career.chapters.findIndex((chapter) => chapter.phase === activePhase);
  const progress = activeIndex <= 0 ? 0 : (activeIndex / (career.chapters.length - 1)) * 100;

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        const phase = visible?.target.getAttribute("data-phase");
        if (phase) setActivePhase(phase);
      },
      { threshold: 0, rootMargin: "-35% 0px -55% 0px" },
    );

    chapterRefs.current.forEach((chapter) => chapter && observer.observe(chapter));
    return () => observer.disconnect();
  }, []);

  return (
    <Section id="evolution" className="section-grid border-b border-hairline" ref={sectionRef}>
      <SectionHeading eyebrow="Career narrative" index="03" title={career.heading} description={career.description} />

      <Reveal className="evolution-thesis mt-10 grid overflow-hidden border border-hairline bg-surface-card lg:grid-cols-[10rem_1fr]">
        <div className="border-b border-hairline bg-accent/5 p-6 lg:border-b-0 lg:border-r lg:p-8">
          <p className="case-label">Origin trace</p>
          <p className="mt-3 font-display text-lg font-bold uppercase leading-tight text-ink">One path.<br />Four layers.</p>
        </div>
        <div className="p-6 sm:p-8">
          <p className="max-w-4xl text-fluid-lg leading-relaxed text-ink">{career.thesis}</p>
          <p className="mt-5 font-mono text-fluid-caption uppercase tracking-widest text-signal">Backend → Product → AI systems → Architecture leadership</p>
        </div>
      </Reveal>

      <ol className="evolution-map mt-6 grid border border-hairline bg-surface-soft sm:grid-cols-4" aria-label="Career evolution chapters">
        {career.chapters.map((chapter, index) => {
          const active = chapter.phase === activePhase;
          const complete = index < activeIndex;
          return (
            <li key={chapter.phase} aria-current={active ? "step" : undefined} className={`evolution-map-step relative border-b border-hairline px-5 py-4 last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0 ${active ? "is-active" : ""} ${complete ? "is-complete" : ""}`}>
              <span className="font-mono text-xs text-mute">{chapter.phase}</span>
              <span className="mt-1 block font-display text-xs font-bold uppercase leading-snug text-body">{chapter.signal}</span>
            </li>
          );
        })}
      </ol>

      <div className="relative mt-10">
        <div className="evolution-rail absolute bottom-0 left-[1.45rem] top-0 w-px bg-hairline sm:left-[3.45rem]" aria-hidden>
          <span className="evolution-rail-progress block w-px bg-gradient-to-b from-accent to-signal" style={{ height: `${progress}%` }} />
        </div>
        <ol className="space-y-7">
          {career.chapters.map((chapter, index) => {
            const active = chapter.phase === activePhase;
            return (
              <li key={chapter.phase} className="list-none">
                <Reveal className="relative grid gap-4 pl-14 sm:grid-cols-[7rem_1fr] sm:pl-0" delay={index * 70}>
                  <div className="relative hidden pt-7 sm:block">
                    <span className={`evolution-phase font-display text-fluid-xl font-bold ${active ? "text-signal" : "text-accent/50"}`}>{chapter.phase}</span>
                    <span className={`evolution-node absolute right-[-0.32rem] top-9 h-2.5 w-2.5 rotate-45 border bg-canvas ${active ? "border-signal bg-signal" : "border-accent"}`} aria-hidden />
                  </div>
                  <span className={`evolution-node absolute left-[1.17rem] top-8 h-2.5 w-2.5 rotate-45 border bg-canvas sm:hidden ${active ? "border-signal bg-signal" : "border-accent"}`} aria-hidden />
                  <article
                    ref={(element) => { chapterRefs.current[index] = element; }}
                    data-phase={chapter.phase}
                    data-active={active}
                    className="evolution-card cyber-card p-6 sm:p-8"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-5">
                      <p className="font-mono text-fluid-caption uppercase tracking-widest text-signal">{chapter.period}</p>
                      <p className="font-mono text-xs uppercase tracking-widest text-mute">Stage {chapter.phase} // {chapter.signal}</p>
                    </div>
                    <div className="mt-6 grid gap-8 lg:grid-cols-[0.82fr_1.18fr]">
                      <div>
                        <h3 className="text-fluid-xl font-bold uppercase leading-tight">{chapter.title}</h3>
                        <p className="mt-4 text-fluid-sm font-semibold text-ink">{chapter.role}</p>
                        <p className="mt-1 font-mono text-fluid-caption text-mute">{chapter.organization}</p>
                        <div className="mt-7 border-l-2 border-accent pl-4">
                          <p className="case-label">What changed</p>
                          <p className="mt-2 text-fluid-sm font-medium leading-relaxed text-ink">{chapter.lesson}</p>
                        </div>
                      </div>
                      <div>
                        <p className="eyebrow text-accent">{chapter.context}</p>
                        <p className="mt-3 text-fluid-base leading-relaxed text-body">{chapter.narrative}</p>
                        <ul className="mt-5 space-y-3">
                          {chapter.evidence.map((point) => <li key={point} className="flex gap-3 text-fluid-sm leading-relaxed text-body"><span className="mt-2 h-px w-4 shrink-0 bg-signal" aria-hidden />{point}</li>)}
                        </ul>
                        <div className="mt-6 bg-signal/5 px-4 py-4">
                          <p className="case-label text-signal">Capability unlocked</p>
                          <p className="mt-2 text-fluid-sm leading-relaxed text-ink">{chapter.unlocked}</p>
                        </div>
                        {chapter.milestone && <p className="mt-5 border-l border-accent bg-accent/5 px-4 py-3 font-mono text-fluid-caption text-ink">{chapter.milestone}</p>}
                      </div>
                    </div>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </Section>
  );
}
