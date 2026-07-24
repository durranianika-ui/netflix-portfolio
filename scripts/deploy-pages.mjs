// Builds for GitHub Pages and force-pushes ./build to the gh-pages branch.
//
//   node scripts/deploy-pages.mjs
//
// Copies index.html to 404.html so deep links like /experience resolve:
// Pages serves 404.html for unknown paths, the SPA boots, and React Router
// reads the real pathname.

import { execSync } from "node:child_process";
import { existsSync, rmSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const build = resolve(root, "build");
const REPO = "https://github.com/durranianika-ui/netflix-portfolio.git";
const BASE = "/netflix-portfolio";

const run = (cmd, cwd = root) =>
  execSync(cmd, { cwd, stdio: "inherit", env: { ...process.env } });

console.log(`\n▶ Building with base ${BASE}`);
rmSync(build, { recursive: true, force: true });
execSync("npm run build", {
  cwd: root,
  stdio: "inherit",
  env: { ...process.env, VITE_BASE_PATH: BASE },
});

const index = resolve(build, "index.html");
if (!existsSync(index)) {
  console.error("✗ Build did not produce index.html");
  process.exit(1);
}
// Redirect unknown paths back through index.html so Pages returns a real 200
// instead of serving the app under a 404 status (which breaks link previews
// and crawlers). index.html restores the original path before React mounts.
const segmentsToKeep = BASE === "/" ? 0 : BASE.split("/").filter(Boolean).length;
writeFileSync(
  resolve(build, "404.html"),
  `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>Redirecting…</title>
    <script>
      var segments = ${segmentsToKeep};
      var l = window.location;
      l.replace(
        l.protocol + "//" + l.hostname + (l.port ? ":" + l.port : "") +
        l.pathname.split("/").slice(0, 1 + segments).join("/") + "/?/" +
        l.pathname.slice(1).split("/").slice(segments).join("/").replace(/&/g, "~and~") +
        (l.search ? "&" + l.search.slice(1).replace(/&/g, "~and~") : "") +
        l.hash
      );
    </script>
  </head>
  <body></body>
</html>
`,
  "utf8",
);
console.log("▶ Wrote 404.html deep-link redirect");

console.log("▶ Publishing to gh-pages");
rmSync(resolve(build, ".git"), { recursive: true, force: true });
run("git init -q -b gh-pages", build);
run("git add -A", build);
run('git -c user.name="durranianika-ui" -c user.email="durranianika@gmail.com" commit -q -m "Deploy portfolio"', build);
run(`git push -q --force ${REPO} gh-pages`, build);

console.log("\n✓ Deployed → https://durranianika-ui.github.io/netflix-portfolio/\n");
