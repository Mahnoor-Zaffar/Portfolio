import { describe, it, expect } from "vitest";
import { profile, nav, projects, skills, socials, career, capabilities, leadership, writing, featuredWork, upstreamWork, hero } from "@/content/site";

describe("site content", () => {
  it("has core profile fields", () => {
    expect(profile.fullName).toBeTruthy();
    expect(profile.role).toBeTruthy();
    expect(profile.email).toMatch(/@/);
    expect(profile.role).toBe("Backend & AI Engineer");
    expect(profile.experience).toBe("3+ years");
  });

  it("exposes a résumé download path", () => {
    expect(profile.resumeUrl).toBe("/resume.pdf");
  });

  it("nav links all point to the new in-page journey", () => {
    expect(nav.length).toBeGreaterThan(0);
    expect(nav.some((l) => l.href === "#systems")).toBe(true);
    expect(nav.some((l) => l.href === "#leadership")).toBe(true);
    expect(nav[0]).toEqual({ label: "Work", href: "#featured-work" });
    for (const link of nav) {
      expect(link.label).toBeTruthy();
      expect(link.href.startsWith("#")).toBe(true);
    }
  });

  it("puts evidence-first work in the hero path", () => {
    expect(hero.headline).toBe("I build real-time AI systems that recover from failures and can be measured.");
    expect(hero.primaryAction).toBe("View case studies");
    expect(featuredWork.items.map((project) => project.name)).toEqual(["CuePilot", "Tayari.ai"]);
    expect(featuredWork.items[0].evidenceHref).toContain("docs/METRICS.semantic.md");
    expect(featuredWork.items[1].evidenceLabel).toBe("View source");
  });

  it("links the verified upstream contribution record", () => {
    expect(upstreamWork.description).toContain("35 merged pull requests across 13 public repositories");
    expect(upstreamWork.items).toHaveLength(3);
    expect(upstreamWork.items[2].href).toBe("https://github.com/OWASP/legacy2mcp/pull/488");
    expect(upstreamWork.record.href).toBe("https://github.com/Mahnoor-Zaffar/oss-contributions");
  });

  it("keeps four evidence-based system case studies", () => {
    expect(projects.items.map((project) => project.name)).toEqual(["Tayari.ai", "CuePilot", "ContainerOps AI", "LinkedKraft"]);
    for (const p of projects.items) {
      expect(p.name).toBeTruthy();
      expect(p.role).toBeTruthy();
      expect(p.scope).toBeTruthy();
      expect(p.status).toBeTruthy();
      expect(p.problem.length).toBeGreaterThan(20);
      expect(p.constraints).toHaveLength(3);
      expect(p.solution.length).toBeGreaterThan(20);
      expect(p.architecture).toHaveLength(4);
      expect(p.decisions).toHaveLength(3);
      expect(p.evidence).toHaveLength(3);
      expect(p.impact.length).toBeGreaterThan(20);
      expect(p.tags.length).toBeGreaterThan(0);
      expect(p.href).toMatch(/^https?:\/\//);
    }
    const linkedKraft = projects.items.find((project) => project.name === "LinkedKraft");
    expect(JSON.stringify(linkedKraft)).not.toContain("Initial accounts");
  });

  it("links to the understated engineering notes archive", () => {
    expect(writing.href).toBe("https://mahnoorzaffar.hashnode.dev/");
    expect(writing.items.length).toBeGreaterThan(0);
    for (const article of writing.items) expect(article.href).toMatch(/^https:\/\/mahnoorzaffar\.hashnode\.dev\//);
  });

  it("skill groups are non-empty", () => {
    expect(skills.groups.length).toBeGreaterThan(0);
    for (const group of skills.groups) {
      expect(group.items.length).toBeGreaterThan(0);
    }
  });

  it("social links are absolute or mailto URLs", () => {
    for (const social of socials) {
      expect(social.href).toMatch(/^(https?:\/\/|mailto:)/);
    }
  });

  it("tells the four chapter career evolution without NDA client names", () => {
    expect(career.chapters.map((chapter) => chapter.title)).toEqual([
      "Backend foundations",
      "Full stack delivery",
      "AI systems engineering",
      "AI leadership",
    ]);
    for (const chapter of career.chapters) {
      expect(chapter.signal).toBeTruthy();
      expect(chapter.lesson.length).toBeGreaterThan(20);
      expect(chapter.unlocked.length).toBeGreaterThan(20);
    }
    const copy = JSON.stringify({ career, capabilities, leadership });
    for (const privateClient of ["Elvoro", "DataAnnotation", "Storetasker", "Humble Echo"]) {
      expect(copy).not.toContain(privateClient);
    }
  });
});
