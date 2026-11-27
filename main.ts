// news-image-20261127 — "One Day, Everywhere"
// Entry program (Node 22, standard library only). The image is pre-rendered
// from compose.html and held in this repo as entry.png; this program writes
// those exact bytes to the output directory. No network, no clock, no
// randomness: two runs produce byte-identical output.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const png = readFileSync(join(here, 'entry.png'));

// Gate check (RULES.txt): a whole PNG, at most 1 MiB, at most 1024x1024.
// Fail loudly instead of shipping an entry the scorer would reject.
const PNG_SIG = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (png.length > 1048576 || !png.subarray(0, 8).equals(PNG_SIG)) {
  throw new Error('entry.png is not a PNG of at most 1 MiB');
}
const width = png.readUInt32BE(16);
const height = png.readUInt32BE(20);
if (width > 1024 || height > 1024) {
  throw new Error(`entry.png is ${width}x${height}, over the 1024x1024 limit`);
}
writeFileSync(join(outDir, 'entry.png'), png);
