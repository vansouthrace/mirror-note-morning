// Mirror Note — writes one short bathroom-mirror note to /output/entry.txt.
// Node 22+, standard library only. MAKEFUN_OUTPUT_DIR stands in for /output locally.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The note itself: a shared scene from last night, a punchline, and the kettle
// already on. Short enough to read through sleepy eyes, warm without declaring it.
const NOTE = "You snored in Morse code last night. It spelled 'make tea' — so I did.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

if (NOTE.length < 1 || NOTE.length > 140) {
  throw new Error(`note must be 1-140 characters, got ${NOTE.length}`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), NOTE + '\n', 'utf8');
console.log(`entry.txt written (${NOTE.length} characters)`);
