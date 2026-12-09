import { useEffect, useRef } from "react";
import { hero, profile, socials, stats } from "@/content/site";
import { StatCounter } from "@/components/StatCounter";
import { createTimeline, stagger, prefersReducedMotion } from "@/lib/anime";
import { trackEvent } from "@/lib/posthog";
import { useTrackInView } from "@/hooks/useTrackInView";

export function Hero() {
  const contentRef = useRef<HTMLDivElement>(null);
  const sectionRef = useTrackInView(() => trackEvent("section_view", { section: "hero" }));

  useEffect(() => {
    const nodes = contentRef.current ? Array.from(contentRef.current.children) : [];
    if (!nodes.length || prefersReducedMotion()) return;
    nodes.forEach((node) => ((node as HTMLElement).style.opacity = "0"));
    const timeline = createTimeline().add(nodes, { opacity: [0, 1], translateY: [24, 0], duration: 760, delay: stagger(95), ease: "outExpo" });
    return () => {
      timeline.revert?.();
    };
  }, []);

  return (
    <section ref={sectionRef} id="home" className="hero-grid relative overflow-hidden border-b border-hairline pb-section pt-28 sm:pt-32">
      <div className="hero-orb hero-orb-amber" aria-hidden />
      <div className="hero-orb hero-orb-cyan" aria-hidden />
      <div className="shell relative z-10 grid min-w-0 grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:items-end">
        <div ref={contentRef} className="min-w-0 max-w-full overflow-hidden">
          <div className="flex flex-wrap items-center gap-4">
            <span className="signal-label"><span className="status-dot" /> {profile.status}</span>
            <span className="font-mono text-fluid-caption uppercase tracking-widest text-mute">FOCUS // PRODUCTION AI SYSTEMS</span>
          </div>
          <p className="eyebrow mt-8 max-w-full break-words leading-relaxed text-signal">{hero.eyebrow}</p>
          <h1 className="mt-4 max-w-5xl font-display text-fluid-hero font-bold uppercase leading-[0.86] tracking-[-0.055em]">
            {profile.firstName}<br /><span className="text-outline">{profile.lastName}</span><span className="text-accent">.</span>
          </h1>
          <p className="mt-8 max-w-3xl break-words font-display text-fluid-xl font-semibold leading-tight text-ink [text-wrap:wrap]">{hero.headline}</p>
          <p className="mt-5 max-w-reading break-words text-fluid-lg leading-relaxed text-body">{hero.tagline}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#featured-work" className="pill-primary h-12 max-w-full whitespace-normal px-7 text-center">{hero.primaryAction}<span aria-hidden>↓</span></a>
            <a href="#contact" onClick={() => trackEvent("contact_click", { source: "hero" })} className="pill-ghost h-12 max-w-full whitespace-normal px-7 text-center">{hero.secondaryAction}</a>
            {profile.resumeUrl && <a href={profile.resumeUrl} target="_blank" rel="noreferrer" download onClick={() => trackEvent("resume_download", { url: profile.resumeUrl })} className="pill-ghost h-12 px-7">Résumé ↓</a>}
          </div>
          <nav className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3" aria-label="Featured case studies">
            <span className="font-mono text-fluid-caption uppercase tracking-widest text-mute">Go directly to</span>
            {hero.projectLinks.map((project) => (
              <a key={project.href} href={project.href} className="font-mono text-fluid-caption uppercase tracking-widest text-signal transition-colors hover:text-ink focus-visible:text-ink">
                {project.label} ↓
              </a>
            ))}
          </nav>
          <div className="mt-7 flex items-center gap-5">
            {socials.filter((item) => item.label !== "Email").map((social) => (
              <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent(social.label === "GitHub" ? "github_click" : "linkedin_click", { location: "hero", url: social.href })} className="font-mono text-fluid-caption uppercase tracking-widest text-mute transition-colors hover:text-signal">{social.label} ↗</a>
            ))}
          </div>
        </div>

        <aside className="system-panel min-w-0 self-stretch lg:self-end" aria-label="Current engineering profile">
          <div className="flex items-center justify-between border-b border-hairline px-5 py-4">
            <span className="font-mono text-fluid-caption uppercase tracking-[0.18em] text-accent">Profile diagnostic</span>
            <span className="font-mono text-fluid-caption text-signal">ONLINE</span>
          </div>
          <dl className="divide-y divide-hairline">
            {hero.system.map((item, index) => (
              <div key={item.label} className="grid grid-cols-[2.25rem_1fr] gap-3 px-5 py-5">
                <span className="font-display text-sm text-accent/60">0{index + 1}</span>
                <div><dt className="font-mono text-fluid-caption uppercase tracking-widest text-mute">{item.label}</dt><dd className="mt-1 text-fluid-sm font-medium text-ink">{item.value}</dd></div>
              </div>
            ))}
          </dl>
          <div className="m-5 border border-signal/30 bg-signal/5 p-4 font-mono text-fluid-caption leading-relaxed text-signal">SYSTEM NOTE<br /><span className="text-body">Available for architecture, delivery leadership, and advanced AI implementation.</span></div>
        </aside>
      </div>

      <div className="shell relative z-10 mt-16 grid grid-cols-2 gap-px border border-hairline bg-hairline sm:grid-cols-4">
        {stats.map((stat) => <div key={stat.label} className="bg-canvas p-5 sm:p-6"><StatCounter value={stat.value} label={stat.label} /></div>)}
      </div>
    </section>
  );
}
