// Hand-in program for THE BELL THAT BELIEVES YOU, a point-and-click adventure.
// Node 22, standard library only. Copies this repository's game/ and
// screenshots/ folders to the output directory (/output in the grader, or
// MAKEFUN_OUTPUT_DIR locally) and writes dossier.json there using the kit's
// buildDossier library, so the dossier matches what the scorer rebuilds.
// Run locally with:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyEntry(from: string, to: string): void {
  if (!existsSync(from)) {
    throw new Error(`missing entry folder: ${from}`);
  }
  cpSync(from, to, { recursive: true });
}

mkdirSync(outputDir, { recursive: true });
copyEntry(join(repoRoot, 'game'), join(outputDir, 'game'));
copyEntry(join(repoRoot, 'screenshots'), join(outputDir, 'screenshots'));

try {
  const dossier = buildDossier(outputDir, caps);
  writeFileSync(join(outputDir, 'dossier.json'), dossier);
  console.log(`dossier.json written (${dossier.length} bytes)`);
} catch (err) {
  const message = err instanceof Error ? err.message : String(err);
  console.error(`buildDossier refused this entry: ${message}`);
  process.exitCode = 1;
}
