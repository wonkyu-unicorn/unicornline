import { escapeHtml as e } from "../format.mjs"
import { productPath, homePath } from "../urls.mjs"
import { renderPage } from "./layout.mjs"

// An Ink field with a list joined to it (ink-combobox): site.js fills the list
// with the best matches and filters the catalog below as you type.
function searchBox(productCount) {
  return `<div class="ink-field search-field">
<label class="ink-label" for="search">Search the catalog</label>
<div class="ink-combobox" data-search-box>
<div class="ink-input-wrap">
<span class="ink-input-section" data-position="left"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="1.75"/><path d="M15.5 15.5 21 21" stroke="currentColor" stroke-width="1.75" stroke-linecap="square"/></svg></span>
<input class="ink-input" id="search" type="search" placeholder="Search ${productCount} products" autocomplete="off" spellcheck="false" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="search-results" aria-describedby="search-count" data-search>
</div>
<div class="ink-listbox" id="search-results" role="listbox" aria-label="Matching products" hidden data-search-results></div>
</div>
</div>
<p class="ink-text ink-text-sm ink-text-2 ink-num search-count" id="search-count" aria-live="polite" data-search-count></p>`
}

function categorySection(category) {
  const items = category.products
    .map((product) => `<li><a class="pitem" href="${e(productPath(product))}"><i aria-hidden="true"></i>${e(product.name)}</a></li>`)
    .join("")
  return `<section class="cat" id="${e(category.slug)}" aria-labelledby="${e(category.slug)}-h" data-category="${e(category.name)}">
<div class="cat-head">
<div class="cat-words">
<h2 id="${e(category.slug)}-h" class="ink-h3">${e(category.name)}</h2>
<p class="ink-text ink-text-2">${e(category.description)}</p>
</div>
<img class="cat-art" src="/drawings/${e(category.drawing)}" alt="" aria-hidden="true">
</div>
<ul class="plist">${items}</ul>
</section>`
}

// The catalog heading is the page's h1; the categories are its sections.
function indexSection(catalog) {
  const { categories } = catalog
  const nav = categories
    .map((category) => `<a class="ink-navlink" href="#${e(category.slug)}"><span class="ixnav-name">${e(category.name)}</span><span class="ixnav-count ink-num">${category.products.length}</span></a>`)
    .join("")
  return `<section id="index" class="index" aria-labelledby="index-h">
<header class="index-head">
<h1 id="index-h" class="ink-h1">Explore the catalog</h1>
<p class="ink-text lead">${e(catalog.company.lede)}</p>
</header>
<div class="search-bar" data-search-bar>${searchBox(catalog.products.length)}</div>
<div class="ix">
<nav class="ixnav" aria-label="Categories">${nav}</nav>
<div>
<div id="no-results" class="ink-frame ink-empty" hidden>
<div class="ink-empty-body">
<p class="ink-empty-title">No products match your search</p>
<button type="button" class="ink-button" data-variant="black" data-size="sm" data-search-again>Search again</button>
</div>
</div>
${categories.map(categorySection).join("\n")}
</div>
</div>
</section>`
}

export function renderHome(catalog, config) {
  return renderPage({
    config,
    company: catalog.company,
    title: `${catalog.company.name} | ${catalog.company.owner}`,
    description: catalog.company.lede,
    path: homePath(),
    main: indexSection(catalog),
    current: "catalog",
    scripts: ["/js/site.js"],
  })
}

// Old category URLs (/gift-box) now point at the home page section (/#gift-box).
export function renderCategoryRedirect(category, config) {
  const target = `${homePath()}#${category.slug}`
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${e(category.name)} | Unicorn Line</title>
<meta name="robots" content="noindex">
<meta http-equiv="refresh" content="0; url=${e(target)}">
<script>location.replace(${JSON.stringify(target)})</script>
</head>
<body><p><a href="${e(target)}">${e(category.name)}</a></p></body>
</html>
`
}
