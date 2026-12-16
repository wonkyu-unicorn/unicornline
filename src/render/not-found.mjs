import { homePath } from "../urls.mjs"
import { renderPage } from "./layout.mjs"

export function renderNotFound(catalog, config) {
  return renderPage({
    config,
    company: catalog.company,
    title: `Page not found | ${catalog.company.name}`,
    description: "This page doesn't exist.",
    path: "/404.html",
    head: '<meta name="robots" content="noindex">\n',
    main: `<section class="nf ink-stack">
<h1 class="ink-h1">Page not found</h1>
<p class="ink-text lead">This page doesn't exist or has moved. Every product is listed in the catalog.</p>
<div><a class="ink-button" href="${homePath()}">Go to the catalog</a></div>
</section>`,
  })
}
