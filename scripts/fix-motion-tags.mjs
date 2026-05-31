import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "src", "fragtium-resto-hero");
const badOpen = "<" + "motion.div";
const badClose = "</" + "motion.div>";
const goodOpen = "<" + "motion.div".replace("motion.", "");
const goodClose = "</" + "motion.div>".replace("motion.", "");

function walk(d) {
  for (const ent of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, ent.name);
    if (ent.isDirectory()) walk(p);
    else if (ent.name.endsWith(".tsx")) {
      const c = fs.readFileSync(p, "utf8");
      const out = c.replaceAll(badOpen, goodOpen).replaceAll(badClose, goodClose);
      if (out !== c) fs.writeFileSync(p, out);
    }
  }
}

walk(dir);
