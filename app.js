const matrix = document.querySelector("#comparison");
const rankedSites = [...sites].sort((a, b) => (b.overall?.score ?? -1) - (a.overall?.score ?? -1));
const topics = [...new Set(features.map(feature => feature.topic))];

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function starRating(score, maximum) {
  const stars = element("span", "★".repeat(score) + "☆".repeat(maximum - score), "stars");
  stars.setAttribute("role", "img");
  stars.setAttribute("aria-label", score + " out of " + maximum + " stars");
  return stars;
}

function addRating(cell, detailCell, rating, featureName, siteName, kind) {
  const [status, label, evidence, url] = rating;
  const line = element("div", "", "rating");
  if (kind) line.append(element("span", kind, "rating-label"));
  line.append(element("span", status, "state " + status.toLowerCase().replaceAll(" ", "-")));
  cell.append(line);
  if (label) cell.append(element("span", label, "cell-note"));

  const source = element("a", kind ? kind + " source" : "View source");
  source.href = url;
  source.setAttribute("aria-label", [siteName, kind, "source for", featureName].filter(Boolean).join(" "));
  const note = element("div", "", "evidence");
  if (kind) note.append(element("strong", kind));
  note.append(element("p", evidence), source);
  detailCell.append(note);
}

function featureRows(group, name, detailId, note) {
  const row = group.insertRow();
  const heading = element("th");
  heading.scope = "row";
  row.append(heading);
  const disclosure = element("button", name, "disclosure");
  disclosure.type = "button";
  disclosure.setAttribute("aria-label", name);
  heading.append(disclosure);
  const detail = group.insertRow();
  detail.id = detailId;
  detail.hidden = true;
  disclosure.setAttribute("aria-expanded", "false");
  disclosure.setAttribute("aria-controls", detail.id);
  const detailHeading = element("th", name + " evidence");
  detailHeading.scope = "row";
  if (note) detailHeading.append(element("p", note, "cell-note"));
  detail.append(detailHeading);
  detail.className = "detail";
  disclosure.addEventListener("click", () => {
    detail.hidden = !detail.hidden;
    disclosure.setAttribute("aria-expanded", String(!detail.hidden));
  });
  return { row, detail, heading };
}

function addFeature(group, feature) {
  const { row, detail } = featureRows(group, feature.name, "detail-" + features.indexOf(feature), feature.note);
  for (const site of rankedSites) {
    const rating = feature.cells[sites.indexOf(site)];
    const cell = row.insertCell();
    const detailCell = detail.insertCell();
    if (rating.simulator) {
      addRating(cell, detailCell, rating.simulator, feature.name, site.name, "Simulator");
      addRating(cell, detailCell, rating.course, feature.name, site.name, "Course");
    } else {
      addRating(cell, detailCell, rating, feature.name, site.name);
    }
  }
}

function addPricing(cell, site) {
  const { free, plans, source, extra, date = "29 Nov 2026" } = site.pricing;
  const freeLabel = element("a", "Free");
  freeLabel.href = source;
  freeLabel.setAttribute("aria-label", site.name + " pricing");
  cell.append(freeLabel, element("span", free, "cell-note"));
  for (const [name, rates] of plans ?? []) {
    cell.append(element("strong", name, "plan-name"), element("span", rates, "cell-note"));
  }
  if (extra) {
    const details = element("details");
    details.append(element("summary", extra.label));
    for (const note of extra.notes) details.append(element("p", note));
    const link = element("a", extra.link);
    link.href = extra.url;
    details.append(link);
    cell.append(details);
  }
  cell.append(element("span", "Checked " + date, "cell-note"));
}

const linkTypes = [
  ["website", "Website"],
  ["googlePlay", "Google Play"],
  ["appStore", "App Store"]
];
const linksRow = document.querySelector("#site-links");
const overallRow = document.querySelector("#overall-rating");
const pricingRow = document.querySelector("#pricing");
for (const site of rankedSites) {
  const heading = element("th", site.name);
  heading.scope = "col";
  matrix.tHead.rows[0].append(heading);
  const overallCell = overallRow.insertCell();
  if (site.overall) {
    const review = element("figure", "", "overall-review");
    const quote = element("blockquote");
    quote.append(element("p", site.overall.review));
    if (site.overall.recommendation) quote.append(element("p", site.overall.recommendation));
    review.append(quote, element("figcaption", site.overall.attribution ?? "~Sancarn 30/11/2026"));
    overallCell.append(element("strong", site.overall.score + "/10"), review);
  } else {
    overallCell.append(element("strong", "Unrated"));
  }
  addPricing(pricingRow.insertCell(), site);
  const cell = linksRow.insertCell();
  for (const [key, label] of linkTypes) {
    if (!site[key]) continue;
    const link = element("a", "", "site-link");
    link.href = site[key];
    link.setAttribute("aria-label", site.name + " · " + label);
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("aria-hidden", "true");
    const icon = document.createElementNS(svg.namespaceURI, "use");
    icon.setAttribute("href", "#icon-" + key);
    svg.append(icon);
    link.append(svg, label);
    cell.append(link);
  }
}
for (const topic of topics) {
  const group = matrix.createTBody();
  const title = element("th", topic, "group-title");
  title.scope = "rowgroup";
  title.colSpan = sites.length + 1;
  if (topic === "Desktop Excel practice") {
    title.append(element("span", "For keyboard shortcuts, Simulator rates what you can do in the worksheet. Course means a lesson or workshop teaches the topic. One lesson can cover several shortcuts. Expand a row to see which ones.", "group-note"));
  }
  if (topic === "Topics & tools") {
    group.id = "topics-and-tools";
    title.append(element("span", "Simulator means you can use the feature in the site's worksheet as you would in Excel. Course means a lesson or workshop teaches it. A walkthrough counts.", "group-note"));
  }
  group.insertRow().append(title);
  for (const feature of features.filter(feature => feature.topic === topic)) {
    addFeature(group, feature);
  }
}
const formulaSection = document.querySelector("#formula-section");
formulaSection.rows[0].cells[0].colSpan = sites.length + 1;
addFormulaComparison(formulaSection, rankedSites);
