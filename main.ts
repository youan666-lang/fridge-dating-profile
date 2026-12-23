// Your fridge writes your dating profile: one funny line, 200 characters max.
// The evidence: three mustards, no ketchup, and leftovers rebranded as meal prep.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  "Emotionally available-ish: three mustards, no ketchup, a brave little spinach from March, and leftovers I keep calling 'meal prep' so we both feel better.";

if (line.includes('\n')) throw new Error('the profile must be one line');
if (line.length > 200) throw new Error(`the profile rambled: ${line.length} characters, gate is 200`);
if (line.length < 90) throw new Error('the profile ended before the evidence landed');
if (!/mustards/.test(line)) throw new Error('the fridge forgot the mustards');
if (!/spinach/.test(line)) throw new Error('the fridge forgot the spinach');
if (!/meal prep/.test(line)) throw new Error('the fridge forgot the leftovers rebrand');
if (/https?:|www\.|#/.test(line)) throw new Error('plain text only: no URLs or hashtags');
if (line !== line.trim()) throw new Error('the line left stray spaces at the edges');
if (line.includes('  ')) throw new Error('the line stumbled over a double space');
if (!line.endsWith('feel better.')) throw new Error('the punchline must land late');
if (!/no ketchup/.test(line)) throw new Error('the fridge forgot the missing ketchup');

const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line + '\n');
console.log(`fridge profile handed in (${line.length}/200 characters):`);
console.log(line);
