import { Reveal } from "@/components/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";
import { upstreamWork } from "@/content/site";
import { useTrackInView } from "@/hooks/useTrackInView";
import { trackEvent } from "@/lib/posthog";

export function UpstreamWork() {
  const sectionRef = useTrackInView(() => trackEvent("section_view", { section: "upstream_work" }));

  return (
    <Section id="upstream-work" className="section-grid border-b border-hairline bg-surface-soft/40" ref={sectionRef}>
      <SectionHeading eyebrow="External proof" index="02" title={upstreamWork.heading} description={upstreamWork.description} />
      <Reveal stagger className="mt-12 grid gap-px border border-hairline bg-hairline lg:grid-cols-3">
        {upstreamWork.items.map((item, index) => (
          <article key={item.href} className="group flex min-h-full flex-col bg-surface-card p-6 sm:p-7">
            <span className="font-mono text-fluid-caption uppercase tracking-widest text-accent">Merge.0{index + 1}</span>
            <h3 className="mt-5 text-fluid-lg font-bold uppercase leading-tight transition-colors group-hover:text-accent">{item.project}</h3>
            <p className="mt-2 font-mono text-fluid-caption uppercase tracking-wider text-mute">{item.area}</p>
            <p className="mt-5 text-fluid-base leading-relaxed text-body">{item.contribution}</p>
            <a
              href={item.href}
              target="_blank"
              rel="noreferrer"
              onClick={() => trackEvent("github_click", { location: "upstream_work", url: item.href })}
              className="mt-auto pt-7 font-mono text-fluid-caption uppercase tracking-widest text-signal transition-colors hover:text-ink"
            >
              Inspect merged pull request ↗
            </a>
          </article>
        ))}
      </Reveal>
      <a
        href={upstreamWork.record.href}
        target="_blank"
        rel="noreferrer"
        onClick={() => trackEvent("github_click", { location: "upstream_record", url: upstreamWork.record.href })}
        className="pill-ghost mt-9"
      >
        {upstreamWork.record.label} ↗
      </a>
    </Section>
  );
}
