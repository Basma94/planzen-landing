/*
 * Builds index.html, the one file GitHub Pages publishes and planzen-app.com/landing
 * serves. The app's server passes on a single document and nothing beside it, so
 * the styles, the script and the finished page are all written into that document.
 *
 *   npm run build     writes index.html
 *   npm run check     fails if index.html is not what the source builds
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import path from "node:path";
import { build } from "esbuild";

const root = import.meta.dirname, tmp = path.join(root, ".build");
mkdirSync(tmp, { recursive: true });
const common = { bundle: true, jsx: "automatic", define: { "process.env.NODE_ENV": '"production"' }, logLevel: "warning" };
await build({ ...common, entryPoints: [`${root}/site/client.jsx`], outfile: `${tmp}/client.js`, minify: true, format: "iife", target: "es2020", legalComments: "none" });
await build({ ...common, entryPoints: [`${root}/site/server.jsx`], outfile: `${tmp}/server.mjs`, platform: "node", format: "esm", packages: "external" });
execFileSync(`${root}/node_modules/.bin/tailwindcss`, ["-i", `${root}/site/styles.css`, "-o", `${tmp}/style.css`, "--minify"], { cwd: root, stdio: ["ignore", "ignore", "inherit"] });

const { html, guides, DESCRIPTION, FAQ, TITLE } = await import(`${pathToFileURL(`${tmp}/server.mjs`)}?${Date.now()}`);
const css = readFileSync(`${tmp}/style.css`, "utf8").trim();
const js = readFileSync(`${tmp}/client.js`, "utf8").trim().replace(/<\/script/gi, "<\\/script").replace(/<!--/g, "<\\!--");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const PLAY = "https://play.google.com/store/apps/details?id=app.planzen";
const SITE = "https://planzen-app.com", PAGE = `${SITE}/landing`, org = { "@id": `${SITE}/#organization` };

const offers = [["Monthly", "7.99"], ["Annual", "59.00"]].map(([name, price]) => ({ "@type": "Offer", name, price, priceCurrency: "USD", url: `${PAGE}#pricing` }));

const data = { "@context": "https://schema.org", "@graph": [
  { "@type": "Organization", ...org, name: "Planzen", url: `${SITE}/`, logo: `${SITE}/icons/icon-512.png`, email: "support@planzen-app.com" },
  { "@type": "WebSite", "@id": `${SITE}/#website`, name: "Planzen", url: `${SITE}/`, publisher: org },
  { "@type": "WebPage", "@id": `${PAGE}#page`, url: PAGE, name: TITLE, description: DESCRIPTION, inLanguage: "en", isPartOf: { "@id": `${SITE}/#website` }, primaryImageOfPage: `${SITE}/og.png` },
  { "@type": "WebApplication", "@id": `${SITE}/#app`, name: "Planzen", url: `${SITE}/`, description: DESCRIPTION, applicationCategory: "FinanceApplication", operatingSystem: "Any",
    browserRequirements: "A modern web browser", image: `${SITE}/og.png`, publisher: org,
    offers },
  { "@type": "MobileApplication", "@id": `${SITE}/#android`, name: "Planzen", url: PLAY, installUrl: PLAY, description: DESCRIPTION, applicationCategory: "FinanceApplication", operatingSystem: "ANDROID",
    image: `${SITE}/icons/icon-512.png`, publisher: org, offers },
  { "@type": "FAQPage", "@id": `${PAGE}#faq`, mainEntity: FAQ.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })) },
] };

const page = `<!doctype html>
<!-- Built from site/ by "npm run build". Change it there. -->
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(TITLE)}</title>
<meta name="description" content="${esc(DESCRIPTION)}">
<link rel="canonical" href="${PAGE}">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta name="color-scheme" content="only light">
<meta name="theme-color" content="#D7EEE5">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Planzen">
<meta property="og:title" content="${esc(TITLE)}">
<meta property="og:description" content="${esc(DESCRIPTION)}">
<meta property="og:url" content="${PAGE}">
<meta property="og:image" content="${SITE}/og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Planzen: plan your money before you spend it">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(TITLE)}">
<meta name="twitter:description" content="${esc(DESCRIPTION)}">
<meta name="twitter:image" content="${SITE}/og.png">
<meta name="twitter:image:alt" content="Planzen: plan your money before you spend it">
<link rel="icon" href="${SITE}/icons/icon.svg" type="image/svg+xml">
<link rel="icon" href="${SITE}/icons/favicon-32.png" type="image/png" sizes="32x32">
<link rel="apple-touch-icon" href="${SITE}/icons/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap">
<style>${css}</style>
<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>
</head>
<body>
<div id="root">${html()}</div>
<script>${js}</script>
</body>
</html>
`;
/* The search pages, one small file each: served at planzen-app.com/<slug>. */
const guidePage = (g) => {
  const url = `${SITE}/${g.slug}`;
  const about = { "@context": "https://schema.org", "@type": g.script ? "WebApplication" : "WebPage", name: g.title, url, description: g.description, inLanguage: "en", publisher: { "@type": "Organization", name: "Planzen", url: `${SITE}/` },
    ...(g.script ? { applicationCategory: "FinanceApplication", operatingSystem: "Any", isAccessibleForFree: true } : {}) };
  return `<!doctype html>
<!-- Built from site/guides.jsx by "npm run build". Change it there. -->
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(g.title)}</title>
<meta name="description" content="${esc(g.description)}">
<link rel="canonical" href="${url}">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta name="color-scheme" content="only light">
<meta name="theme-color" content="#D7EEE5">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Planzen">
<meta property="og:title" content="${esc(g.title)}">
<meta property="og:description" content="${esc(g.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/og.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${SITE}/icons/icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${SITE}/icons/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap">
<style>${css}</style>
<script type="application/ld+json">${JSON.stringify(about).replace(/</g, "\\u003c")}</script>
</head>
<body>
${g.html}
${g.script ? `<script>${g.script}</script>\n` : ""}</body>
</html>
`;
};
mkdirSync(`${root}/guides`, { recursive: true });
const files = [["index.html", page], ...guides().map((g) => [`guides/${g.slug}.html`, guidePage(g)])];
for (const [name, text] of files) {
  if (!process.argv.includes("--check")) {
    writeFileSync(`${root}/${name}`, text);
    console.log(`${name}, ${Math.round(text.length / 1024)} KB`);
  } else if (!existsSync(`${root}/${name}`) || readFileSync(`${root}/${name}`, "utf8") !== text) {
    console.error(`${name} is out of date: run npm run build`); process.exit(1);
  }
}
