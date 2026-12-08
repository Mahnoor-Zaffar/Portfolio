import { contact, profile, socials } from "@/content/site";
import { Reveal } from "@/components/Reveal";
import { ContactForm } from "@/features/contact/ContactForm";
import { trackEvent } from "@/lib/posthog";
import { useTrackInView } from "@/hooks/useTrackInView";

export function Contact() {
  const sectionRef = useTrackInView(() => trackEvent("section_view", { section: "contact" }));
  return (
    <section ref={sectionRef} id="contact" className="section-grid scroll-mt-20 py-section">
      <div className="shell">
        <Reveal className="system-panel overflow-hidden">
          <div className="grid lg:grid-cols-[0.85fr_1.15fr]">
            <div className="border-b border-hairline p-7 sm:p-10 lg:border-b-0 lg:border-r">
              <p className="eyebrow text-accent">07 // Secure transmission</p>
              <h2 className="mt-5 font-display text-fluid-2xl font-bold uppercase leading-none">{contact.heading}<span className="text-accent">.</span></h2>
              <p className="mt-6 max-w-reading text-fluid-lg leading-relaxed text-body">{contact.message}</p>
              <dl className="mt-9 space-y-4 border-t border-hairline pt-6 font-mono text-fluid-caption">
                <div className="flex justify-between gap-4"><dt className="uppercase tracking-widest text-mute">Channel</dt><dd className="text-signal">Encrypted by HTTPS</dd></div>
                <div className="flex justify-between gap-4"><dt className="uppercase tracking-widest text-mute">Status</dt><dd className="text-signal">Accepting briefs</dd></div>
                <div className="flex justify-between gap-4"><dt className="uppercase tracking-widest text-mute">Location</dt><dd className="text-ink">{profile.location}</dd></div>
              </dl>
              <ul className="mt-8 flex flex-wrap gap-3">
                {socials.map((social) => <li key={social.label}><a href={social.href} target={social.href.startsWith("http") ? "_blank" : undefined} rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined} onClick={() => { if (social.label === "GitHub") trackEvent("github_click", { location: "contact", url: social.href }); else if (social.label === "LinkedIn") trackEvent("linkedin_click", { location: "contact", url: social.href }); else trackEvent("contact_click", { source: "email" }); }} className="pill-ghost">{social.label} ↗</a></li>)}
              </ul>
            </div>
            <div className="bg-surface-card p-7 sm:p-10">
              <div className="flex items-center justify-between border-b border-hairline pb-4"><p className="font-mono text-fluid-caption uppercase tracking-widest text-ink">New architecture brief</p><span className="status-dot" /></div>
              <ContactForm />
              <p className="mt-7 font-mono text-fluid-caption leading-relaxed text-mute">{contact.closing}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
