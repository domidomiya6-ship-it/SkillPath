// Copies strictly public frontend assets into dist/ for Vercel static hosting.
// Keeps server/, supabase/, tools/, tests, docs, and config files out of the CDN output.
const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const DIST = path.join(ROOT, "dist");
const PUBLIC_EXT = new Set([".html", ".css", ".js", ".svg", ".png", ".jpg", ".jpeg", ".webp", ".ico", ".json", ".woff", ".woff2", ".txt"]);
const BLOCKED_ROOT_FILES = new Set([
  "package.json",
  "package-lock.json",
  "bun.lock",
  "metadata.json",
  "vercel.json",
  "DISCOVER_SKILLS_UPDATE_README.txt"
]);
const PUBLIC_DIRS = ["data", "assets", "images"];

function isPublicRootFile(name) {
  if (name.startsWith(".")) return false;
  if (BLOCKED_ROOT_FILES.has(name)) return false;
  if (/\.test\.js$/i.test(name)) return false;
  return PUBLIC_EXT.has(path.extname(name).toLowerCase());
}

function copyDirFiltered(srcDir, destDir) {
  fs.mkdirSync(destDir, { recursive: true });
  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
    if (entry.name.startsWith(".")) continue;
    const srcPath = path.join(srcDir, entry.name);
    const destPath = path.join(destDir, entry.name);
    if (entry.isDirectory()) {
      copyDirFiltered(srcPath, destPath);
    } else if (entry.isFile() && !/\.test\.js$/i.test(entry.name)) {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function buildStatic() {
  fs.rmSync(DIST, { recursive: true, force: true });
  fs.mkdirSync(DIST, { recursive: true });

  let count = 0;
  for (const entry of fs.readdirSync(ROOT, { withFileTypes: true })) {
    if (entry.isFile() && isPublicRootFile(entry.name)) {
      fs.copyFileSync(path.join(ROOT, entry.name), path.join(DIST, entry.name));
      count++;
    }
  }

  for (const dirName of PUBLIC_DIRS) {
    const srcDir = path.join(ROOT, dirName);
    if (fs.existsSync(srcDir) && fs.statSync(srcDir).isDirectory()) {
      copyDirFiltered(srcDir, path.join(DIST, dirName));
      count++;
    }
  }

  console.log(`Built static frontend into dist/ (${count} root entries copied).`);
}

if (require.main === module) {
  buildStatic();
}

module.exports = { buildStatic, isPublicRootFile };
