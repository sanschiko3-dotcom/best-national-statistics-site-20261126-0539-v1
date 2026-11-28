// Nusantara Stats entrypoint (Node 22, standard library only): hands the static site in.
// It copies app/ and screenshots/ from beside this file into the output directory and
// writes dossier.json with the kit's vendored buildDossier, byte for byte as the scorer
// rebuilds it. Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// The output directory is created fresh by the copy below; buildDossier refuses an entry
// whose screenshots/ holds no image, so the four real renders must be present first.
// app/data.js keeps the neighbour series compact (one line per indicator) so the
// regional comparison data stays readable in the repository without inflating it.
import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
const shots = readdirSync(join(out, 'screenshots')).filter((name) => !name.startsWith('.'));
if (shots.length === 0) throw new Error('main.ts: screenshots/ holds no image yet; capture the four real renders first');
writeFileSync(join(out, 'dossier.json'), buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
}));
