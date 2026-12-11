import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* Three ingredients, one trick: patience — the undisturbed char. */
const line =
  "Char 4 wedges of 1 small cabbage cut-side down in 40g foaming butter, 8 min undisturbed; brush with 2 tbsp white miso: silky, caramelised, steakhouse-rich.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
