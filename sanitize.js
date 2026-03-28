// sanitize.js
const fs = require("fs");
const path = require("path");

function sanitizeAll(dir) {
  const items = fs.readdirSync(dir);

  for (const item of items) {
    // Skip git and node_modules entirely
    if (item === ".git" || item === "node_modules") continue;

    const oldPath = path.join(dir, item);
    let newPath = oldPath;

    // 1. Physically rename the file or folder if it contains the blocked words
    if (item.toLowerCase().includes("shit")) {
      const newItemName = item
        .replace(/get-shit-done/gi, "get-stuff-done")
        .replace(/get shit done/gi, "get stuff done");

      if (newItemName !== item) {
        newPath = path.join(dir, newItemName);
        fs.renameSync(oldPath, newPath);
      }
    }

    const stats = fs.statSync(newPath);

    // 2. If it is a directory, crawl inside it
    if (stats.isDirectory()) {
      sanitizeAll(newPath);
    }
    // 3. If it is a file we care about, scrub the text inside it
    else if (/\.(md|js|cjs|json|txt|ts|yml|yaml)$/.test(newPath)) {
      const content = fs.readFileSync(newPath, "utf8");
      const newContent = content
        .replace(/get shit done/gi, "get stuff done")
        .replace(/get-shit-done/gi, "get-stuff-done");

      if (content !== newContent) {
        fs.writeFileSync(newPath, newContent);
      }
    }
  }
}

sanitizeAll(".");
console.log("Sanitization complete: Folders renamed and files scrubbed.");
