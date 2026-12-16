// The single source of truth for every URL the site emits. Pages, nav, breadcrumbs,
// search results and redirects all go through here so they can't drift apart.

export function homePath() {
  return "/"
}

export function categoryPath(categorySlug) {
  return `/${categorySlug}/`
}

// A product listed in several categories lives at its first (primary) category.
export function productPath(product) {
  return `/${product.categories[0]}/${product.slug}/`
}

export function assetUrl(assetBaseUrl, key) {
  return `${assetBaseUrl.replace(/\/+$/, "")}/${key.split("/").map(encodeURIComponent).join("/")}`
}

export function viewerPath(fileKey, backPath) {
  const params = new URLSearchParams({ file: fileKey })
  if (backPath) params.set("back", backPath)
  return `/viewer/?${params}`
}

export function absoluteUrl(siteUrl, path) {
  return `${siteUrl.replace(/\/+$/, "")}${path}`
}

// The main site's quote page, told which product the visitor came from and, for a box
// made to a size of their own, its style and size: ?product=, &style=, &size=. The page
// shows them above the form and they go in the email to the team.
export function quoteUrlFor(quoteUrl, productName, { style = "", size = "" } = {}) {
  const url = new URL(quoteUrl)
  url.searchParams.set("product", productName)
  if (style) url.searchParams.set("style", style)
  if (size) url.searchParams.set("size", size)
  return url.toString()
}
