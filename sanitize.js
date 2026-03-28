// sanitize.js
const fs = require("fs");
const path = require("path");

function sanitizeFiles(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);

    if (fs.statSync(fullPath).isDirectory()) {
      if (!fullPath.includes(".git") && !fullPath.includes("node_modules")) {
        sanitizeFiles(fullPath);
      }
    } else if (/\.(md|js|cjs|json|txt|ts)$/.test(fullPath)) {
      let content = fs.readFileSync(fullPath, "utf8");

      let newContent = content
        .replace(/get shit done/gi, "get stuff done")
        .replace(/get-shit-done/gi, "get-stuff-done");

      if (content !== newContent) {
        fs.writeFileSync(fullPath, newContent);
      }
    }
  }
}

sanitizeFiles(".");
console.log("Sanitization complete.");
