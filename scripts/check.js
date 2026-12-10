const fs = require("fs");
const requiredFiles = ["index.html", "style.css", "script.js"];
let failed = false;

for (const file of requiredFiles) {
  if (!fs.existsSync(file)) {
    console.error(`FAIL: Missing required file: ${file}`);
    failed = true;
  } else {
    console.log(`PASS: Found ${file}`);
  }
}

if (!failed) {
  const html = fs.readFileSync("index.html", "utf8");
  const checks = [
    ["HTML document declaration", /<!doctype html>/i],
    ["Responsive viewport", /name=["']viewport["']/i],
    ["Main content", /<main[\s>]/i],
    ["About section", /id=["']about["']/i],
    ["Skills section", /id=["']skills["']/i],
    ["Projects section", /id=["']projects["']/i],
    ["Contact section", /id=["']contact["']/i],
    ["Stylesheet reference", /href=["']style\.css["']/i],
    ["JavaScript reference", /src=["']script\.js["']/i]
  ];
  for (const [label, pattern] of checks) {
    if (pattern.test(html)) console.log(`PASS: ${label}`);
    else { console.error(`FAIL: ${label}`); failed = true; }
  }
}

if (failed) process.exit(1);
console.log("All portfolio checks passed.");
