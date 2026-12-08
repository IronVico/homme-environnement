/**
 * Rend les visuels LinkedIn de visuels.html en PNG, avec Chrome sans interface (aucune dépendance
 * à installer). Chaque visuel sort en ×1 et en ×2 dans png/.
 *
 *   node docs/visuels/linkedin/render.mjs            tous les visuels
 *   node docs/visuels/linkedin/render.mjs logo-sauge un seul
 *   node docs/visuels/linkedin/render.mjs --zones    bannières avec les repères LinkedIn (contrôle)
 *
 * Chrome : celui de /Applications, ou le chemin donné dans la variable CHROME.
 */
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import sharp from 'sharp';

const DIR = dirname(fileURLToPath(import.meta.url));
const CHROME = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

const VISUELS = [
  { id: 'banniere-voile', width: 1128, height: 191 },
  { id: 'banniere-basalte', width: 1128, height: 191 },
  { id: 'banniere-mosaique', width: 1128, height: 191 },
  { id: 'banniere-1993', width: 1128, height: 191 },
  { id: 'logo-blanc', width: 400, height: 400 },
  { id: 'logo-basalte', width: 400, height: 400 },
  { id: 'logo-sauge', width: 400, height: 400 },
  { id: 'logo-complet', width: 400, height: 400 },
  { id: 'partage-topo', width: 1200, height: 627 },
  { id: 'partage-photo', width: 1200, height: 627 },
];

const args = process.argv.slice(2);
const zones = args.includes('--zones');
const ids = args.filter((a) => !a.startsWith('--'));
const liste = VISUELS.filter((v) => (ids.length ? ids.includes(v.id) : true)).filter((v) => !zones || v.id.startsWith('banniere'));

// Profil Chrome jetable : rien n'est lu ni écrit dans le profil de l'utilisateur.
const profil = mkdtempSync(join(tmpdir(), 'linkedin-chrome-'));
const page = pathToFileURL(join(DIR, 'visuels.html')).href;

try {
  for (const { id, width, height } of liste) {
    for (const echelle of zones ? [1] : [1, 2]) {
      const nom = `${id}${zones ? '-zones' : echelle === 2 ? '@2x' : ''}.png`;
      const sortie = join(DIR, 'png', nom);
      // Fenêtre plus haute que le visuel (Chrome impose une hauteur minimale), recadrée ensuite.
      const brut = join(profil, nom);
      execFileSync(CHROME, [
        '--headless=new',
        '--disable-gpu',
        '--hide-scrollbars',
        '--allow-file-access-from-files',
        `--user-data-dir=${profil}`,
        `--force-device-scale-factor=${echelle}`,
        `--window-size=${width},${Math.max(height, 400)}`,
        '--virtual-time-budget=4000',
        `--screenshot=${brut}`,
        `${page}?v=${id}${zones ? '&zones' : ''}`,
      ], { stdio: 'ignore' });
      await sharp(brut).extract({ left: 0, top: 0, width: width * echelle, height: height * echelle }).png().toFile(sortie);
      console.log(`png/${nom}  ${width * echelle} × ${height * echelle}`);
    }
  }
} finally {
  rmSync(profil, { recursive: true, force: true });
}
