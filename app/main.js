// DealDive boot: fills the filter menus, renders the deal grid, and routes
// hash changes to the list or to a single-deal page (views.js).
import { deals, CHECKED_LABEL } from "./data.js";
import { renderDetail } from "./views.js";

const app = document.getElementById("app");
const countLine = document.getElementById("count");
const qInput = document.getElementById("q");
const catSelect = document.getElementById("cat");
const storeSelect = document.getElementById("store");
const minSelect = document.getElementById("mind");
const sortSelect = document.getElementById("sort");

export function discountOf(d) {
  return Math.round(((d.was - d.price) / d.was) * 100);
}

export function savedOf(d) {
  return d.was - d.price;
}

export function money(n) {
  return "$" + n.toFixed(2).replace(/\.00$/, "");
}

const SIGNAL_CLASS = {
  "New low": "signal-newlow",
  "Strong price": "signal-strong",
  "Routine sale": "signal-routine",
  "Inflated was-price": "signal-inflated",
};

export function signalChip(d) {
  return `<p class="signal ${SIGNAL_CLASS[d.signal] || ""}"><b>${d.signal}</b> — ${d.evidence}</p>`;
}

export function cardHtml(d) {
  const off = discountOf(d);
  return `<article class="card">
    <div class="meta">
      <span class="pill store">${d.store}</span>
      <span class="pill">${d.category}</span>
    </div>
    <h2><a href="#/deal/${d.id}">${d.title}</a></h2>
    <div class="prices">
      <span class="now">${money(d.price)}</span>
      <span class="was">${money(d.was)}</span>
      <span class="off">${off}% off</span>
      <span class="save">Save ${money(savedOf(d))}</span>
    </div>
    ${signalChip(d)}
    <p class="checked">Checked ${CHECKED_LABEL}</p>
    <p class="source">Source: ${d.source}</p>
    <a class="go" href="${d.url}" target="_blank" rel="noopener">See it at ${d.store} &rarr;</a>
  </article>`;
}

function fillMenus() {
  const cats = [...new Set(deals.map((d) => d.category))].sort();
  const stores = [...new Set(deals.map((d) => d.store))].sort();
  for (const c of cats) {
    const o = document.createElement("option");
    o.value = c;
    o.textContent = c;
    catSelect.append(o);
  }
  for (const s of stores) {
    const o = document.createElement("option");
    o.value = s;
    o.textContent = s;
    storeSelect.append(o);
  }
}

function fillStats() {
  const totalSaved = deals.reduce((s, d) => s + savedOf(d), 0);
  const newLows = deals.filter((d) => d.signal === "New low").length;
  const biggest = Math.max(...deals.map(discountOf));
  const stats = document.getElementById("stats");
  stats.innerHTML = `
    <div><dt>Deals</dt><dd>${deals.length}</dd></div>
    <div><dt>Stores</dt><dd>${new Set(deals.map((d) => d.store)).size}</dd></div>
    <div><dt>New lows</dt><dd>${newLows}</dd></div>
    <div><dt>Biggest cut</dt><dd>${biggest}%</dd></div>
    <div><dt>Total savings</dt><dd>$${Math.round(totalSaved).toLocaleString("en-US")}</dd></div>`;
}

function readFilters() {
  return {
    q: qInput.value.trim().toLowerCase(),
    cat: catSelect.value,
    store: storeSelect.value,
    min: Number(minSelect.value),
    sort: sortSelect.value,
  };
}

function applyFilters(list, f, route) {
  let out = list.slice();
  if (route && route.kind === "lows") out = out.filter((d) => d.signal === "New low");
  if (route && route.kind === "under") out = out.filter((d) => d.price < route.max);
  if (route && route.kind === "cat") out = out.filter((d) => d.category === route.value);
  if (f.q) {
    out = out.filter((d) =>
      (d.title + " " + d.store + " " + d.category).toLowerCase().includes(f.q),
    );
  }
  if (f.cat) out = out.filter((d) => d.category === f.cat);
  if (f.store) out = out.filter((d) => d.store === f.store);
  if (f.min) out = out.filter((d) => discountOf(d) >= f.min);
  if (f.sort === "off") out.sort((a, b) => discountOf(b) - discountOf(a));
  if (f.sort === "save") out.sort((a, b) => savedOf(b) - savedOf(a));
  if (f.sort === "low") out.sort((a, b) => a.price - b.price);
  if (f.sort === "high") out.sort((a, b) => b.price - a.price);
  return out;
}

function renderList(route) {
  const f = readFilters();
  const shown = applyFilters(deals, f, route);
  const active = [...new Set([
    route && route.kind === "lows" ? "new lows only" : "",
    route && route.kind === "under" ? "under $" + route.max : "",
    route && route.kind === "cat" ? route.value : "",
    f.q ? `matching “${qInput.value.trim()}”` : "",
    f.cat,
    f.store,
    f.min ? f.min + "% off or more" : "",
  ].filter(Boolean))];
  countLine.textContent =
    shown.length === deals.length && active.length === 0
      ? `Showing all ${deals.length} deals, biggest discount first.`
      : `Showing ${shown.length} of ${deals.length} deals` +
        (active.length ? ` — ${active.join(", ")}` : "") +
        ".";
  if (!shown.length) {
    app.innerHTML = `<div class="empty"><p>No deals match those filters.</p>
      <button type="button" id="clear">Clear search &amp; filters</button></div>`;
    document.getElementById("clear").addEventListener("click", () => {
      qInput.value = "";
      catSelect.value = "";
      storeSelect.value = "";
      minSelect.value = "0";
      location.hash = "#/";
    });
    return;
  }
  app.innerHTML = `<div class="grid">${shown.map(cardHtml).join("")}</div>`;
}

function parseRoute() {
  const hash = location.hash || "#/";
  const parts = hash.replace(/^#\//, "").split("/");
  if (parts[0] === "deal" && parts[1]) return { kind: "deal", id: parts[1] };
  if (parts[0] === "lows") return { kind: "lows" };
  if (parts[0] === "under50") return { kind: "under", max: 50 };
  if (parts[0] === "under100") return { kind: "under", max: 100 };
  if (parts[0] === "cat" && parts[1]) {
    return { kind: "cat", value: decodeURIComponent(parts[1]) };
  }
  return { kind: "list" };
}

function route() {
  const r = parseRoute();
  const controls = document.querySelector(".controls");
  const hero = document.querySelector(".hero");
  if (r.kind === "deal") {
    controls.style.display = "none";
    hero.style.display = "none";
    countLine.textContent = "";
    renderDetail(r.id);
  } else {
    controls.style.display = "";
    hero.style.display = "";
    if (r.kind === "cat") catSelect.value = r.value;
    renderList(r.kind === "list" ? null : r);
  }
  window.__shotReady = true;
}

for (const el of [qInput, catSelect, storeSelect, minSelect, sortSelect]) {
  el.addEventListener("input", () => {
    if (parseRoute().kind !== "deal") renderList(parseRoute().kind === "list" ? null : parseRoute());
  });
}
window.addEventListener("hashchange", route);

fillMenus();
fillStats();
route();
