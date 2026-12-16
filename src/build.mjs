// Builds the static site into dist/: validates content, renders every page and
// copies static files and the vendored PDF.js.

import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises"
import path from "node:path"
import { loadContent } from "./content.mjs"
import { validateContent } from "./validate.mjs"
import { buildCatalog } from "./catalog.mjs"
import { renderHome, renderCategoryRedirect } from "./render/home.mjs"
import { renderProduct } from "./render/product.mjs"
import { renderViewer } from "./render/viewer.mjs"
import { renderNotFound } from "./render/not-found.mjs"
import { productPath, categoryPath } from "./urls.mjs"
import { fileURLToPath } from "node:url"

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const DIST = path.join(ROOT, "dist")
const PDFJS_FILES = ["pdf.min.mjs", "pdf.worker.min.mjs"]

async function writePage(urlPath, html) {
  const file = path.join(DIST, urlPath, urlPath.endsWith("/") ? "index.html" : "")
  await mkdir(path.dirname(file), { recursive: true })
  await writeFile(file, html)
}

// The Ink UI design system's plain layer (ink-ui/src/css/plain.css), served as one
// stylesheet: its @imports are inlined so the page makes one request, not eight.
// The fonts sit beside it at ../fonts/, where its @font-face rules look for them.
async function inlineImports(file) {
  const css = await readFile(file, "utf8")
  const parts = css.split(/@import\s+['"]([^'"]+)['"];/)
  for (let index = 1; index < parts.length; index += 2) {
    parts[index] = await inlineImports(path.join(path.dirname(file), parts[index]))
  }
  return parts.join("")
}

async function copyDesignSystem() {
  const source = path.join(ROOT, "ink-ui", "src")
  const target = path.join(DIST, "ink-ui")
  await mkdir(path.join(target, "css"), { recursive: true })
  await writeFile(path.join(target, "css", "ink-ui.css"), await inlineImports(path.join(source, "css", "plain.css")))
  await cp(path.join(source, "fonts"), path.join(target, "fonts"), { recursive: true })
}

async function copyStatic() {
  await cp(path.join(ROOT, "static"), DIST, { recursive: true })
  await copyDesignSystem()
  const pdfjsSource = path.join(ROOT, "node_modules", "pdfjs-dist", "build")
  await mkdir(path.join(DIST, "vendor", "pdfjs"), { recursive: true })
  for (const file of PDFJS_FILES) {
    await cp(path.join(pdfjsSource, file), path.join(DIST, "vendor", "pdfjs", file))
  }
}

async function main() {
  const config = JSON.parse(await readFile(path.join(ROOT, "site.config.json"), "utf8"))
  const content = await loadContent(path.join(ROOT, "content"))

  const errors = validateContent(content)
  if (errors.length) {
    throw new Error(`Content has ${errors.length} problem(s):\n  ${errors.join("\n  ")}`)
  }

  const catalog = buildCatalog(content)
  await rm(DIST, { recursive: true, force: true })
  await copyStatic()

  await writePage("/", renderHome(catalog, config))
  await writePage("/viewer/", renderViewer(catalog, config))
  await writeFile(path.join(DIST, "404.html"), renderNotFound(catalog, config))
  for (const category of catalog.categories) {
    await writePage(categoryPath(category.slug), renderCategoryRedirect(category, config))
  }
  for (const product of catalog.products) {
    await writePage(productPath(product), renderProduct(product, catalog, config))
  }

  console.log(`Built ${catalog.products.length} product pages, ${catalog.categories.length} category redirects, home, viewer and 404 into dist/`)
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error)
  process.exitCode = 1
})
