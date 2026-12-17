// Self-Incriminating Bug Lines: writes one bug-report subject line to
// /output/entry.txt. The reporter is obviously the one at fault, and
// the line stays a single sentence so the punch lands immediately.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "BUG: Password reset email never arrives at the fake address " +
  "I invented to protect my privacy";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n", "utf8");
