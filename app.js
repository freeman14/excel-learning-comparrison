const matrix = document.querySelector("#comparison");
const category = document.querySelector("#category");
const different = document.querySelector("#different");
const count = document.querySelector("#count");
const empty = document.querySelector("#empty");
const topics = [...new Set(features.map(feature => feature.topic))];

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function addFeature(group, feature) {
  const row = group.insertRow();
  const heading = element("th");
  heading.scope = "row";
  row.append(heading);
  const disclosure = element("button", feature.name, "disclosure");
  disclosure.type = "button";
  heading.append(disclosure);
  const detail = group.insertRow();
  detail.id = "detail-" + features.indexOf(feature);
  detail.hidden = true;
  disclosure.setAttribute("aria-expanded", "false");
  disclosure.setAttribute("aria-controls", detail.id);
  const detailHeading = element("th", feature.name + " evidence");
  detailHeading.scope = "row";
  detail.append(detailHeading);
  detail.className = "detail";
  disclosure.addEventListener("click", () => {
    detail.hidden = !detail.hidden;
    disclosure.setAttribute("aria-expanded", String(!detail.hidden));
  });

  feature.cells.forEach(([status, label, evidence, url], index) => {
    const cell = row.insertCell();
    cell.append(element("span", status, "state " + status.toLowerCase()), element("span", label, "cell-note"));
    const source = element("a", "View source");
    source.href = url;
    source.setAttribute("aria-label", sites[index].name + " source for " + feature.name);
    detail.insertCell().append(element("p", evidence), source);
  });
}

function renderMatrix() {
  for (const group of matrix.querySelectorAll(".feature-group")) group.remove();
  let shown = 0;
  for (const topic of topics) {
    if (category.value && category.value !== topic) continue;
    const rows = features.filter(feature =>
      feature.topic === topic && (!different.checked || new Set(feature.cells.map(cell => cell[0])).size > 1)
    );
    if (!rows.length) continue;
    const group = matrix.createTBody();
    group.className = "feature-group";
    const title = element("th", topic, "group-title");
    title.scope = "rowgroup";
    title.colSpan = sites.length + 1;
    group.insertRow().append(title);
    for (const feature of rows) addFeature(group, feature);
    shown += rows.length;
  }
  count.textContent = shown + " of " + features.length + " features";
  empty.hidden = shown > 0;
}

const linkTypes = [
  ["website", "Website"],
  ["googlePlay", "Google Play"],
  ["appStore", "App Store"]
];
const linksRow = document.querySelector("#site-links");
for (const site of sites) {
  const heading = element("th", site.name);
  heading.scope = "col";
  matrix.tHead.rows[0].append(heading);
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
for (const topic of topics) category.add(new Option(topic, topic));
category.addEventListener("change", renderMatrix);
different.addEventListener("change", renderMatrix);
document.querySelector("#reset").addEventListener("click", () => {
  different.checked = false;
  renderMatrix();
  different.focus();
});
renderMatrix();
