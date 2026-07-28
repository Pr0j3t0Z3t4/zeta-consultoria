import { cp, mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const root = process.cwd();
const dist = resolve(root, "dist");
const server = resolve(dist, "server");
const metadata = resolve(dist, ".openai");

await mkdir(server, { recursive: true });
await mkdir(metadata, { recursive: true });

await writeFile(
  resolve(server, "index.js"),
  `export default {
  async fetch(request, env) {
    return env.ASSETS.fetch(request);
  },
};
`,
  "utf8",
);

await cp(
  resolve(root, ".openai", "hosting.json"),
  resolve(metadata, "hosting.json"),
);
