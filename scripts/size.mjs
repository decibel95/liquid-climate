// Prints the raw and gzip size of dist/liquid-climate.js and fails above LIMIT.
import { readFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';

// History of the limit: 360,000 B raw, raised by Thom on 2026-11-26 for the Polish language (0.13.0).
// Raised to 375,000 B raw for the liquid-core 0.8.0 bump (0.14.0): 367,159 B measured, new core spark, confirm, keypad
// and action code and strings plus our own Polish copies of them.
// Raised to 385,000 B raw for the 0.14.0 base editor (piece B): 376,025 B measured, list sensor rows, free write delay
// and hold fields and their strings in 7 languages; room left for the tile, badge and cluster editor sections.
// 0.14.0 group 4 (tile, badge, cluster editor sections): measured 394,503 B, old limit 385,000 B, new 400,000 B.
// 0.15.0 liquid-core 0.9.0 bump (piece A): measured 419,462 B, old limit 400,000 B, new 430,000 B. The growth is core
// 0.9's string table (61 keys in 6 languages, not tree-shaken) plus our own Polish copies of them, the larger
// editorStyles and the preset number field; the pickers, the action editor and YAML are tree-shaken out.
// Piece B (core chrome) added about 4.7 KB more: 419,462 B -> 424,115 B raw, still under the 430,000 B limit.
const LIMIT = 430_000;

const file = new URL('../dist/liquid-climate.js', import.meta.url);
const data = readFileSync(file);
const raw = data.length;
const gzip = gzipSync(data, { level: 9 }).length;
console.log(`dist/liquid-climate.js: ${raw} B raw, ${gzip} B gzip (limit ${LIMIT} B raw)`);
if (raw > LIMIT) {
  console.error(`SIZE FAIL: ${raw - LIMIT} B over the limit`);
  process.exit(1);
}
console.log(`SIZE OK: ${LIMIT - raw} B left`);
