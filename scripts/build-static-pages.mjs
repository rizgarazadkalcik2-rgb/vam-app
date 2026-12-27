/**
 * Statik sayfaları (/, /about, /experiences) derler.
 *
 *   npm run build:static             kaynaklardan üretir
 *   npm run build:static -- --check  üretilen dosyalar güncel mi, yazmadan bakar
 *
 * Kaynak:  static-pages-src/<sayfa>.html              (HTML + CSS + JSX, düz metin)
 *          static-pages-src/<sayfa>.design-system.js  (Button, ExperienceCard ...)
 * Çıktı:   public/static-pages/<sayfa>/index.html
 *          public/static-pages/assets/<sayfa>.<hash>.js
 *
 * Çıktılar commit edilir. Elle DÜZENLENMEZ, bir sonraki derlemede ezilir.
 * JSX burada derlendiği için ziyaretçiye Babel gönderilmez ve sayfalar
 * CSP'de 'unsafe-eval' istemez.
 */
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, readdirSync, unlinkSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SRC = join(ROOT, "static-pages-src");
const OUT = join(ROOT, "public", "static-pages");
const ASSETS = join(OUT, "assets");
const PAGES = ["platform", "about", "experiences"];
const VENDOR = ["vendor/react-18.3.1.min.js", "vendor/react-dom-18.3.1.min.js"];
const JSX_BLOCK = /<script type="text\/babel">([\s\S]*?)<\/script>/g;

const check = process.argv.includes("--check");

function compileJsx(page, code) {
  const { outputText, diagnostics } = ts.transpileModule(code, {
    fileName: `${page}.jsx`,
    reportDiagnostics: true,
    compilerOptions: {
      target: ts.ScriptTarget.ES2018,
      module: ts.ModuleKind.None,
      jsx: ts.JsxEmit.React,
      allowJs: true,
      removeComments: true,
    },
  });
  if (diagnostics.length > 0) {
    const text = diagnostics.map((d) => ts.flattenDiagnosticMessageText(d.messageText, "\n")).join("\n");
    throw new Error(`${page}.html içindeki JSX derlenemedi:\n${text}`);
  }
  return outputText;
}

function buildPage(page) {
  const source = readFileSync(join(SRC, `${page}.html`), "utf8");
  const blocks = [...source.matchAll(JSX_BLOCK)];
  if (blocks.length !== 1) {
    throw new Error(`${page}.html: tam olarak 1 adet <script type="text/babel"> bekleniyor, ${blocks.length} bulundu.`);
  }

  const designSystem = readFileSync(join(SRC, `${page}.design-system.js`), "utf8");
  // IIFE: sayfanın const'ları global kapsama sızmasın.
  const js = `${designSystem}\n;(function () {\n${compileJsx(page, blocks[0][1])}})();\n`;
  const jsName = `${page}.${createHash("sha256").update(js).digest("hex").slice(0, 10)}.js`;

  // defer: indirme HTML ayrıştırmasını bekletmez, çalıştırma sırası korunur.
  const tags = [...VENDOR, jsName]
    .map((file) => `<script defer src="/static-pages/assets/${file}"></script>`)
    .join("\n");
  const html = source.replace(JSX_BLOCK, "").replace("</head>", () => `${tags}\n</head>`);
  return { html, js, jsName };
}

let stale = false;
function emit(path, content) {
  if (existsSync(path) && readFileSync(path, "utf8") === content) return;
  stale = true;
  if (check) {
    console.error(`Güncel değil: ${path.slice(ROOT.length + 1)}`);
    return;
  }
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, content);
}

for (const page of PAGES) {
  const { html, js, jsName } = buildPage(page);
  emit(join(ASSETS, jsName), js);
  emit(join(OUT, page, "index.html"), html);

  const old = readdirSync(ASSETS).filter((f) => f.startsWith(`${page}.`) && f.endsWith(".js") && f !== jsName);
  if (!check) old.forEach((f) => unlinkSync(join(ASSETS, f)));
  console.log(`${page}: html ${(html.length / 1024).toFixed(0)} KB, js ${(js.length / 1024).toFixed(0)} KB`);
}

if (check && stale) {
  console.error("Statik sayfalar kaynaklarla uyuşmuyor. Çalıştır: npm run build:static");
  process.exit(1);
}
