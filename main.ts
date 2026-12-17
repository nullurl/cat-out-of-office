// Cat's Out-of-Office: one auto-reply, written by the cat left in charge.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 200;

// The reply is built in three beats: the handover, the cat's handling
// policy for anything urgent, and the one condition that gets a reply.
const handover =
  "Out of office: my human is on vacation and left me in charge.";
const policy =
  "Urgent matters will be knocked off the desk, stared at silently at 3 a.m.,";
const condition = "and answered only once my food bowl has been refilled.";

function composeReply(): string {
  const line = [handover, policy, condition].join(" ");
  if (line.length > MAX_CHARS) {
    throw new Error(`reply is ${line.length} chars, over the ${MAX_CHARS} limit`);
  }
  return line;
}

function main(): void {
  const reply = composeReply();
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, reply + "\n", "utf8");
  console.log(reply);
  console.log(`(${reply.length} characters)`);
}

main();
