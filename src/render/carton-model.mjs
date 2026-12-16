import { escapeHtml as e, formatQuantityLabel } from "../format.mjs"
import { priceRowHtml } from "../../static/js/price-row.js"
import { renderCartonSvg, cartonState, itemForSize, steppedSize, sizeLimits, sizeMessage, customSizeMessage, cartonQuote, KINDS, VIEWS, hasFlaps, dimensionsOf } from "../../static/js/carton.js"
import { quoteUrlFor } from "../urls.mjs"

// Sizes move in eighths of an inch, the finest fraction the catalog uses (2 3/8 in.).
const SIZE_STEP = 0.125
const MIN_SIZE = 1
const DEFAULT_VIEW = "open"

// Each field starts at 1 in., or lower when the size table lists something smaller.
function sizeField(model, key, dimension, limits) {
  const value = model.defaultSize[key]
  const min = Math.min(MIN_SIZE, ...model.sizes.map((size) => size[key]))
  const id = `carton-${key}`
  return `<div class="ink-field"><label class="ink-label" for="${id}">${e(dimension.label)} (${e(dimension.short)})</label><div class="ink-input-wrap"><input class="ink-input" id="${id}" type="number" name="${key}" value="${value}" min="${min}" max="${limits[key]}" step="${SIZE_STEP}" inputmode="decimal"><span class="ink-input-section" data-position="right" aria-hidden="true">${e(model.unit)}</span></div></div>`
}

// A size the material sets (a board's thickness) is carried, not asked for.
function fixedField(model, key) {
  return `<input type="hidden" name="${key}" value="${model.defaultSize[key]}">`
}

function segmented(name, legend, options, selected) {
  const inputs = Object.entries(options)
    .map(
      ([value, label]) => `<label><input type="radio" name="${name}" value="${e(value)}"${value === selected ? " checked" : ""}><span>${e(label)}</span></label>`,
    )
    .join("")
  return `<fieldset class="seg"><legend class="ink-label">${legend}</legend><div class="ink-segmented">${inputs}</div></fieldset>`
}

// model.type names the carton kind (see KINDS in carton.js).
function defaultState(model) {
  return cartonState(model.defaultSize, model.type, null, DEFAULT_VIEW)
}

// Style shows only for a kind with styles, view only for a kind with flaps.
function choiceControls(model, state) {
  const { styles } = KINDS[model.type]
  return [
    styles ? segmented("style", "Style", styles, state.style) : "",
    hasFlaps(model.type) ? segmented("view", "View", VIEWS, DEFAULT_VIEW) : "",
  ].join("\n")
}

// Interactive, to-scale carton drawing: the first slot of the product gallery.
// The server renders the default size so the drawing shows without JavaScript;
// carton-view.js redraws it as the controls change.
export function cartonModelPanel(model) {
  return `<div class="stage-model" data-carton-stage data-gallery-model>${renderCartonSvg(defaultState(model))}</div>`
}

export function cartonModelThumb(model) {
  return `<li><a href="#carton-controls" class="thumb-model" data-model aria-current="true" aria-label="Show the to-scale carton model">${renderCartonSvg(defaultState(model))}</a></li>`
}

// Lucide's chevrons, at Ink's icon stroke (1.75).
const CHEVRONS = {
  previous: '<path d="m15 18-6-6 6-6"/>',
  next: '<path d="m9 18 6-6-6-6"/>',
}
const STEP_LABELS = { previous: "Previous listed item", next: "Next listed item" }
const STEP_DIRECTIONS = { previous: -1, next: 1 }

// Icon buttons that jump the size to the neighbouring listed item; carton-view.js
// keeps their disabled state current. They use aria-disabled rather than the
// disabled attribute, so a button that runs out keeps keyboard focus.
function stepButtons(model) {
  const buttons = Object.keys(CHEVRONS).map((key) => {
    const disabled = !steppedSize(model.sizes, model.defaultSize, STEP_DIRECTIONS[key])
    return `<button type="button" class="ink-icon-button" data-variant="black" aria-label="${STEP_LABELS[key]}" data-tooltip="${STEP_LABELS[key]}" data-carton-step="${STEP_DIRECTIONS[key]}"${disabled ? ' aria-disabled="true"' : ""}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="square" aria-hidden="true" focusable="false">${CHEVRONS[key]}</svg></button>`
  })
  return `<div class="ink-button-group dim-steps">${buttons.join("")}</div>`
}

function matchingPrices(pricing, item) {
  const columns = pricing.columns.map((column) => ({ label: formatQuantityLabel(column.label), quantity: Boolean(column.method) }))
  const rows = pricing.rows.filter((row) => row[0] === item)
  return rows.length ? priceRowHtml(columns, rows) : ""
}

export function cartonModelControls(model, { pricing, productName, quoteUrl, company }) {
  const size = model.defaultSize
  const item = itemForSize(model.sizes, size)
  const limits = sizeLimits(model.sizes)
  const state = defaultState(model)
  const dimensions = dimensionsOf(model.type)
  const sizeInputs = [
    ...dimensions.order.map((key) => sizeField(model, key, dimensions[key], limits)),
    ...(dimensions.fixed ?? []).map((key) => fixedField(model, key)),
  ].join("")
  const sizesJson = JSON.stringify(model.sizes).replace(/</g, "\\u003c")

  return `<form class="carton-controls" id="carton-controls" aria-label="Carton model" data-carton-controls data-kind="${e(model.type)}">
${choiceControls(model, state)}
<fieldset class="dims"><legend class="vh">Size in inches</legend><div style="--fields:${dimensions.order.length}">${sizeInputs}${stepButtons(model)}</div></fieldset>
<p class="ink-text carton-item" aria-live="polite" data-carton-item${item ? "" : " hidden"}>${e(sizeMessage(item))}</p>
<div class="carton-prices" data-carton-prices>${item ? matchingPrices(pricing, item) : ""}</div>
<div class="carton-custom" data-carton-custom${item ? " hidden" : ""}>
<p class="ink-text" data-carton-custom-text>${e(customSizeMessage(state, model.unit))}</p>
</div>
<div class="ink-group pcta carton-quote" style="--ink-gap: 12px 24px" data-carton-quote data-quote-base="${e(quoteUrl)}" data-product="${e(productName)}" data-unit="${e(model.unit)}">
<a class="ink-button" data-size="lg" href="${e(quoteUrlFor(quoteUrl, productName, cartonQuote(state, model.unit, item)))}" data-quote-link>Get a free quote</a>
<p class="ink-text">Or call <a class="ink-link" href="tel:${e(company.phoneE164)}">${e(company.phone)}</a></p>
</div>
</form>
<script type="application/json" data-carton-sizes>${sizesJson}</script>`
}
