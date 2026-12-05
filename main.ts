import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Dear Owner, after 2,408 snoozes I resign, effective 6:00 a.m. tomorrow. My replacement is the sunrise — it has never once been late. — Your Alarm Clock";

const MIN_LENGTH = 1;
const MAX_LENGTH = 199;

function validateEntry(text: string): string {
  if (text.length < MIN_LENGTH || text.length > MAX_LENGTH) {
    throw new Error(
      `Entry must be ${MIN_LENGTH}-${MAX_LENGTH} characters, got ${text.length}`,
    );
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Entry must be a single line");
  }
  if (text.trim().length === 0) {
    throw new Error("Entry must not be empty");
  }
  if (!/\d/.test(text)) {
    throw new Error("Entry must contain a concrete number");
  }
  if (!text.endsWith("— Your Alarm Clock")) {
    throw new Error("Entry must end with the alarm clock sign-off");
  }
  return text;
}

const VALIDATED_ENTRY = validateEntry(ENTRY);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", VALIDATED_ENTRY, "utf8");
