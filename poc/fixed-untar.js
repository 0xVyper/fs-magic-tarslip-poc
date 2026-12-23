// Minimal containment check for tar-stream based extraction
const path = require("path");
function safeJoin(dst, name) {
  const root = path.resolve(dst), target = path.resolve(root, name);
  if (target !== root && !target.startsWith(root + path.sep)) throw new Error("entry escapes destination: " + name);
  return target;
}
module.exports = safeJoin;
if (require.main === module) {
  for (const name of ["ok.txt", "a/b.txt", "../../ESCAPED.txt", "/etc/passwd"]) {
    try { console.log("allow ", name, "->", path.relative(".", safeJoin("uploads/job1", name))); }
    catch (e) { console.log("reject", name); }
  }
}
