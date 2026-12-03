// Sell Sunscreen to a Vampire — v2 (fix round)
// (u-azazex-sell-sunscreen-to-a-vampire-77171bae)
// Writes one line to /output/entry.txt: the line that gets a vampire to buy sunscreen.
// Deterministic: the entry text is fixed. No network, no input, no secrets.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `Saturday at noon, your daughter's soccer final. SPF 50: be the vampire dad on the sideline — not the smoke drifting over it.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
