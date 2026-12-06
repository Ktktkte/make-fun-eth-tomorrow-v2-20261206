import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve paths relative to this script file, never the working directory.
const scriptDir = dirname(fileURLToPath(import.meta.url));

// Fixed one-day call for ETH on 7 December 2026. Anchored at $1,404
// (CoinGecko, 2026-12-06 ~19:10 WIB) after the sharp morning selloff.
const FORECAST =
  "ETH trades higher tomorrow, toward $1,470–$1,500. The bounce off $1,404 is no dead-cat rally: the morning flush into the $1,350–$1,380 shelf liquidated weak longs, and spot buyers absorbed the selling there instead of chasing price lower. With forced sellers exhausted, the path of least resistance is up through the thin overhead supply left by the selloff. Invalidated by a daily close below $1,360.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  if (FORECAST.length < 1 || FORECAST.length > 600) {
    throw new Error(`Forecast must be 1-600 chars, got ${FORECAST.length}`);
  }
  // Write only into the output dir (a mount — never delete it).
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), FORECAST, "utf8");
  console.log(`Wrote ${FORECAST.length}-char entry.txt (script dir: ${scriptDir})`);
}

main();
