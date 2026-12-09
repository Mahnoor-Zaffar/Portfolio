import { useEffect, useState } from "react";
import { Reveal } from "@/components/Reveal";
import { Section } from "@/components/ui/Section";
import { writing, type Article } from "@/content/site";
import { useTrackInView } from "@/hooks/useTrackInView";
import { fetchLatestHashnodePosts } from "@/lib/hashnode";
import { trackEvent } from "@/lib/posthog";

export function Writing() {
  const [articles, setArticles] = useState<Article[]>([...writing.items]);
  const [feedStatus, setFeedStatus] = useState<"loading" | "live" | "cached">("loading");
  const sectionRef = useTrackInView(() => trackEvent("section_view", { section: "field_notes" }));

  useEffect(() => {
    const controller = new AbortController();
    fetchLatestHashnodePosts(controller.signal)
      .then((posts) => {
        setArticles(posts);
        setFeedStatus("live");
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") return;
        setFeedStatus("cached");
      });
    return () => controller.abort();
  }, []);

  return (
    <Section id="field-notes" ref={sectionRef} className="border-b border-hairline bg-surface-soft/40">
      <Reveal className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:items-start">
        <div className="max-w-md">
          <span className="eyebrow">06 // off the main channel</span>
          <h2 className="mt-3 text-fluid-xl font-bold uppercase leading-none">{writing.heading}</h2>
          <p className="mt-4 text-fluid-sm leading-relaxed text-mute">{writing.description}</p>
          <p className="mt-4 font-mono text-xs uppercase tracking-widest text-signal" role="status" aria-live="polite">
            {feedStatus === "loading" ? "Syncing latest notes" : feedStatus === "live" ? "Live publication feed" : "Cached notes · open archive for latest"}
          </p>
          <a
            href={writing.href}
            target="_blank"
            rel="noreferrer"
            onClick={() => trackEvent("article_click", { article_title: writing.publication, location: "archive", url: writing.href })}
            className="mt-5 inline-flex font-mono text-fluid-caption uppercase tracking-widest text-accent transition-colors hover:text-ink"
          >
            {writing.publication} // archive ↗
          </a>
        </div>
        <ol className="border-t border-hairline">
          {articles.map((article, index) => (
            <li key={article.href} className="border-b border-hairline">
              <a
                href={article.href}
                target="_blank"
                rel="noreferrer"
                onClick={() => trackEvent("article_click", { article_title: article.title, location: "article", url: article.href })}
                className="group grid gap-2 py-5 transition-colors hover:text-accent sm:grid-cols-[2.5rem_1fr_auto] sm:items-baseline sm:gap-4"
              >
                <span className="font-mono text-fluid-caption text-mute">0{index + 1}</span>
                <span className="font-display text-fluid-base font-semibold text-ink transition-colors group-hover:text-accent">{article.title}</span>
                <span className="font-mono text-fluid-caption text-mute"><time dateTime={article.publishedAt}>{article.date}</time> · {article.readTime}</span>
              </a>
            </li>
          ))}
        </ol>
      </Reveal>
    </Section>
  );
}
