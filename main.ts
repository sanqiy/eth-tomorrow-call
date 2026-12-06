import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// ETH $1,348.21 on 2026-12-06 09:45 CST, 24h -1.34%: drifting down with BTC, no catalyst into the weekend.
const TEXT =
  "ETH closes tomorrow at $1,318. Thin weekend liquidity plus BTC's flat drift keeps sellers in control, with no catalyst until Monday. Wrong if ETH reclaims $1,380.";

function validate(text: string): void {
  const sentences = text.split(/(?<=[.!?])\s+/).filter(Boolean);
  if (sentences.length > 3) {
    throw new Error(`Entry has ${sentences.length} sentences, over the 3-sentence limit`);
  }
  if (!/\$\d[\d,]*/.test(text)) {
    throw new Error("Entry must contain an exact price call");
  }
  if (text.includes("\n") || text.trim() !== text) {
    throw new Error("Entry must be a single block with no leading/trailing whitespace");
  }
}

validate(TEXT);
const out = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, TEXT);
