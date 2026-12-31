// Warns when encoded/dist copies look older than the source modules.
import { statSync, existsSync } from "node:fs";
const sources = ["worker.js","src/api.js","src/config.js","src/db.js","src/tunnel.js"];
const outputs = ["worker.encoded.js","dist_encoded/worker.js"];
const newest = Math.max(...sources.filter(existsSync).map(f=>statSync(f).mtimeMs));
for (const o of outputs) {
  if (existsSync(o) && statSync(o).mtimeMs < newest) console.warn(`STALE: ${o} is older than source; re-run npm run encode`);
}
console.log("sync check done");
