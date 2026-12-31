// Minified bundle to reduce worker size / 1101 risk.
// Dashboard and portal HTML stay remote at runtime; do not bundle them beside the worker.
import { execSync } from "node:child_process";
execSync("npx -y esbuild worker.js --bundle --minify --format=esm --external:cloudflare:sockets --outfile=worker.min.js", { stdio: "inherit" });
console.log("Built worker.min.js");
