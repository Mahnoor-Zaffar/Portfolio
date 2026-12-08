import { Reveal } from "@/components/Reveal";
import { Section } from "@/components/ui/Section";
import { writing } from "@/content/site";
import { useTrackInView } from "@/hooks/useTrackInView";
import { trackEvent } from "@/lib/posthog";

export function Writing() {
  const sectionRef = useTrackInView(() => trackEvent("section_view", { section: "field_notes" }));

  return (
    <Section id="field-notes" ref={sectionRef} className="border-b border-hairline bg-surface-soft/40">
      <Reveal className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:items-start">
        <div className="max-w-md">
          <span className="eyebrow">04 // off the main channel</span>
          <h2 className="mt-3 text-fluid-xl font-bold uppercase leading-none">{writing.heading}</h2>
          <p className="mt-4 text-fluid-sm leading-relaxed text-mute">{writing.description}</p>
          <a
            href={writing.href}
            target="_blank"
            rel="noreferrer"
            onClick={() => trackEvent("contact_click", { source: "hashnode" })}
            className="mt-5 inline-flex font-mono text-fluid-caption uppercase tracking-widest text-accent transition-colors hover:text-ink"
          >
            {writing.publication} // archive ↗
          </a>
        </div>
        <ol className="border-t border-hairline">
          {writing.items.map((article, index) => (
            <li key={article.href} className="border-b border-hairline">
              <a
                href={article.href}
                target="_blank"
                rel="noreferrer"
                onClick={() => trackEvent("contact_click", { source: "hashnode_article" })}
                className="group grid gap-2 py-5 transition-colors hover:text-accent sm:grid-cols-[2.5rem_1fr_auto] sm:items-baseline sm:gap-4"
              >
                <span className="font-mono text-fluid-caption text-mute">0{index + 1}</span>
                <span className="font-display text-fluid-base font-semibold text-ink transition-colors group-hover:text-accent">{article.title}</span>
                <span className="font-mono text-fluid-caption text-mute">{article.date} · {article.readTime}</span>
              </a>
            </li>
          ))}
        </ol>
      </Reveal>
    </Section>
  );
}
