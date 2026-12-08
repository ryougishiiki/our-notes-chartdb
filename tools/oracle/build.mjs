import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

const here = dirname(fileURLToPath(import.meta.url));
const vendorRoot = join(here, "vendor");
const lock = JSON.parse(readFileSync(join(here, "vendor.json"), "utf8"));

for (const { name, commit, sha256 } of lock.repositories) {
  for (const [path, expected] of Object.entries(sha256)) {
    const source = readFileSync(join(vendorRoot, name, path));
    const actual = createHash("sha256").update(source).digest("hex");
    if (actual !== expected) {
      throw new Error(`Vendored parser checksum mismatch: ${name}/${path} (pinned at ${commit})`);
    }
  }
}

await build({
  entryPoints: [join(here, "oracle_main.ts")],
  bundle: true,
  platform: "node",
  format: "cjs",
  target: "node20",
  outfile: join(here, "oracle.cjs"),
  logLevel: "warning",
  alias: {
    "@haneoka/cassiopeia": join(here, "cassiopeia-shim.ts"),
  },
});
console.log("built", join(here, "oracle.cjs"));
