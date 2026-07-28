import { cp, mkdir, rm } from "node:fs/promises";
import { resolve } from "node:path";

const root = process.cwd();
const output = resolve(root, "out");
const publishedEntries = [
  "_next",
  "contato",
  "exclusao-de-dados",
  "politica-de-privacidade",
  "termos-de-uso",
  "404.html",
  "index.html",
  "index.txt",
  "robots.txt",
  "sitemap.xml",
  ".nojekyll",
];

for (const entry of publishedEntries) {
  await rm(resolve(root, entry), { recursive: true, force: true });
}

await mkdir(root, { recursive: true });
await cp(output, root, { recursive: true, force: true });

console.log("Exportação estática copiada para a raiz do repositório.");
