// Cat's Out-of-Office — one-line auto-reply written by the cat
// while its human is away on vacation.
//
// The joke is built from three beats, each a piece of feline
// administration: the human's absence, the cat's first personnel
// decisions as the new authority in the house, and the fate of
// the reader's email under the new regime.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Beat one: the formal out-of-office facts, as the cat sees them.
const absence: string =
  "My human is on vacation until Monday and left me in charge";

// Beat two: the new management's first acts. The houseplant, which
// never chased anyone, rises. The vacuum, the loudest enemy in the
// building, falls.
const firstDecrees: string[] = [
  "I've promoted the houseplant",
  "demoted the vacuum",
];

// Beat three: where the reader's email now sits in the queue —
// under review, from the highest seat in the house.
const emailFate: string =
  "your email will be reviewed from the top of the fridge";

function joinDecrees(decrees: string[]): string {
  return decrees.join(", ");
}

function composeAutoReply(): string {
  const decrees: string = joinDecrees(firstDecrees);
  return `${absence}: ${decrees}, and ${emailFate}.`;
}

function checkGate(line: string): void {
  const length: number = [...line].length;
  if (length < 1 || length > 200) {
    throw new Error(`auto-reply must be 1-200 characters, got ${length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("auto-reply must not be only white space");
  }
  // The entry is judged as a single line, so refuse to ever emit
  // a reply that smuggles in a line break of its own.
  if (/[\r\n]/.test(line)) {
    throw new Error("auto-reply must be exactly one line");
  }
}

function outputPath(): string {
  const override: string | undefined = process.env.ENTRY_OUTPUT_PATH;
  return override && override.length > 0 ? override : "/output/entry.txt";
}

function main(): void {
  const line: string = composeAutoReply();
  checkGate(line);
  const target: string = outputPath();
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, line + "\n", "utf8");
}

main();
