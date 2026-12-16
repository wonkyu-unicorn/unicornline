import { escapeHtml as e } from "../format.mjs"
import { homePath } from "../urls.mjs"
import { renderPage } from "./layout.mjs"

// Every PDF the site links to, with a readable title. The viewer only opens these.
export function collectDocuments(catalog) {
  const documents = {
    [catalog.company.fullCatalog.key]: "Full catalog",
    [catalog.company.terms.key]: "Terms",
  }
  for (const product of catalog.products) {
    const { catalogPage, fullCatalog } = product.documents
    if (catalogPage) documents[catalogPage.key] ??= `${product.name}: catalog page`
    if (fullCatalog) documents[fullCatalog.key] ??= "Full catalog"
  }
  return Object.fromEntries(Object.entries(documents).filter(([key]) => key.toLowerCase().endsWith(".pdf")))
}

const LOADER = '<span class="ink-loader" aria-hidden="true"><span class="ink-loader-dot"></span><span class="ink-loader-dot"></span><span class="ink-loader-dot"></span></span>'

// A workspace: the grey board, with the toolbar as a sheet of its own and the
// document's pages below it, each one a sheet (viewer.js adds them).
export function renderViewer(catalog, config) {
  const documents = JSON.stringify(collectDocuments(catalog)).replace(/</g, "\\u003c")
  const main = `<div class="ink-workspace vwork">
<div class="vbar">
<div class="ink-container">
<div class="ink-sheet vbar-in">
<h1 class="ink-h4" data-viewer-title>Document</h1>
<div class="vtools">
<a class="ink-link" href="${homePath()}" data-viewer-back>Back to catalog</a>
<span class="ink-text ink-text-sm ink-text-2 ink-num" aria-live="polite" data-viewer-page></span>
<span class="ink-button-group">
<button type="button" class="ink-icon-button" data-variant="light" data-size="sm" data-viewer-zoom="out" aria-label="Zoom out" data-tooltip="Zoom out"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M5 12h14"/></svg></button>
<button type="button" class="ink-icon-button" data-variant="light" data-size="sm" data-viewer-zoom="in" aria-label="Zoom in" data-tooltip="Zoom in"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M5 12h14M12 5v14"/></svg></button>
</span>
<button type="button" class="ink-button" data-variant="light" data-size="sm" data-viewer-zoom="fit">Fit to width</button>
<a class="ink-button" data-variant="black" data-size="sm" href="#" data-viewer-download>Download PDF</a>
</div>
</div>
</div>
</div>
<div class="ink-container vpages">
<div class="ink-text vstatus" data-viewer-status>${LOADER}Loading document</div>
<div data-viewer-pages></div>
</div>
</div>
<script type="application/json" id="viewer-documents">${documents}</script>`

  return renderPage({
    config,
    company: catalog.company,
    title: `Document viewer | ${catalog.company.name}`,
    description: "View catalog documents.",
    path: "/viewer/",
    main,
    sheet: false,
    head: `<meta name="robots" content="noindex">\n<meta name="asset-base-url" content="${e(config.assetBaseUrl)}">\n`,
    scripts: ["/js/viewer.js"],
  })
}
