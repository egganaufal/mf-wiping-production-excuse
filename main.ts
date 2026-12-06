// The Excuse You Blurt Out After Wiping Production
// make.fun bounty u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae
//
// The entry is one spoken line: the excuse a developer blurts out in the
// first second after deleting the production database. The judge pairs lines
// and keeps the funniest, weighing on-subject voice, comic surprise, real
// developer texture (migrations, backups, replicas, staging) and a joke that
// lands inside the line itself.
//
// This line turns on the replica: the one safety net that was working
// perfectly — so perfectly that it faithfully copied the disaster. It sounds
// like something said out loud before the brain catches up, and the laugh
// arrives on the last three words.
//
// The program writes the line, and only the line, to entry.txt in the
// output directory (MAKEFUN_OUTPUT_DIR, or /output). No trailing newline:
// the gate counts every character, and the line is 77 of the 140 allowed.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "On the bright side, the replica worked perfectly — it deleted everything too.";

// The gate counts every character, so refuse loudly rather than hand in a
// line the judge would truncate: a silent over-long line fails the whole
// entry, while a crash here is caught by the local run before submit.
if (LINE.length > 140) {
  throw new Error(`entry line is ${LINE.length} chars, over the 140-char gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
