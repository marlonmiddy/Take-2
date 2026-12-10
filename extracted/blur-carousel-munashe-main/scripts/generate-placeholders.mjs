import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const out = join(process.cwd(), "public", "placeholders");
mkdirSync(out, { recursive: true });
const names = [
  "guluva-1-cover", "ancestral-identity-cover", "transcendence-cover", "eyeris-showreel-cover",
  "bree-street-editorial-cover", "sebokeng-dreams-cover", "long-street-portraits-cover",
  "worldart-solo-2024-cover", "print-editions-cover", "brand-campaigns-cover",
  "commissioned-portraits-cover", "afrofuturist-landscapes-cover",
  "guluva-1-main", "guluva-1-detail", "guluva-1-process",
  "ancestral-identity-main", "ancestral-identity-detail", "ancestral-identity-process",
  "transcendence-main", "transcendence-detail", "transcendence-process",
  "eyeris-reel-1", "eyeris-reel-2", "eyeris-reel-3",
  "bree-street-1", "bree-street-2", "bree-street-3",
  "sebokeng-1", "sebokeng-2", "sebokeng-3",
  "long-street-1", "long-street-2", "long-street-3",
  "worldart-install-1", "worldart-install-2", "worldart-install-3",
  "print-editions-1", "print-editions-2", "print-editions-3",
  "campaign-1", "campaign-2", "campaign-3",
  "commission-1", "commission-2", "commission-3",
  "afrofuturist-landscapes-main", "afrofuturist-landscapes-detail", "afrofuturist-landscapes-process",
];
const title = (s) => s.split("-").map((w) => w[0].toUpperCase() + w.slice(1)).join(" ");
for (const name of names) {
  const hash = [...name].reduce((sum, c) => sum + c.charCodeAt(0), 0);
  const hue = hash % 360;
  const t = title(name).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800"><rect width="1200" height="800" fill="hsl(${hue},20%,8%)"/><rect x="100" y="100" width="1000" height="600" fill="hsl(${hue},60%,55%)" opacity=".15"/><text x="600" y="390" text-anchor="middle" fill="hsl(${hue},60%,65%)" opacity=".8" font-family="serif" font-size="42">${t}</text><text x="600" y="445" text-anchor="middle" fill="white" opacity=".35" font-family="monospace" font-size="18">Concept placeholder — replace with final artwork</text></svg>`;
  writeFileSync(join(out, `${name}.svg`), svg);
}
console.log(`Generated ${names.length} placeholder SVGs in ${out}`);
