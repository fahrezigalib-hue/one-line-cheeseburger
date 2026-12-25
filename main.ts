import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "Toasted bun, smashed beef, American cheese, diced onion, pickles, ketchup, mustard, salt: wrap it tight for one minute so it steams like the real thing.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n");
