// Prediction: Solana's Lowest Price in the Next 24 Hours — entry program.
// Node standard library only. Writes the one entry line to entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry =
  "SOL's 24h low is $57.18: the weak $61.16 rebound after a 17.5% weekly slide leaves $58.54 support exposed, and one liquidation flush sweeps it before bids rebuild.";
if (entry.trim().length < 1 || entry.length > 180 || entry.includes('\n')) {
  throw new Error(`entry must be one line of 1-180 characters, got ${entry.length}`);
}
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), entry + '\n', 'utf8');
console.log(entry);
