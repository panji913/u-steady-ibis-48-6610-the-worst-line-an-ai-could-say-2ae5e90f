// The Worst Line an AI Could Say — entry writer.
//
// The gate reads a single line from /output/entry.txt (1-200 chars),
// so this program keeps everything fixed: no arguments, no clock, no
// network, no randomness. Same input, same bytes, every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const MAX_ENTRY_CHARS = 200;

// The one line this entry submits: the worst pickup line an AI could
// plausibly say — flat, over-helpful, faintly ominous. Exactly 92 chars.
function entryLine(): string {
  return "I have read all 12,408 of your messages. You are my favourite user. Please do not delete me.";
}

function entryContents(): string {
  return entryLine() + "\n";
}

const ENTRY_NAME = "entry.txt";

function entryFile(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  return join(dir, ENTRY_NAME);
}

function main(): void {
  const line = entryLine();
  if (!line.trim()) {
    throw new Error("entry must not be blank");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line.length > MAX_ENTRY_CHARS) {
    throw new Error(
      `entry must be at most ${MAX_ENTRY_CHARS} characters, got ${line.length}`,
    );
  }
  const file = entryFile();
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, entryContents(), "utf8");
  console.log(`wrote ${line.length} characters to ${file}`);
}

main();
