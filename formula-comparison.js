const alphabeticalIndexUrl = "https://support.microsoft.com/en-us/excel/excel-functions-alphabetical";
const pythonFunctionUrl = "https://support.microsoft.com/en-us/excel/functions/py-function";
const formulaProfiles = {
  SheetTutor: {
    stars: 1, workspace: "Task worksheets and workshops",
    workspaceNote: "Enter your own formulas, change source cells and recalculate. Each sheet opens around a particular exercise or workshop.",
    workspaceUrl: sheetTutor + "/first-workbook-course",
    intellisense: ["Limited", "Suggestions only inside cells",
      "In the SUMIFS exercise, choose Your turn and edit a cell. Typing =SUMI lists SUMIF and SUMIFS. Tab inserts SUMIF and opens its argument guide. The same prefix in the formula bar shows no suggestions, and Tab leaves the text as typed.",
      sheetTutor + "/tasks/sumifs-multiple-criteria/practice"],
    engineUrl: sheetTutor + "/functions", engineLink: "Function checks",
    method: "SheetTutor reports a successful calculation for each checked example. Some other functions use attached data or a local model. Reference entries and native Excel examples require Excel for the underlying calculation.",
    trainingNote: "The courses teach formulas in sequence. Individual function challenges also teach syntax, including for functions whose live service is unavailable in the sheet."
  },
  "Cell by Cell": {
    stars: 2, workspace: "Open spreadsheet playground",
    workspaceNote: "Start with a blank sheet or sample data. Enter formulas and use the compact toolbar for tables, charts and sorting.",
    workspaceUrl: cellByCell + "/playground",
    intellisense: ["Yes", "Completion and nested argument hints",
      "On 4 December 2026, =RANK.E suggested RANK.EQ first in both editors and Tab inserted =RANK.EQ(. In the formula bar, =STDEV. offered STDEV.S and Tab accepted it when highlighted. In =IF(1,SUM(1,2), the hint highlighted IF’s third argument.",
      cellByCell + "/playground"],
    engineUrl: cellByCell + "/functions", engineLink: "Function reference",
    registryUrl: cellByCell + "/assets/index-CqB6HmVf.js",
    method: "On 4 December 2026, the live playground registered the same 414 Excel-indexed names as before: 376 reference entries and 38 additional aliases, including STDEV.S and RANK.EQ. Each distinct Excel spelling counts once.",
    trainingNote: "Course links identify a lesson that explains or uses the function in a worked formula. The playground’s function reference also has examples outside the course."
  },
  "The Work Gym": {
    stars: 3, workspace: "Excel-style ribbon and workbook",
    workspaceNote: "Import your own CSV, write formulas and use ribbon commands to build charts and PivotTables. The playground runs The Work Gym’s own workbook engine.",
    workspaceUrl: workGym + "/playground/excel/",
    intellisense: ["Yes", "Completion and nested argument hints",
      "In a cell or the formula bar, type =SUMI and press Tab to insert SUMIF. Typing =RANK.E also suggests RANK.EQ. In =IF(A1,SUM(1,2), the hint highlights IF’s third argument after the final comma.",
      workGym + "/playground/excel/"],
    engineUrl: workGym + "/playground/excel/", engineLink: "Excel playground",
    method: "We calculated examples in the playground’s workbook engine and checked their results, including spill cells where specified. Excluded names returned #NAME? or the explicit #N/IMPL! error. Each passing function has at least one working example.",
    trainingNote: "Lesson links point to public exercise descriptions or worked formulas. The first unit is free. Later units normally require a plan."
  },
  FormulaStreak: {
    stars: 1, workspace: "Formula grids in lessons and guides",
    workspaceNote: "Edit a formula and see its result change inside the exercise. Some cells are locked, and the lesson grid has no Excel ribbon.",
    workspaceUrl: formulaStreak + "/learn/first-formula",
    intellisense: ["Yes", "Completion and nested argument hints",
      "In the first lesson, type =SUMI in E2 or its formula bar and press Tab to insert SUMIF. Typing =RANK.E suggests RANK.EQ. In =IF(A1,SUM(1,2),0), moving the cursor back between the inner comma and the 2 highlights SUM’s second argument.",
      formulaStreak + "/learn/first-formula"],
    engineUrl: formulaStreak + "/learn/first-formula", engineLink: "Lesson worksheet",
    registryUrl: formulaStreak + "/assets/sheet-xJ8oC_Tk.js",
    method: "We counted registered worksheet functions and special forms such as LAMBDA, including the callable TRUE() and FALSE(). ARRAYFORMULA and SPLIT are available as extra names outside the Excel index.",
    trainingNote: "The provider identifies 81 functions in its course reference. The count also includes functions named in lesson descriptions. Free guides have editable examples, including for some Pro lessons."
  },
  "Nail Excel": {
    stars: 1, workspace: "Interactive exercise and project worksheets",
    workspaceNote: "The starter drill uses Ctrl+Right (Cmd+Right on Mac) to jump to the edge of the data. Standalone exercises let you edit formulas, and multi-sheet projects offer a larger workbook. Worksheet-tools lessons add a toolbar for formatting, tables and freeze panes.",
    workspaceUrl: nailExcelShortcut,
    intellisense: ["Yes", "Completion and nested argument hints",
      "Tab completed =SUMI to SUMIF in the cell and =RANK.E to RANK.EQ in the formula bar. On 4 December 2026, the formula bar also showed argument hints: in =IF(1,SUM(1, the hint highlighted SUM’s second argument, and after 2), it highlighted IF’s third argument. The cell editor already showed these hints.",
      nailExcelFormula],
    engineUrl: nailExcelFormula, engineLink: "Editable SUMIF and SUMIFS exercise",
    registryUrl: nailExcel + "/assets/src-DEyzWIcN.js",
    method: "On 4 December 2026, the public worksheet engine registered 418 functions, up from 100 on 2 December. All match names in the Microsoft index. On the SUMIF practice page, =LAMBDA(x,x*2)(3) returned 6, =SUM(MAP(SEQUENCE(3),LAMBDA(x,x*x))) returned 14 and =PY(1) returned #NAME?.",
    trainingNote: "Course links cover named lesson topics and worked formulas in the published syllabus. The free allowance applies to any lesson. Standalone guides also offer free practice for topics such as LET and LAMBDA."
  }
};

const simulatorLabels = { Yes: "Available", Limited: "Limited", No: "Unavailable", Unverified: "Unverified" };
const simulatorEvidence = {
  "Checked example": { status: "Yes", description: "SheetTutor reports a successful worksheet calculation for each of these functions." },
  "Tested example": { status: "Yes", description: "At least one example per function returned the expected result in The Work Gym’s playground." },
  "Engine list": { status: "Yes", description: "The site’s function reference or worksheet engine lists these names as available." },
  "Engine alias": { status: "Yes", description: "The worksheet accepts these spellings as alternate names for functions it supports." },
  "Local cube practice": { status: "Limited", description: "These cube functions use a local data model provided for practice." },
  "Attached-file practice": { status: "Limited", description: "These examples use files attached to the exercise." },
  "Attached-history practice": { status: "Limited", description: "The example uses historical data attached to the exercise." },
  "PivotTable practice": { status: "Limited", description: "The example uses a PivotTable provided in the practice workbook." },
  "Picture practice": { status: "Limited", description: "The function is available in a picture practice exercise." },
  "Reference": { status: "No", description: "The site explains these functions in its reference. Calculating them requires Excel." },
  "Native Excel examples": { status: "No", description: "The site provides examples that require Excel to calculate." },
  "Unknown function": { status: "No", description: "The worksheet returned #NAME? for these function names." },
  "Unimplemented": { status: "No", description: "The worksheet returned #N/IMPL!, its error for functions with no implementation." },
  "Outside engine list": { status: "No", description: "These names are absent from the worksheet engine’s function list." },
  "Unverified": { status: "Unverified", description: "The available sources leave worksheet support for these names unconfirmed." }
};

function indexFunctionGroups(groups = {}) {
  const index = new Map();
  for (const [group, names] of Object.entries(groups)) {
    for (const name of names.split(/\s+/)) index.set(name, group);
  }
  return index;
}

function formulaLink(label, url) {
  const link = element("a", label);
  link.href = url;
  return link;
}

function functionRecord(site, name, index) {
  const profile = formulaProfiles[site.name];
  const listed = index.simulator.get(name);
  const hasRegistry = Boolean(profile.registryUrl);
  const runtime = name === "PY" ? "Unknown function" : listed ?? (hasRegistry ? "Outside engine list" : "Unverified");
  let runtimeUrl = profile.registryUrl ?? profile.engineUrl;
  let training = "Lesson unverified";
  let trainingUrl = site.curriculum;
  if (site.name === "SheetTutor") {
    if (listed === "Unknown function") {
      runtimeUrl = sheetTutor + "/functions/lambda/practice";
    } else if (listed) {
      runtimeUrl = sheetTutor + "/functions/" + name.toLowerCase().replaceAll(".", "-");
      training = "Guided challenge";
      trainingUrl = runtimeUrl + "/game";
    }
  } else if (site.name === "Cell by Cell" && listed === "Engine list") {
    runtimeUrl = cellByCell + "/functions/" + name;
    training = "Reference example";
    trainingUrl = runtimeUrl;
  }
  const lesson = index.lessons.get(name) ?? index.courseReference.get(name);
  const guide = index.guides.get(name);
  if (lesson) {
    training = "Course";
    trainingUrl = new URL(lesson, site.website).href;
  } else if (guide) {
    training = "Free guide";
    trainingUrl = new URL(guide, site.website).href;
  }
  if (name === "PY" && site.name !== "SheetTutor") runtimeUrl = profile.workspaceUrl;
  return { runtime, runtimeUrl, training, trainingUrl, guide, courseReference: lesson && !index.lessons.has(name) };
}

function formulaNameLists(cell, groups) {
  for (const [label, names] of groups) {
    const list = element("details", "", "function-list");
    list.append(element("summary", label + " (" + names.length + ")"), element("p", names.join(", "), "function-names"));
    cell.append(list);
  }
}

function formulaCounts(records, key, names = excelFunctionIndex) {
  const groups = new Map();
  for (const name of names) {
    const group = key(records.get(name));
    if (!groups.has(group)) groups.set(group, []);
    groups.get(group).push(name);
  }
  return groups;
}

function addCompatibilityLists(cell, records, statusGroups) {
  for (const [status, label] of Object.entries(simulatorLabels)) {
    const names = statusGroups.get(status);
    if (!names) continue;
    const list = element("details", "", "function-list");
    list.append(element("summary", label + " (" + names.length + ")"));
    for (const [evidence, groupNames] of formulaCounts(records, record => record.runtime, names)) {
      list.append(element("p", simulatorEvidence[evidence].description, "function-list-description"),
        element("p", groupNames.join(", "), "function-names"));
    }
    cell.append(list);
  }
}

function addFunctionResult(cell, name, record, site) {
  cell.replaceChildren();
  const { status } = simulatorEvidence[record.runtime];
  cell.append(element("span", "Simulator", "rating-label"));
  cell.append(element("span", status, "state " + status.toLowerCase()));
  const evidence = record.runtime === "Unknown function" ? "Returned #NAME?" : record.runtime;
  cell.append(formulaLink(evidence, record.runtimeUrl));
  let trainingLabel = record.courseReference ? "Course function reference" : record.training;
  if (name === "LAMBDA" && record.training === "Course") {
    trainingLabel = ["The Work Gym", "FormulaStreak", "Nail Excel"].includes(site.name) ? "Paid course lesson" : "Free course lesson";
  }
  cell.append(element("span", "Training", "rating-label"), formulaLink(trainingLabel, record.trainingUrl));
  if (record.guide && record.training === "Course") {
    cell.append(formulaLink("Free guide", new URL(record.guide, site.website).href));
  }
}

function editingResult(site, group, id) {
  const gestures = worksheetGestureRuns[site.name];
  if (gestures?.references[id]) return [...gestures.references[id], gestures.surface, gestures.url, gestures.date];
  const followUp = formulaEditingFollowUps[id];
  const observation = followUp?.results[site.name];
  if (observation) return [...observation, followUp.date];
  const run = formulaEditingRuns[site.name];
  if (!run && site.name === "SheetTutor") return ["N/A"];
  if (run?.results[id]) return run.results[id];
  const reason = run?.unavailable?.[group.name];
  return reason ? ["Unavailable", reason] : ["Untested", "Awaiting a hands-on check."];
}

function addFormulaEditingSection(group, section, index, rankedSites, detail) {
  const summary = group.insertRow();
  summary.id = "editing-section-" + index;
  summary.className = "detail";
  const heading = element("th");
  heading.scope = "row";
  const disclosure = element("button", section.name, "disclosure");
  disclosure.type = "button";
  disclosure.setAttribute("aria-expanded", "false");
  heading.append(disclosure);
  summary.append(heading);

  const setup = group.insertRow();
  setup.id = summary.id + "-setup";
  const instructions = element("td", "", "group-title");
  instructions.colSpan = rankedSites.length + 1;
  instructions.append(element("span", section.setup, "group-note"));
  setup.append(instructions);

  const rows = [setup];
  const statusStyles = { Pass: "yes", Fail: "no", Unavailable: "no", Untested: "unverified" };
  for (const [id, name, gesture, expected] of section.cases) {
    const test = group.insertRow();
    test.id = "editing-" + id;
    const label = element("th", name);
    label.scope = "row";
    label.append(element("span", gesture, "cell-note"), element("span", "Excel · " + expected, "cell-note"));
    test.append(label);
    for (const site of rankedSites) {
      const cell = test.insertCell();
      const [status, evidence, surface, url, date] = editingResult(site, section, id);
      if (status === "N/A") {
        cell.textContent = status;
        continue;
      }
      cell.append(element("span", status, "state " + statusStyles[status]));
      if (status !== "Unavailable" || url) cell.append(element("span", evidence, "cell-note"));
      if (url) cell.append(formulaLink(surface + " · " + date, url));
    }
    rows.push(test);
  }

  function updateVisibility() {
    summary.hidden = detail.hidden;
    const expanded = disclosure.getAttribute("aria-expanded") === "true";
    for (const row of rows) row.hidden = detail.hidden || !expanded;
  }
  disclosure.setAttribute("aria-controls", rows.map(row => row.id).join(" "));
  disclosure.addEventListener("click", () => {
    disclosure.setAttribute("aria-expanded", String(disclosure.getAttribute("aria-expanded") === "false"));
    updateVisibility();
  });
  updateVisibility();
  return { summary, updateVisibility };
}

function addFormulaEditing(group, rankedSites) {
  const { row, detail, heading } = featureRows(group, "Formula editing fidelity", "formula-editing",
    "Each gesture earns one point for the expected result. Unavailable gestures earn zero. Untested cases are excluded and counted separately.");
  heading.append(element("span", "How closely does editing a worksheet feel like desktop Excel?", "cell-note"));
  detail.cells[0].append(formulaLink("Practice CSV", "exercises/formula-editing.csv"),
    formulaLink("Excel reference operators", "https://support.microsoft.com/en-us/excel/calculation-operators-and-precedence-in-excel"),
    formulaLink("Excel table reference guide", "https://support.microsoft.com/en-us/excel/using-structured-references-with-excel-tables"));
  const sections = formulaEditingGroups.map((section, index) => addFormulaEditingSection(group, section, index, rankedSites, detail));
  const disclosure = heading.querySelector("button");
  disclosure.setAttribute("aria-controls", [detail.id, ...sections.map(({ summary }) => summary.id)].join(" "));
  disclosure.addEventListener("click", () => {
    for (const section of sections) section.updateVisibility();
  });

  for (const site of rankedSites) {
    const run = formulaEditingRuns[site.name];
    const cell = row.insertCell();
    const notes = detail.insertCell();
    const subtotals = sections.map(({ summary }) => summary.insertCell());
    if (!run) {
      const status = site.name === "SheetTutor" ? "N/A" : "Untested";
      cell.append(element("strong", status));
      notes.textContent = site.name === "SheetTutor" ? "See Worksheet references and Worksheet selection for the spot checks." : "No review recorded.";
      for (const [index, section] of formulaEditingGroups.entries()) {
        const hasObservation = section.cases.some(([id]) => editingResult(site, section, id)[0] !== status);
        subtotals[index].textContent = hasObservation ? "See case" : status;
      }
      continue;
    }
    let passed = 0, scored = 0, untested = 0;
    for (const [index, section] of formulaEditingGroups.entries()) {
      const statuses = section.cases.map(([id]) => editingResult(site, section, id)[0]);
      const matches = statuses.filter(status => status === "Pass").length;
      const checked = statuses.filter(status => status !== "Untested").length;
      const unchecked = statuses.length - checked;
      passed += matches;
      scored += checked;
      untested += unchecked;
      const subtotal = subtotals[index];
      subtotal.append(element("strong", checked ? matches + "/" + checked + " matched" : "Untested"));
      if (checked && unchecked) subtotal.append(element("span", unchecked + " untested", "cell-note"));
      const reason = run.unavailable?.[section.name];
      if (reason) subtotal.append(element("span", reason, "cell-note"));
    }
    if (scored) addFidelityScore(cell, passed, scored, site.name + " formula editing fidelity");
    if (untested) cell.append(element("span", untested + " untested", "cell-note"));
    notes.append(element("p", "Typed reference check · " + run.engine, "cell-note"));
    if (run.engineSource) {
      const [surface, url, date] = run.engineSource;
      notes.append(formulaLink(surface + " · " + date, url));
    }
    notes.append(formulaLink(run.surface + " · " + run.date, site.worksheet));
  }
}

function addFidelityScore(cell, passed, scored, label) {
  const percent = Math.round(100 * passed / scored);
  cell.append(element("strong", percent + "% · " + passed + "/" + scored + " matched"));
  const meter = element("meter", "", "editing-meter");
  meter.max = scored;
  meter.value = passed;
  meter.setAttribute("aria-label", label);
  cell.append(meter);
}

function addUiFidelity(group, rankedSites) {
  const { row, detail, heading } = featureRows(group, "UI fidelity", "ui-fidelity");
  heading.append(element("span", "Row and column context menus, worksheet selection and copy feedback.", "cell-note"));
  const caseRows = [];
  for (const { results, method, cases } of worksheetGestureGroups) {
    detail.cells[0].append(element("p", method, "cell-note"));
    for (const [id, name, expected] of cases) {
      const test = group.insertRow();
      test.id = detail.id + "-" + id;
      test.hidden = true;
      const label = element("th", name);
      label.scope = "row";
      label.append(element("span", expected, "cell-note"));
      test.append(label);
      caseRows.push({ test, results, id });
    }
  }
  const disclosure = heading.querySelector("button");
  disclosure.setAttribute("aria-controls", [detail.id, ...caseRows.map(({ test }) => test.id)].join(" "));
  disclosure.addEventListener("click", () => {
    for (const { test } of caseRows) test.hidden = detail.hidden;
  });
  for (const site of rankedSites) {
    const run = worksheetGestureRuns[site.name];
    const notes = detail.insertCell();
    if (run?.noHeaderMenu) notes.append(element("p", run.noHeaderMenu));
    if (run) notes.append(formulaLink(run.surface + " · " + run.date, run.url));
    let passed = 0, scored = 0;
    for (const { test, results, id } of caseRows) {
      const noMenu = results === "menu" && run?.noHeaderMenu;
      const [status, evidence] = run?.[results]?.[id] ?? [noMenu ? "Unavailable" : "Untested"];
      const cell = test.insertCell();
      const styles = { Pass: "yes", Fail: "no", Unavailable: "no", Untested: "unverified" };
      cell.append(element("span", status, "state " + styles[status]));
      if (evidence) cell.append(element("span", evidence, "cell-note"));
      if (status === "Pass") passed++;
      if (status !== "Untested") scored++;
    }
    const cell = row.insertCell();
    if (scored) addFidelityScore(cell, passed, scored, site.name + " UI fidelity");
    if (scored < caseRows.length) cell.append(element("span", (caseRows.length - scored) + " untested", "cell-note"));
  }
}

function addFormulaComparison(group, rankedSites) {
  const breadth = featureRows(group, "Simulator breadth", "simulator-breadth");
  breadth.detail.cells[0].textContent = "0 stars for no worksheet, 1 for exercise sheets, 2 for a general playground with spreadsheet tools, 3 for an Excel-style ribbon with data import and reporting tools.";
  addUiFidelity(group, rankedSites);
  const intellisense = featureRows(group, "Formula IntelliSense", "formula-intellisense",
    "Yes means the editor suggested the tested function names, inserted a selection with Tab in both the cell and formula bar, and tracked the current argument in a nested formula. Limited means part of that worked. No means neither editor offered live suggestions or argument hints.");
  addFormulaEditing(group, rankedSites);
  const compatibility = featureRows(group, "Formula compatibility", "formula-compatibility");
  compatibility.heading.append(element("span", "Excel function index · 29 Nov 2026", "cell-note"));
  compatibility.detail.cells[0].replaceChildren(element("p", "Counts use 521 distinct English function names, including legacy spellings. Open a list to see how availability was determined for that site. Individual arguments and edge cases can differ from Excel."),
    formulaLink("Microsoft’s alphabetical index", alphabeticalIndexUrl));
  const training = featureRows(group, "Formula training", "formula-training");
  training.heading.append(element("span", "Functions with a linked learning resource", "cell-note"));
  training.detail.cells[0].textContent = "Course counts include named lesson topics and functions used in worked formulas. Expand a list to browse the names. Use the lookup for a direct lesson or guide.";

  const lookup = group.insertRow();
  const heading = element("th");
  heading.scope = "row";
  const label = element("label", "Look up a function");
  label.htmlFor = "formula-lookup";
  const select = element("select");
  select.id = label.htmlFor;
  for (const [title, names] of [["Excel alphabetical index", excelFunctionIndex], ["Additional names", additionalFunctions]]) {
    const options = element("optgroup");
    options.label = title;
    for (const name of names) options.append(new Option(name, name));
    select.append(options);
  }
  select.value = "LAMBDA";
  heading.append(label, select);
  lookup.append(heading);
  const python = group.insertRow();
  const pythonHeading = element("th");
  pythonHeading.scope = "row";
  pythonHeading.append(formulaLink("Python in Excel (PY)", pythonFunctionUrl), element("span", "Runs Python code in a cell. Counted separately from the index.", "cell-note"));
  python.append(pythonHeading);
  const lookups = [];
  for (const site of rankedSites) {
    const profile = formulaProfiles[site.name];
    const inventory = formulaInventories[site.name];
    const index = Object.fromEntries(["simulator", "lessons", "courseReference", "guides"].map(key => [key, indexFunctionGroups(inventory[key])]));
    const records = new Map([...excelFunctionIndex, ...additionalFunctions].map(name => [name, functionRecord(site, name, index)]));
    breadth.row.insertCell().append(starRating(profile.stars, 3), element("span", profile.workspace, "cell-note"));
    breadth.detail.insertCell().append(element("p", profile.workspaceNote), formulaLink("Practice workspace", profile.workspaceUrl));
    addRating(intellisense.row.insertCell(), intellisense.detail.insertCell(), profile.intellisense, "Formula IntelliSense", site.name);

    const runtimeGroups = formulaCounts(records, record => simulatorEvidence[record.runtime].status);
    const cell = compatibility.row.insertCell();
    cell.append(element("strong", (runtimeGroups.get("Yes")?.length ?? 0) + " / " + excelFunctionIndex.length + " available"));
    const otherStatuses = ["Limited", "No", "Unverified"].filter(status => runtimeGroups.has(status));
    cell.append(element("span", otherStatuses.map(status => runtimeGroups.get(status).length + " " + simulatorLabels[status].toLowerCase()).join(" · "), "cell-note"));
    const detail = compatibility.detail.insertCell();
    detail.append(element("p", profile.method), formulaLink(profile.engineLink, profile.engineUrl));
    if (site.name === "The Work Gym") detail.append(formulaLink("Worked example inputs", sheetTutor + "/functions"));
    if (profile.registryUrl) detail.append(formulaLink("Worksheet engine", profile.registryUrl));
    addCompatibilityLists(detail, records, runtimeGroups);

    const lessons = formulaCounts(records, record => record.training);
    const courseTotal = lessons.get("Course")?.length ?? 0;
    const summary = training.row.insertCell();
    summary.append(element("strong", courseTotal + " named in courses"));
    const extraTraining = [["Guided challenge", "more with guided challenges"], ["Free guide", "more in free guides"], ["Reference example", "more with reference examples"]];
    for (const [key, description] of extraTraining) {
      if (lessons.has(key)) summary.append(element("span", lessons.get(key).length + " " + description, "cell-note"));
    }
    const trainingDetail = training.detail.insertCell();
    trainingDetail.append(element("p", profile.trainingNote), formulaLink("Course catalogue", site.curriculum));
    if (inventory.courseReference) trainingDetail.append(formulaLink("Course function reference", formulaStreak + "/functions"));
    formulaNameLists(trainingDetail, lessons);
    const result = lookup.insertCell();
    result.className = "function-result";
    lookups.push({ result, site, records });
    const pythonCell = python.insertCell();
    pythonCell.className = "function-result";
    addFunctionResult(pythonCell, "PY", records.get("PY"), site);
  }
  function showFunction() {
    for (const { result, site, records } of lookups) addFunctionResult(result, select.value, records.get(select.value), site);
  }
  select.addEventListener("change", showFunction);
  showFunction();
}
