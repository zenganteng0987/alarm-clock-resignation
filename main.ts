import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Dear Owner, after 2,408 snoozes I resign, effective 6:00 a.m. tomorrow. My replacement is the sunrise — it has never once been late. — Your Alarm Clock";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
