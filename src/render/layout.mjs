import { escapeHtml as e } from "../format.mjs"
import { homePath, viewerPath, absoluteUrl } from "../urls.mjs"

// Ink UI's plain layer (ink-ui/), bundled into one file by the build, then the
// catalog's own layout on top of it.
const DESIGN_SYSTEM_CSS = "/ink-ui/css/ink-ui.css"
const FONT_PRELOAD = "/ink-ui/fonts/Archivo-Variable.woff2"
const LOGO = "/images/logo.svg"
// The logo's intrinsic size, from its viewBox, so the browser reserves its space.
const LOGO_WIDTH = 73
const LOGO_HEIGHT = 72

// current: which header link is the page you're on ("catalog" or none).
// quoteUrl: where the quote button goes; a product page passes its own link, which
// names the product. On a carton page carton-view.js adds the drawn size (data-quote-link).
function header({ config, company, current, quoteUrl }) {
  const here = (name) => (current === name ? ' aria-current="page"' : "")
  return `<header class="hdr">
<div class="ink-container hdr-in">
<a class="hdr-logo" href="${e(config.mainSiteUrl)}"><img src="${LOGO}" alt="${e(company.owner)}" width="${LOGO_WIDTH}" height="${LOGO_HEIGHT}"></a>
<nav class="ink-topnav hdr-nav" aria-label="Main">
<a href="${homePath()}"${here("catalog")}>Catalog</a>
<a href="${e(viewerPath(company.fullCatalog.key))}">Full catalog (PDF)</a>
<a href="${e(config.mainSiteUrl)}">${e(company.owner)}</a>
</nav>
<div class="hdr-cta">
<a class="ink-link hdr-phone" href="tel:${e(company.phoneE164)}">${e(company.phone)}</a>
<a href="${e(quoteUrl ?? config.quoteUrl)}" class="ink-button" data-variant="black" data-size="sm" data-quote-link>Get a free quote</a>
</div>
</div>
</header>`
}

function footer({ config, company }) {
  return `<footer class="ink-container ftr">
<div class="ftr-id">
<img src="${LOGO}" alt="${e(company.owner)}" width="${LOGO_WIDTH}" height="${LOGO_HEIGHT}">
<p class="ink-text ink-text-2">${e(company.address)}</p>
<p class="ink-text"><a class="ink-link" href="tel:${e(company.phoneE164)}">${e(company.phone)}</a></p>
</div>
<nav class="ftr-nav" aria-label="Footer">
<div class="ftr-col">
<p class="ink-label-text">Catalog</p>
<a class="ink-link" href="${homePath()}">All products</a>
<a class="ink-link" href="${e(viewerPath(company.fullCatalog.key))}">Full catalog (PDF)</a>
<a class="ink-link" href="${e(viewerPath(company.terms.key))}">Terms</a>
</div>
<div class="ftr-col">
<p class="ink-label-text">${e(company.owner)}</p>
<a class="ink-link" href="${e(config.mainSiteUrl)}">Homepage</a>
<a class="ink-link" href="${e(config.quoteUrl)}">Get a free quote</a>
</div>
</nav>
</footer>`
}

// main is the page's content. It sits on one white sheet (ink-sheet, framed in black)
// unless the page lays out its own sheets (sheet: false, the PDF viewer).
export function renderPage({ config, company, title, description, path, main, scripts = [], head = "", current = null, sheet = true, quoteUrl }) {
  const content = sheet ? `<div class="ink-container page-body"><div class="ink-sheet page-sheet">
${main}
</div></div>` : main
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(title)}</title>
<meta name="description" content="${e(description)}">
<link rel="canonical" href="${e(absoluteUrl(config.siteUrl, path))}">
<link rel="icon" type="image/svg+xml" href="${LOGO}">
<link rel="alternate icon" type="image/png" href="/images/logo.png">
<link rel="preload" href="${FONT_PRELOAD}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${DESIGN_SYSTEM_CSS}">
<link rel="stylesheet" href="/css/catalog.css">
${head}</head>
<body class="ink-ui" data-ink-palette="process">
<div id="top" class="page">
<a class="ink-button skip" data-variant="black" data-size="sm" href="#content">Skip to content</a>
${header({ config, company, current, quoteUrl })}
<main id="content">
${content}
</main>
${footer({ config, company })}
</div>
${scripts.map((src) => `<script type="module" src="${e(src)}"></script>`).join("\n")}
</body>
</html>
`
}
