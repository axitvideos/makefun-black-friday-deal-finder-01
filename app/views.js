// DealDive detail view: one deal on its own page, with the full verdict,
// the facts a shopper needs to act, and the same product at other stores
// when this finder lists it more than once.
import { deals, CHECKED_LABEL } from "./data.js";
import { discountOf, savedOf, money, signalChip, cardHtml } from "./main.js";

const app = document.getElementById("app");

function verdictTitle(signal) {
  if (signal === "New low") return "Verdict: buy it — this is the lowest price we have seen.";
  if (signal === "Strong price") return "Verdict: a genuinely good price.";
  if (signal === "Routine sale") return "Verdict: a real cut, but nothing special.";
  return "Verdict: be careful — the usual price looks padded.";
}

function sameProductElsewhere(d) {
  const key = d.title.toLowerCase();
  return deals.filter((o) => o.id !== d.id && o.title.toLowerCase() === key);
}

export function renderDetail(id) {
  const d = deals.find((x) => x.id === id);
  if (!d) {
    app.innerHTML = `<div class="empty"><p>That deal is not on this board.</p>
      <p><a href="#/">Back to all deals</a></p></div>`;
    return;
  }
  const off = discountOf(d);
  const elsewhere = sameProductElsewhere(d);
  const related = deals
    .filter((o) => o.id !== d.id && o.category === d.category)
    .sort((a, b) => discountOf(b) - discountOf(a))
    .slice(0, 3);
  const compare = elsewhere.length
    ? `<tr><th>Same product elsewhere</th><td>${elsewhere
        .map((o) => `${o.store}: <strong>${money(o.price)}</strong> (${discountOf(o)}% off)`)
        .join(" · ")}</td></tr>`
    : "";
  app.innerHTML = `<article class="detail">
    <a class="back" href="#/">&larr; All deals</a>
    <h1>${d.title}</h1>
    <div class="meta">
      <span class="pill store">${d.store}</span>
      <span class="pill">${d.category}</span>
    </div>
    <div class="prices">
      <span class="now">${money(d.price)}</span>
      <span class="was">${money(d.was)}</span>
      <span class="off">${off}% off</span>
      <span class="save">Save ${money(savedOf(d))}</span>
    </div>
    <div class="verdict">
      <h2>${verdictTitle(d.signal)}</h2>
      ${signalChip(d)}
    </div>
    <table class="facts">
      <tr><th>Store</th><td>${d.store}</td></tr>
      <tr><th>Sale price</th><td>${money(d.price)}</td></tr>
      <tr><th>Usual price</th><td>${money(d.was)}</td></tr>
      <tr><th>Discount</th><td>${off}% off — ${money(savedOf(d))} saved</td></tr>
      <tr><th>Checked</th><td>${CHECKED_LABEL}</td></tr>
      <tr><th>Price source</th><td>${d.source}</td></tr>
      ${compare}
    </table>
    <a class="go" href="${d.url}" target="_blank" rel="noopener">See it at ${d.store} &rarr;</a>
  </article>
  ${related.length ? `<section class="related"><h2>More ${d.category} deals</h2>
    <div class="grid">${related.map(cardHtml).join("")}</div></section>` : ""}`;
}
