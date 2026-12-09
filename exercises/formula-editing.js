// Stable case IDs tie each observation to a gesture. A missing result means untested.
const formulaEditingGroups = [
  {
    name: "Worksheet references",
    setup: "Use plain cells. Start each edit in the formula bar of a cell outside the referenced ranges. Keep row 1 in view.",
    cases: [
      ["point", "Point to one cell", "Type =COUNTIF( and click A2.", "The draft reads =COUNTIF(A2 and editing continues."],
      ["drag", "Drag a range", "Type =COUNTIF( and drag from A2 to A5.", "The draft reads =COUNTIF(A2:A5."],
      ["unionDrag", "Add a second range with Ctrl", "Type = and drag from A1 to A3. Hold Ctrl while dragging from A5 to B5, then release the mouse before releasing Ctrl.", "The draft still contains both ranges as a comma-delimited reference: A1:A3,A5:B5."],
      ["intersection", "Intersect two references with Space", "Type = and click column A. If the editor cannot insert A:A, start a fresh draft and type =A:A. Press Space, then drag from A2 to B2. Inspect the draft before pressing Enter.", "The draft reads =A:A A2:B2. Enter returns the value of A2, the cell shared by both ranges."],
      ["column", "Click a column letter", "Type =COUNTIF( and click the A column letter.", "The draft reads =COUNTIF(A:A. Row 1 stays in view."],
      ["row", "Click a row number", "Type =COUNTIF( and click row number 1.", "The draft reads =COUNTIF(1:1."],
      ...headerDrags.map(([id, name, gesture, range]) => [
        id, name, "Type = in the formula bar. " + gesture, "Editing continues with the whole-row or whole-column reference " + range + "."
      ]),
      ["double", "Double-click a reference", 'In =COUNTIF(A:A,"Jan"), double-click the colon in A:A in the formula bar.', "All three characters of A:A are selected."],
      ["inside", "Insert before a closing parenthesis", "Type =COUNTIF(), move the caret left once, then drag from A2 to A5.", "The draft reads =COUNTIF(A2:A5)."],
      ["replace", "Replace a selected argument", 'In =COUNTIF(A:A,"Jan"), highlight just A:A, then drag from B2 to B5.', 'The draft reads =COUNTIF(B2:B5,"Jan").'],
      ["openReplace", "Replace the last reference in a draft", "Type =COUNTIF(A2:A5, highlight just A2:A5, then drag from A4 to B4.", "The draft reads =COUNTIF(A4:B4 with one range."],
      ["middle", "Fill a middle argument", "Type =IF(1,,0), move the caret between the commas, then click B2.", "The draft reads =IF(1,B2,0)."],
      ["lookup", "Pick both XLOOKUP arrays", 'Type =XLOOKUP("Jan", then click column A, type a comma and click column B.', 'The draft reads =XLOOKUP("Jan",A:A,B:B.'],
      ["close", "Finish with Enter", 'Type =COUNTIF(A:A,"Jan" and press Enter. Reselect the formula cell.', 'The formula bar shows =COUNTIF(A:A,"Jan") with the closing parenthesis.']
    ]
  },
  {
    name: "Excel tables",
    setup: "Make A1:B5 of the practice data a table named Sales with headers. Start growth cases with a fresh two-column table. For the last two cases, include an empty Amount column in the table before starting.",
    cases: [
      ["edge", "Point at a table header’s top edge", "Outside Sales, type =COUNTIF( and click once at the top edge of the Month header.", "The reference selects the four Month values as Sales[Month]."],
      ["structuredDrag", "Drag a complete table column", "Outside Sales, type =COUNTIF( and drag from A2 to A5, excluding the header.", "The draft reads =COUNTIF(Sales[Month]."],
      ["suggest", "Complete a table column name", "Outside Sales, type =SUM(Sales[ then U. Try accepting Units with Tab.", "The editor offers Units and inserts the column name."],
      ["growDown", "Append a data row", "Enter Apr in A6. Check =ROWS(Sales[Month]) in a cell outside Sales.", "Sales contains five data rows."],
      ["growHeader", "Append a header", "Enter Amount in C1. Check =COLUMNS(Sales[#All]) outside Sales.", "Sales contains three columns including Amount."],
      ["growFormula", "Append a column with a formula", "Leave C1 blank and enter =B2*20 in C2, directly beside Sales. Check =COLUMNS(Sales[#All]) outside Sales.", "Sales expands to three columns."],
      ["currentRow", "Point within the current table row", "In the empty Amount cell C2 inside Sales, type =, click B2, then type *20.", "The formula uses the current row’s Units field, e.g. =[@Units]*20."],
      ["fill", "Fill a calculated column", "In a fresh empty Amount column inside Sales, type = in C2, click B2, type *20 and press Enter once. Inspect C2:C5 and the formula in C3.", "The four rows show 40, 60, 80 and 100, each calculated from its own Units value."]
    ]
  },
  {
    name: "Worksheet selection",
    setup: "Use two adjacent rows with populated cells in each. Keep a populated row outside the selection as a control.",
    cases: [
      ["clearRows", "Clear multiple selected rows", "Select two whole rows. For a keyboard selection, focus a cell in the first row, press Shift+Space, then Shift+Down. Confirm both rows are selected and press Delete once.", "Every populated cell in the selected rows is cleared in place. The cells outside the selection keep their original contents."]
    ]
  }
];

const nailExcelTableEvidence = ["Excel tables · exercise 1", nailExcelTables, "2026-12-09"];

const formulaEditingRuns = {
  "The Work Gym": {
    date: "2026-11-30",
    surface: "Excel playground",
    engine: "Typing =SUM(Sales[Units]) returned 14. Pointing to the same data produced cell addresses.",
    results: {
      point: ["Pass", "=COUNTIF(A2"],
      drag: ["Pass", "=COUNTIF(A2:A5"],
      column: ["Fail", "Inserted A1:A1000 and scrolled to row 1000."],
      row: ["Fail", "Inserted A1:Z1."],
      double: ["Fail", "Only the colon was selected."],
      inside: ["Pass", "=COUNTIF(A2:A5)"],
      replace: ["Fail", "Focus moved to B2 and the formula bar showed B2’s value."],
      openReplace: ["Fail", "The drag triggered “Problem with this formula”. The draft still contained A2:A5."],
      middle: ["Pass", "=IF(1,B2,0)"],
      lookup: ["Fail", '=XLOOKUP("Jan",A1:A1000,B1:B1000'],
      close: ["Pass", '=COUNTIF(A:A,"Jan")'],
      edge: ["Fail", "Inserted A1, the header cell."],
      structuredDrag: ["Fail", "Inserted A2:A5."],
      suggest: ["Fail", "SUM’s argument hint appeared. Units was never offered, and Tab left Sales[U incomplete."],
      growDown: ["Pass", "ROWS(Sales[Month]) returned 5 after entering Apr."],
      growHeader: ["Fail", "Amount appeared in C1. Sales still had two columns."],
      growFormula: ["Fail", "C2 displayed 40. COLUMNS(Sales[#All]) still returned 2."],
      currentRow: ["Fail", "=B2*20"],
      fill: ["Fail", "C2 showed 40. C3:C5 stayed empty even with Amount already inside the table."]
    }
  },
  "Cell by Cell": {
    date: "2026-12-04",
    surface: "Spreadsheet playground",
    engine: "Typing =SUM(FidelitySales[Units]) returned 14. The practice table was named FidelitySales.",
    results: {
      point: ["Pass", "=COUNTIF(A2"],
      drag: ["Pass", "=COUNTIF(A2:A5"],
      column: ["Pass", "The draft contained =COUNTIF(A:A and stayed active in E2 with row 1 in view."],
      row: ["Pass", "The draft contained =COUNTIF(1:1 and stayed active in E2."],
      double: ["Pass", "Double-clicking the colon selected all three characters of A:A."],
      inside: ["Pass", "The drag produced =COUNTIF(A2:A5) after moving the caret left or clicking before the closing parenthesis."],
      replace: ["Pass", '=COUNTIF(B2:B5,"Jan")'],
      openReplace: ["Pass", "=COUNTIF(A4:B4"],
      middle: ["Pass", "=IF(1,B2,0)"],
      lookup: ["Pass", '=XLOOKUP("Jan",A:A,B:B'],
      close: ["Pass", '=COUNTIF(A:A,"Jan")'],
      edge: ["Pass", "Clicking the top edge of Month inserted FidelitySales[Month]."],
      structuredDrag: ["Pass", "Dragging A2:A5 inserted FidelitySales[Month]."],
      suggest: ["Pass", "Units was offered and Tab completed the column name in the draft."],
      growDown: ["Pass", "ROWS(FidelitySales[Month]) increased from 4 to 5 after entering Apr."],
      growHeader: ["Pass", "Amount gained a table filter and COLUMNS(FidelitySales[#All]) returned 3."],
      growFormula: ["Pass", "C1 became Column3. The table grew to three columns and C2:C5 showed 40, 60, 80 and 100."],
      currentRow: ["Pass", "=[@Units]*20"],
      fill: ["Pass", "C2:C5 showed 40, 60, 80 and 100. C3 contained =[@Units]*20."],
      clearRows: ["Pass", "The name box showed A2:T3. Delete cleared both selected rows. A4:B4 still contained Jan and 4."]
    }
  },
  FormulaStreak: {
    date: "2026-11-30",
    surface: "Your first formula · E2",
    engine: "The tested lesson has a fixed grid and provides no command to create Sales. A typed table reference could not be checked here.",
    unavailable: { "Excel tables": "The lesson grid has no Create Table command. Ctrl+T did not create a table." },
    results: {
      point: ["Pass", "=COUNTIF(A2"],
      drag: ["Pass", "=COUNTIF(A2:A5"],
      column: ["Fail", "The grid took focus at A1 and the formula editor closed."],
      row: ["Fail", "The grid took focus at A1 and the formula editor closed."],
      double: ["Fail", "Only the colon was selected."],
      inside: ["Pass", "=COUNTIF(A2:A5)"],
      replace: ["Pass", '=COUNTIF(B2:B5,"Jan")'],
      openReplace: ["Pass", "=COUNTIF(A4:B4"],
      middle: ["Pass", "=IF(1,B2,0)"],
      lookup: ["Fail", "Clicking column A exited E2 before the lookup array could be inserted."],
      close: ["Pass", '=COUNTIF(A:A,"Jan")']
    }
  },
  "Nail Excel": {
    date: "2026-12-03",
    surface: "SUMIF & SUMIFS practice · F2",
    engine: "We made A1:B5 into Table1. Typing =COUNTA(Table1[Order]) in F2 returned 4.",
    engineSource: nailExcelTableEvidence,
    results: {
      point: ["Pass", "=COUNTIF(A2"],
      drag: ["Pass", "=COUNTIF(A2:A5"],
      column: ["Fail", "The grid took focus and the draft stayed at =COUNTIF(. Row 1 stayed in view."],
      row: ["Fail", "The grid took focus and the draft stayed at =COUNTIF(."],
      double: ["Fail", "Only the colon was selected."],
      inside: ["Pass", "=COUNTIF(A2:A5)"],
      replace: ["Fail", "The editor committed the original formula and selected B2. The formula bar showed Spring Launch."],
      openReplace: ["Fail", "The editor tried to commit the original draft, showed a missing closing bracket error and selected A4."],
      middle: ["Pass", "=IF(1,B2,0)"],
      lookup: ["Fail", 'Clicking the column headers left the draft at =XLOOKUP("Jan", with no lookup arrays.'],
      close: ["Fail", "Enter produced a missing closing bracket error. The cell kept the incomplete text and the formula bar was blank after reselecting it."],
      edge: ["Fail", "Clicking the top edge of the Order header inserted A1.", ...nailExcelTableEvidence],
      structuredDrag: ["Fail", "Dragging the four Order values inserted A2:A5.", ...nailExcelTableEvidence],
      suggest: ["Fail", "Table1 had Order and Rep headers. Typing =COUNTA(Table1[R offered no Rep suggestion. Tab left the draft unchanged.", ...nailExcelTableEvidence],
      growDown: ["Pass", "Entering Apr below the Region column increased ROWS(Table2[Region]) from 10 to 11.", ...nailExcelTableEvidence],
      growHeader: ["Untested", "Entering Amount renamed a column added by a previous test. Automatic expansion from a header still needs a fresh table.", ...nailExcelTableEvidence],
      growFormula: ["Pass", "Entering a formula in blank F7, next to the table in C:E, created Column1 in F1. COLUMNS(Table2[#All]) returned 4.", ...nailExcelTableEvidence],
      currentRow: ["Fail", "In the Amount column, clicking E2 and typing *20 gave =E2*20.", ...nailExcelTableEvidence],
      fill: ["Fail", "The formula returned 25,000 in F2. F3:F12 stayed blank and F3 had no formula.", ...nailExcelTableEvidence]
    }
  }
};

// Follow-ups keep their own date and worksheet links.
const formulaEditingFollowUps = {
  unionDrag: {
    date: "2026-12-04",
    results: {
      "Cell by Cell": ["Fail", "The first drag inserted =A1:A3. Ctrl-drag replaced it with =A5:B5.", "Spreadsheet playground · E2", cellByCell + "/playground"],
      "The Work Gym": ["Fail", "The first drag inserted =A1:A3. Ctrl-drag replaced it with =A5:B5.", "Excel playground · E2", workGym + "/playground/excel/"],
      FormulaStreak: ["Fail", "The first drag inserted =A1:A3. Ctrl-drag left the formula editor and selected A5.", "Your first formula · E2", formulaStreak + "/learn/first-formula"],
      "Nail Excel": ["Fail", "The first drag inserted =A1:A3. Ctrl-drag replaced it with =A5:B5.", "SUMIF & SUMIFS practice · F2", nailExcelFormula],
      SheetTutor: ["Fail", "The first drag already left the formula bar and selected worksheet cells. Ctrl-drag produced no formula reference.", "SUMIFS worksheet practice · Your turn", sheetTutor + "/tasks/sumifs-multiple-criteria/practice"]
    }
  },
  intersection: {
    date: "2026-12-04",
    results: {
      "Cell by Cell": ["Fail", "The column letter inserted A:A. After Space, dragging A2:B2 left the formula editor and selected A2.", "Spreadsheet playground · E2", cellByCell + "/playground"],
      "The Work Gym": ["Fail", "The column letter inserted A1:A1000. With A:A typed directly, the drag after Space left the editor and selected A2.", "Excel playground · E2", workGym + "/playground/excel/"],
      FormulaStreak: ["Fail", "With A:A typed directly, Space and the drag produced =A:A A2:B2. Enter returned #ERROR! and the editor reported a missing operator or comma.", "Your first formula · E2", formulaStreak + "/learn/first-formula"],
      "Nail Excel": ["Fail", "With A:A typed directly, the drag after Space left the editor and selected A2.", "SUMIF & SUMIFS practice · F2", nailExcelFormula],
      SheetTutor: ["Fail", "With A:A typed directly, the drag after Space selected worksheet cells and the formula bar showed A2’s value.", "SUMIFS worksheet practice · Your turn", sheetTutor + "/tasks/sumifs-multiple-criteria/practice"]
    }
  },
  clearRows: {
    date: "2026-12-03",
    results: {
      "The Work Gym": ["Pass", "Delete cleared A1:B2 in the selected rows. The values in A3:B3 stayed in place.", "Excel playground", workGym + "/playground/excel/"],
      FormulaStreak: ["Pass", "Delete cleared A2:C3 in the selected rows. The values in A4:C4 stayed in place.", "Your first formula", formulaStreak + "/learn/first-formula"],
      "Nail Excel": ["Fail", "Rows 2–3 were selected across all six columns. Delete left the sales values and the active cell E2 unchanged.", "Coffee Cart project", nailExcel + "/projects/coffee-cart"],
      SheetTutor: ["Pass", "In Your turn, click row 2’s header and press Shift+Down. Delete cleared the order data and criteria in rows 2–3. The order data in row 4 stayed in place.", "SUMIFS worksheet practice", sheetTutor + "/tasks/sumifs-multiple-criteria/practice"]
    }
  }
};
