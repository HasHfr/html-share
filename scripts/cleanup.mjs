// Removes shared files whose expiry date has passed. Run by the Publish workflow every hour.
import { readFileSync, writeFileSync, rmSync } from "node:fs";

const manifest = JSON.parse(readFileSync("files.json", "utf8"));
const now = Date.now();
const keep = [];

for (const item of manifest) {
  if (item.expires && new Date(item.expires).getTime() <= now) {
    if (/^[a-z0-9-]+$/.test(item.id)) rmSync(`s/${item.id}`, { recursive: true, force: true });
    console.log(`Removed expired: ${item.id}`);
  } else {
    keep.push(item);
  }
}

if (keep.length !== manifest.length) {
  writeFileSync("files.json", JSON.stringify(keep, null, 2) + "\n");
}
