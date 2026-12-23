// Extracts one lab archive with fs-magic and shows everything that changed under lab/out
const fs = require("fs"), path = require("path");
const untar = require("fs-magic/lib/untar"), untgz = require("fs-magic/lib/untgz");
const archive = process.argv[2], root = path.resolve("lab/out"), dst = path.join(root, "uploads/job1");
fs.rmSync(root, { recursive: true, force: true });
fs.mkdirSync(dst, { recursive: true });
fs.mkdirSync(path.join(root, "app"));
fs.writeFileSync(path.join(root, "app/config.js"), "module.exports = { admin: false };\n");

function walk(dir) {
  for (const name of fs.readdirSync(dir)) {
    const p = path.join(dir, name), s = fs.statSync(p);
    if (s.isDirectory()) walk(p);
    else console.log("   %s  %s  %j", (s.mode & 0o777).toString(8), path.relative(root, p), fs.readFileSync(p, "utf8"));
  }
}
console.log("destination: uploads/job1");
(archive.endsWith("gz") ? untgz : untar)(fs.createReadStream(archive), dst)
  .then((entries) => { console.log("entries:", entries); walk(root); });
