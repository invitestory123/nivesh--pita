import { cpSync, existsSync, renameSync, rmSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();
const distDir = resolve(root, "dist");
const clientDir = resolve(distDir, "client");
const clientIndex = resolve(clientDir, "index.html");
const tmpDir = resolve(root, ".dist-static-tmp");

if (!existsSync(clientIndex)) {
  console.log("[prepare-static] No dist/client/index.html found; leaving build output as-is.");
  process.exit(0);
}

rmSync(tmpDir, { recursive: true, force: true });
cpSync(clientDir, tmpDir, { recursive: true });
rmSync(distDir, { recursive: true, force: true });
renameSync(tmpDir, distDir);

console.log("[prepare-static] Flattened static build output into dist/ with index.html.");
