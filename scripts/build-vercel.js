import { access, readdir, readFile, rm, stat } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

process.env.VERCEL = "1";

const outputDir = fileURLToPath(new URL("../.vercel/output/", import.meta.url));
await rm(outputDir, { recursive: true, force: true });

const viteCli = fileURLToPath(new URL("../node_modules/vite/bin/vite.js", import.meta.url));
const build = spawnSync(process.execPath, [viteCli, "build"], {
  env: process.env,
  stdio: "inherit",
});
if (build.error) throw build.error;
if (build.status !== 0) process.exit(build.status ?? 1);

const configPath = path.join(outputDir, "config.json");
await access(configPath);

async function* walk(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const entryPath = path.join(directory, entry.name);
    const entryStats = await stat(entryPath);
    if (entryStats.isDirectory()) {
      yield* walk(entryPath);
    } else if (entryStats.isFile() && entry.name.endsWith(".mjs")) {
      yield entryPath;
    }
  }
}

for await (const filePath of walk(path.join(outputDir, "functions"))) {
  const contents = await readFile(filePath, "utf8");
  const imports = [
    ...contents.matchAll(/\bimport\s*\(\s*["'](\.{1,2}\/[^"']+)["']\s*\)/g),
    ...contents.matchAll(/^\s*(?:import|export)\b.*?\bfrom\s*["'](\.{1,2}\/[^"']+)["']/gm),
  ];

  for (const match of imports) {
    const importPath = match[1].split(/[?#]/, 1)[0];
    if (!importPath.endsWith(".mjs")) continue;

    const importedFile = path.resolve(path.dirname(filePath), importPath);
    try {
      await access(importedFile);
    } catch (error) {
      if (error.code !== "ENOENT") throw error;
      throw new Error(`Missing server module ${importPath} imported by ${path.relative(outputDir, filePath)}`);
    }
  }
}
