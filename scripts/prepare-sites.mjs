import { cp, mkdir, rm, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const scriptsDirectory = dirname(fileURLToPath(import.meta.url));
const projectDirectory = resolve(scriptsDirectory, "..");
const openNextDirectory = join(projectDirectory, ".open-next");
const distDirectory = join(projectDirectory, "dist");

if (dirname(distDirectory) !== projectDirectory) {
  throw new Error("Refusing to prepare a dist directory outside the project.");
}

await rm(distDirectory, { recursive: true, force: true });
await cp(openNextDirectory, distDirectory, { recursive: true });
await mkdir(join(distDirectory, "server"), { recursive: true });
await writeFile(
  join(distDirectory, "server", "index.js"),
  'export { default } from "../worker.js";\nexport * from "../worker.js";\n',
);
