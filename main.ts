import { mkdirSync, writeFileSync } from "node:fs";
const line = "The bug never showed up for me because I double-clicked the installer and everyone else single-clicked it, then it crashed at 9 a.m. in front of the whole sales team.";
const text = line + "\n";
mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", text);
