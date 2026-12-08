/**
 * Generates the social share card (Open Graph / Twitter) at public/og.png.
 * Run with: node scripts/make-og.mjs
 *
 * 1200x630 is the standard OG size. Rendered from an inline SVG so the text
 * stays crisp and on-brand (no AI-image artefacts).
 */
import sharp from "sharp";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "public/og.png");

const ACCENT = "#ffd54a";
const SIGNAL = "#61f5e9";
const BG = "#07090c";
const SURFACE = "#10161d";
const INK = "#f4f7f8";
const MUTE = "#89969e";
const LINE = "#26323a";

const svg = `
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="${BG}"/>
  <defs><pattern id="grid" width="64" height="64" patternUnits="userSpaceOnUse"><path d="M64 0H0V64" fill="none" stroke="${SIGNAL}" stroke-opacity="0.05"/></pattern></defs>
  <rect width="1200" height="630" fill="url(#grid)"/>
  <path d="M28 28H1130L1172 70V602H70L28 560Z" fill="none" stroke="${LINE}" stroke-width="2"/>

  <!-- MNR brand mark -->
  <path d="M80 72H184L208 96V192H80Z" fill="${SURFACE}" stroke="${ACCENT}" stroke-width="2"/>
  <text x="144" y="150" font-family="ui-monospace, Menlo, monospace" font-size="38" font-weight="700"
        fill="${ACCENT}" text-anchor="middle">MZ</text>

  <text x="232" y="150" font-family="ui-monospace, Menlo, monospace" font-size="26" fill="${MUTE}">
    mz://ai-architect  ·  SYSTEM ONLINE
  </text>

  <!-- Name -->
  <text x="80" y="350" font-family="Arial Narrow, Helvetica, sans-serif" font-size="104" font-weight="800"
        fill="${INK}" letter-spacing="-3">Mahnoor Zaffar<tspan fill="${ACCENT}">.</tspan></text>

  <!-- Role -->
  <text x="84" y="420" font-family="Arial Narrow, Helvetica, sans-serif" font-size="38" font-weight="600" fill="${INK}">
    Senior AI Engineer &amp; AI Solutions Architect
  </text>

  <!-- Domain tags -->
  <text x="84" y="512" font-family="ui-monospace, Menlo, monospace" font-size="30" fill="${ACCENT}">
    RAG<tspan fill="${MUTE}">  ·  </tspan>AI AGENTS<tspan fill="${MUTE}">  ·  </tspan>AUTOMATION<tspan fill="${MUTE}">  ·  </tspan>AI ARCHITECTURE
  </text>

  <!-- URL -->
  <text x="84" y="566" font-family="ui-monospace, Menlo, monospace" font-size="26" fill="${MUTE}">
    www.mahnoorzaffar.dev
  </text>
</svg>`;

await sharp(Buffer.from(svg)).png().toFile(out);
console.log("Generated public/og.png");
