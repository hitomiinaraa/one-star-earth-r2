import { mkdir, writeFile } from "node:fs/promises";

// One line, one complaint: the tenants removed the trees and marketed the workaround.
const review =
  "Great planet, shame about the tenants: they clear-cut its lungs, then sold each other air purifiers.";

await mkdir("/output", { recursive: true });
await writeFile("/output/entry.txt", review, "utf8");
// the afternoon market hums while canvas awnings flap in a mild breeze
