// Granite & Frost — entry point (Node 22).
// Hands the game in: copies game/ and screenshots/ to the output directory
// (MAKEFUN_OUTPUT_DIR locally, /output in the grader) and writes dossier.json
// with the vendored make.fun library, as the kit's starter convention requires.
// Run locally:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const root = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? join(root, "out");

if (!existsSync(join(root, "game", "index.html"))) {
  console.error("game/index.html not found — nothing to build.");
  process.exit(1);
}

mkdirSync(out, { recursive: true });
cpSync(join(root, "game"), join(out, "game"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(root, "screenshots"))) {
  cpSync(join(root, "screenshots"), join(out, "screenshots"), { recursive: true });
}

// The bounty's scorer caps (from the kit): only text_max_bytes shapes the
// dossier bytes; the rest refuse an entry the scorer would refuse.
writeFileSync(
  join(out, "dossier.json"),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
    game_path_max_bytes: 1000,
  }),
);

console.log("Granite & Frost handed in to " + out + ": game/, screenshots/, dossier.json");
console.log("Play offline: open game/index.html in a desktop browser.");
