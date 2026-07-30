import { cp, mkdir, readdir, rm } from "node:fs/promises";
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
await mkdir(join(distDirectory, "server"), { recursive: true });

const openNextEntries = await readdir(openNextDirectory, {
  withFileTypes: true,
});

for (const entry of openNextEntries) {
  if (entry.name === "assets") {
    continue;
  }

  const targetName = entry.name === "worker.js" ? "index.js" : entry.name;
  await cp(
    join(openNextDirectory, entry.name),
    join(distDirectory, "server", targetName),
    { recursive: entry.isDirectory() },
  );
}

await cp(
  join(openNextDirectory, "assets"),
  join(distDirectory, "assets"),
  { recursive: true },
);
