import { profile, socials } from "@/content/site";
import { trackEvent } from "@/lib/posthog";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-accent/20 bg-canvas">
      <div className="shell grid gap-6 py-10 text-fluid-caption text-body md:grid-cols-[1fr_auto_1fr] md:items-center">
        <p className="font-mono uppercase tracking-widest">
          © {year} {profile.fullName} <span className="text-accent">//</span> AI systems online
        </p>
        <ul className="flex items-center gap-5 font-mono">
          {socials.map((social) => (
            <li key={social.label}>
              <a
                href={social.href}
                target={social.href.startsWith("http") ? "_blank" : undefined}
                rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                onClick={() => {
                  if (social.label === "GitHub") {
                    trackEvent("github_click", { location: "footer", url: social.href });
                  } else if (social.label === "LinkedIn") {
                    trackEvent("linkedin_click", { location: "footer", url: social.href });
                  } else {
                    trackEvent("contact_click", { source: "email" });
                  }
                }}
                className="transition-colors hover:text-ink"
              >
                {social.label}
              </a>
            </li>
          ))}
        </ul>
        <p className="font-mono text-mute md:text-right">React · TypeScript · Vercel</p>
      </div>
    </footer>
  );
}
