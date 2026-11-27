// One Word for Your Wi-Fi — make.fun entry (u-tuan-muda-one-word-for-your-wi-fi-a1b4fd72)
//
// Writes a single word describing the entrant's Wi-Fi to /output/entry.txt.
// The word: "Gaslighting" — the router insists it is connected, full bars,
// everything is fine, while absolutely nothing loads. It is the most accurate
// one-word summary of home Wi-Fi: it tells you you're connected and then
// denies anything is wrong. As a network name it is the joke in itself.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "Gaslighting";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
console.log(`Wrote ${WORD.length} characters to ${join(outDir, "entry.txt")}`);
