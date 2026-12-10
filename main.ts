// CommonJS keeps this plain-JavaScript entrypoint runnable directly on Node 22.
const { mkdirSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');

const entry = "BTC/USD falls to $49,120 at Friday's Dec 11 close as the Fed's 25bp hike and dots for two more 2027 hikes cap the bounce below $51,570 realized price.";

try {
  const length = [...entry].length;
  if (length < 1 || length > 160 || !entry.trim()) {
    throw new Error('Entry must contain 1–160 code points and non-whitespace text.');
  }
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, 'entry.txt'), entry, 'utf8');
} catch (error) {
  const reason = error instanceof Error ? error.message : String(error);
  console.error(`Failed to write entry: ${reason}`);
  process.exitCode = 1;
}
