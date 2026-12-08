import { useEffect, useRef, useState } from "react";
import { skills } from "@/content/site";
import { Section, SectionHeading } from "@/components/ui/Section";
import { animate, stagger, prefersReducedMotion } from "@/lib/anime";
import { trackEvent } from "@/lib/posthog";
import { useTrackInView } from "@/hooks/useTrackInView";

export function Skills() {
  const [activeId, setActiveId] = useState(skills.groups[0].id);
  const listRef = useRef<HTMLUListElement>(null);
  const active = skills.groups.find((group) => group.id === activeId) ?? skills.groups[0];
  const sectionRef = useTrackInView(() => trackEvent("section_view", { section: "stack" }));

  useEffect(() => {
    if (!listRef.current || prefersReducedMotion()) return;
    animate(Array.from(listRef.current.children), { opacity: [0, 1], translateY: [8, 0], duration: 360, delay: stagger(35), ease: "outQuad" });
  }, [activeId]);

  return (
    <Section id="stack" className="section-grid border-b border-hairline" ref={sectionRef}>
      <SectionHeading eyebrow="Capability matrix" index="06" title={skills.heading} description={skills.description} />
      <div className="mt-12 grid min-w-0 max-w-full overflow-hidden border border-hairline bg-hairline lg:grid-cols-[minmax(0,0.34fr)_minmax(0,0.66fr)]">
        <div className="min-w-0 bg-surface-card p-4 sm:p-6" role="tablist" aria-label="Technical capability categories">
          {skills.groups.map((group, index) => {
            const isActive = group.id === activeId;
            return <button key={group.id} type="button" role="tab" aria-selected={isActive} aria-controls="skill-output" onClick={() => { setActiveId(group.id); trackEvent("skill_category_click", { category: group.label }); }} className={`flex min-h-12 w-full items-center gap-4 border-l-2 px-4 py-3 text-left font-mono text-fluid-sm transition-colors ${isActive ? "border-accent bg-accent/10 text-accent" : "border-transparent text-body hover:bg-white/[0.03] hover:text-ink"}`}><span className="text-mute">0{index + 1}</span>{group.label}</button>;
          })}
        </div>
        <div id="skill-output" role="tabpanel" className="min-w-0 bg-canvas p-6 sm:p-8">
          <div className="flex min-w-0 flex-wrap items-center gap-3 border-b border-hairline pb-5 font-mono text-fluid-sm"><span className="break-all text-signal">mahnoor@architecture:~$</span><span className="break-words text-ink">{active.command}</span><span className="animate-pulse text-accent">▌</span></div>
          <ul ref={listRef} className="mt-7 grid gap-3 sm:grid-cols-2">
            {active.items.map((item, index) => <li key={`${active.id}-${item}`} className="group flex items-center gap-3 border border-hairline bg-surface-card px-4 py-3 text-fluid-sm font-medium text-ink transition-colors hover:border-signal/50"><span className="font-mono text-fluid-caption text-accent/60">{String(index + 1).padStart(2, "0")}</span>{item}</li>)}
          </ul>
          <p className="mt-6 font-mono text-fluid-caption uppercase tracking-widest text-mute">{active.items.length} verified capabilities // layer active</p>
        </div>
      </div>
    </Section>
  );
}
