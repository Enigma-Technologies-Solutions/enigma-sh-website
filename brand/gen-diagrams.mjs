#!/usr/bin/env node
// The site's Stylus drawings: SVGs from the Stylus repo, rendered by headless Chrome so their
// labels use the real typefaces, written as WebP to public/diagrams/. The white ground is part
// of each image on purpose: ink lines on a transparent ground vanish under dark-mode extensions.
//
//   node brand/gen-diagrams.mjs [name ...]      (default: all)
//
// STYLUS=/path/to/stylus            default ~/Projects/stylus
// STYLUS_SANCTUM=/path/to/dist      the Sanctum gallery's built SVGs (branch worktree-sanctum-gallery)
// LIGHTHOLD=/path/to/lighthold      for the game board
//
// Needs Google Chrome (CHROME=/path to override) and ImageMagick (`magick`).

import { execFile } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync, mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import { homedir, tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { promisify } from "node:util";

const run = promisify(execFile);
const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "public/diagrams");
const projects = join(homedir(), "Projects");
const STYLUS = process.env.STYLUS ?? join(projects, "stylus");
const SANCTUM = process.env.STYLUS_SANCTUM ?? join(STYLUS, ".claude/worktrees/sanctum-gallery/examples/sanctum/dist");
const LIGHTHOLD = process.env.LIGHTHOLD ?? join(projects, "lighthold");
const CHROME = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const FONTS = pathToFileURL(join(root, "brand/fonts")).href;

const ex = (page, file = `${page}-1`) => () => readFileSync(join(STYLUS, `examples/${page}/dist/${file}.svg`), "utf8");
const st = (file) => () => readFileSync(join(SANCTUM, `${file}.svg`), "utf8");

/** The kit's fire safe, labelled for this site. */
function safe() {
  const require = createRequire(import.meta.url);
  const S = require(join(STYLUS, "src/stylus.js"));
  const k = require(join(STYLUS, "examples/kit/kit.js"))(S, { outline: 4.17, edge: 0.83, fine: 0.83 });
  const P = require(join(STYLUS, "examples/kit/parts/security.js"))(S, k);
  k.camera((9.1 / Math.SQRT1_2) * 1.15, 45, 30, S.PIXEL_SQUASH, [200, 210]);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 340">${k.scene([P.fireSafe([0, 0, 0], { label: "VAULT", led: "locked" })])}</svg>`;
}

// Labels in the harvest-now drawing are styled by its own page, so they are styled again here.
const HNDL = `text{paint-order:stroke;stroke:#fff;stroke-width:5px;stroke-linejoin:round}
.eb{font:700 17px 'Space Mono',monospace;letter-spacing:.06em;fill:#0A0A09}.sub{font:400 16px Inter,sans-serif;fill:#45453F}
.adv .eb{fill:#9B2C1B}.qc .eb{fill:#6B5B00}`;

// name: [svg, width in px, height in px, extra css]
const WIDE = [1400, 1000];
const TILE = [440, 400];
const jobs = {
  // One drawing per hero scene
  harvest: [ex("hndl", "hndl-harvest"), ...WIDE, HNDL],
  "two-ways": [st("two-ways"), ...WIDE],
  "cloud-platform": [ex("cloud-platform"), ...WIDE],
  "split-key": [ex("split-key"), ...WIDE],
  "ha-cluster": [ex("ha-cluster"), ...WIDE],
  rack: [ex("rack", "rack"), ...WIDE],
  vault: [safe, ...WIDE],
  board: [() => readFileSync(join(LIGHTHOLD, "site/board.svg"), "utf8").replace('fill="#eae8df"', 'fill="#fff"'), ...WIDE],
  // Tiles for the two gallery scenes
  ...Object.fromEntries(
    ["bundle", "csp-wall", "approval", "scan", "capabilities", "registry", "publisher-key", "hash", "laptop", "security-key", "padlock", "revocations", "tool-stack"]
      .map((n) => [`t-${n}`, [st(n), ...TILE]]),
  ),
  "t-topology": [ex("topology"), ...TILE],
  "t-ach": [ex("ach", "ach-2"), ...TILE],
  "t-contract-map": [ex("contract-map"), ...TILE],
  "t-ci-cd": [ex("ci-cd"), ...TILE],
  "t-identity-flow": [ex("identity-flow"), ...TILE],
  "t-site-verify": [ex("site-verify"), ...TILE],
  "t-http2-server": [ex("http2-server"), ...TILE],
  "t-e2e": [ex("e2e"), ...TILE],
  // In the sections below the hero
  "trust-chain": [st("trust-chain"), 1800, 860],
  "default-deny": [st("default-deny"), 1800, 660],
};

async function render(name) {
  const [svg, w, h, css = ""] = jobs[name];
  const dir = mkdtempSync(join(tmpdir(), "ets-diagram-"));
  try {
    const pad = Math.round(w * 0.03);
    // Width and height go, so the viewBox alone decides the fit.
    const art = svg().replace(/<svg\b[^>]*>/, (t) => t.replace(/\s(width|height)="[^"]*"/g, ""));
    writeFileSync(join(dir, "p.html"), `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:Inter;font-weight:100 900;src:url(${FONTS}/Inter-var.woff2) format('woff2')}
@font-face{font-family:Poppins;font-weight:700 800;src:url(${FONTS}/Poppins-800.woff2) format('woff2')}
@font-face{font-family:'Space Mono';src:url(${FONTS}/SpaceMono-400.woff2) format('woff2')}
*{margin:0;box-sizing:border-box}html,body{width:${w}px;height:${h}px;background:#fff;overflow:hidden}
body{padding:${pad}px}svg{display:block;width:100%;height:100%}${css}</style>${art}`);
    await run(CHROME, ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--no-first-run", `--user-data-dir=${dir}/u`,
      `--window-size=${w},${h}`, `--screenshot=${dir}/p.png`, pathToFileURL(join(dir, "p.html")).href]);
    await run("magick", [`${dir}/p.png`, "-quality", "88", join(out, `${name}.webp`)]);
    console.log(name);
  } finally {
    rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
  }
}

mkdirSync(out, { recursive: true });
const want = process.argv.slice(2);
const queue = want.length ? want : Object.keys(jobs);
for (const n of queue) if (!jobs[n]) throw new Error(`unknown drawing: ${n}`);
// Four Chromes at a time.
await Promise.all(Array.from({ length: 4 }, async () => { for (let n; (n = queue.shift()); ) await render(n); }));
