const fs = require("fs");
let errors = [];
for (const file of ["index.html", "about.html", "models.html", "design.html", "services.html"]) {
  const html = fs.readFileSync(file, "utf8");
  for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const path = match[1].split("#")[0];
    if (path && !/^(https?:|mailto:|tel:)/.test(path) && !fs.existsSync(path)) {
      errors.push(file + ": " + path);
    }
  }
  if (!html.includes('aria-current="page"')) errors.push(file + ": missing active navigation");
  console.log("Checked " + file);
}
if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log("All local links and assets exist.");
