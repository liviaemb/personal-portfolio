import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const roots = ["public", "out", ".next/static", ".next/server/app"];
const extensions = /\.(?:html|js|json|txt|css|svg|xml|map|rsc)$/i;
const forbidden = [
  { label: "Private GitHub repository URL", pattern: /github\.com\/liviaemb\/ourtrip(?=[\/"'\s?#]|$)/i },
  { label: "Supabase service-role credential", pattern: /(?:service_role|SUPABASE_SERVICE_ROLE_KEY)\s*[:=]\s*["']?[A-Za-z0-9._-]{16,}/i },
  { label: "Embedded JWT", pattern: /eyJ[A-Za-z0-9_-]{15,}\.eyJ[A-Za-z0-9_-]{15,}\.[A-Za-z0-9_-]{10,}/ },
  { label: "Private key", pattern: /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/ },
];
let scanned = 0;
const violations = [];
function scan(dir) {
  if (!existsSync(dir)) return;
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    const stat = statSync(path);
    if (stat.isDirectory()) scan(path);
    else if (stat.isFile() && extensions.test(name) && stat.size <= 10_000_000) {
      const value = readFileSync(path, "utf8");
      scanned++;
      for (const entry of forbidden) {
        if (entry.pattern.test(value)) violations.push(`${entry.label} in ${path}`);
      }
    }
  }
}
for (const root of roots) scan(root);
if (!existsSync(".next/static")) throw new Error("Build first: .next/static not found");
if (violations.length) {
  console.error("Privacy audit failed:\n" + violations.join("\n"));
  process.exitCode = 1;
} else {
  console.log(`Privacy audit passed for ${scanned} public and built assets.`);
}
