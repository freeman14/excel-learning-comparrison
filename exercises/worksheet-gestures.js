// Each direction is a separate check in both worksheet selection and formula editing.
const headerDrags = [
  ["rowsUp", "Drag row headers up", "Drag from row 6 to row 3.", "3:6"],
  ["rowsDown", "Drag row headers down", "Drag from row 6 to row 10. On a six-row sheet, drag from 3 to 6.", "6:10 (3:6 on a six-row sheet)"],
  ["columnsLeft", "Drag column headers left", "Drag from column D to column B.", "B:D"],
  ["columnsRight", "Drag column headers right", "Drag from column B to column D.", "B:D"]
];

const worksheetChecks = [
  {
    id: "context-menu-fidelity", name: "Context menu fidelity", results: "menu",
    summary: "Insert, delete, hide and unhide from row and column headers.",
    method: "Right-click row 2 or column B in a populated worksheet. Check the effect on the neighboring data. For Unhide, select the headers on both sides of the hidden item and right-click.",
    cases: [
      ["insertRow", "Insert a row", "A blank row appears above row 2 and the original data moves down."],
      ["deleteRow", "Delete a row", "Delete the inserted row and check that the data moves back up. If Insert failed, delete row 2 in a fresh sheet and check that row 3 moves to row 2."],
      ["hideRow", "Hide a row", "The row numbers skip 2 and the surrounding rows keep their numbers."],
      ["unhideRow", "Unhide a row", "Row 2 reappears between 1 and 3 with its contents."],
      ["insertColumn", "Insert a column", "A blank column appears to the left of B and the original data moves right."],
      ["deleteColumn", "Delete a column", "Delete the inserted column and check that the data moves left. If Insert failed, delete B in a fresh sheet with data in C and check that C moves to B."],
      ["hideColumn", "Hide a column", "The column letters skip B and the surrounding columns keep their letters."],
      ["unhideColumn", "Unhide a column", "Column B reappears between A and C with its contents."]
    ]
  },
  {
    id: "ui-fidelity", name: "UI fidelity", results: "ui",
    summary: "Worksheet selection and visible feedback when copying a range.",
    method: "Start each selection check from one cell with the grid focused. Drag through the middle of the headers. For the copy checks, drag across four cells, press Ctrl+C and inspect the outline before moving the selection.",
    cases: [
      ["column", "Click a column header", "Click B. The selection spans the whole column."],
      ["row", "Click a row header", "Click 2. The selection spans the whole row."],
      ["cell", "Click a cell", "Click B2. Only B2 is selected."],
      ["range", "Drag across cells", "Drag diagonally across two rows and two columns. All four cells are selected."],
      ...headerDrags.map(([id, name, gesture, range]) => [id, name, gesture + " The full selection spans " + range + "."]),
      ["region", "Select the current region", "Click inside a data block separated from other data by a blank row or column. Press Ctrl+A once. Only the contiguous block is selected."],
      ["copy", "Show the copy border immediately", "While the copied range is still selected, its outline visibly changes to moving dashes."],
      ["keepCopy", "Keep the copied range outlined", "Without pasting, drag over a different range. The source keeps a dashed border while the destination shows its own selection."]
    ]
  }
];

const worksheetGestureRuns = {
  SheetTutor: {
    date: "2026-12-04", surface: "SUMIFS worksheet · Your turn", url: sheetTutor + "/tasks/sumifs-multiple-criteria/practice",
    menu: {
      insertRow: ["Pass", "Inserting above row 2 moved the first order to row 3."],
      deleteRow: ["Pass", "Delete Selected Row moved the first order back to row 2."],
      hideRow: ["Pass", "Row 3 appeared directly below row 1."],
      unhideRow: ["Pass", "Dragging across 1 and 3 exposed Show Hide Row. Row 2 and its order returned."],
      insertColumn: ["Pass", "Inserting to the left of B moved Region to C."],
      deleteColumn: ["Pass", "Delete Selected Column moved Region back to B."],
      hideColumn: ["Pass", "The headers skipped from A to C and Region disappeared."],
      unhideColumn: ["Pass", "Selecting A through C exposed Show Hide Column. Region and its values returned in B."]
    },
    ui: {
      column: ["Pass", "B1:B60, all 60 rows."], row: ["Pass", "A2:P2, all 16 columns."],
      cell: ["Pass", "The worksheet reported one selected cell, B2."], range: ["Pass", "B2:C3 contained four selected cells."],
      rowsUp: ["Pass", "A3:P6, 64 cells."], rowsDown: ["Pass", "A6:P10, 80 cells."],
      columnsLeft: ["Pass", "B1:D60, 180 cells."], columnsRight: ["Pass", "B1:D60, 180 cells."],
      region: ["Pass", "From B2, Ctrl+A selected A1:D9 and excluded the criteria beyond blank column E."],
      copy: ["Pass", "Moving red dashes appeared immediately around B2:C3."],
      keepCopy: ["Pass", "B2:C3 kept its dashed outline while A4:B5 had a solid selection border."]
    },
    references: {
      rowsUp: ["Fail", "The draft closed and the grid selected A3:P6."], rowsDown: ["Fail", "The draft closed and the grid selected A6:P10."],
      columnsLeft: ["Fail", "The draft closed and the grid selected B1:D60."], columnsRight: ["Fail", "The draft closed and the grid selected B1:D60."]
    }
  },
  "Cell by Cell": {
    date: "2026-12-04", surface: "Spreadsheet playground", url: cellByCell + "/playground",
    noHeaderMenu: "Right-clicking 2 selected row 2. Right-clicking B selected column B. Neither header opened a worksheet menu.",
    ui: {
      column: ["Pass", "B1:B40."], row: ["Pass", "A2:T2."], cell: ["Pass", "The name box showed B2."], range: ["Pass", "The name box showed B2:C3."],
      rowsUp: ["Fail", "Only A6:T6 was selected."], rowsDown: ["Fail", "Only A6:T6 was selected."],
      columnsLeft: ["Fail", "Only D1:D40 was selected."], columnsRight: ["Fail", "Only B1:B40 was selected."],
      region: ["Fail", "From B2 in the A1:B5 data block, Ctrl+A selected the whole A1:T40 grid."],
      copy: ["Fail", "B2:C3 still looked solid immediately after Ctrl+C."],
      keepCopy: ["Pass", "Selecting A4:B5 made the dashes around B2:C3 visible."]
    },
    references: {
      rowsUp: ["Fail", "=6:6"], rowsDown: ["Fail", "=6:6"], columnsLeft: ["Fail", "=D:D"], columnsRight: ["Fail", "=B:B"]
    }
  },
  "The Work Gym": {
    date: "2026-12-04", surface: "Excel playground", url: workGym + "/playground/excel/",
    menu: {
      insertRow: ["Pass", "Insert moved Jan and 2 from row 2 to row 3."], deleteRow: ["Pass", "Delete moved both values back to row 2."],
      hideRow: ["Fail", "Home > Format offered Hide Rows. The row header menu omitted it."], unhideRow: ["Fail", "The header menu had no Unhide command after hiding row 2."],
      insertColumn: ["Pass", "Insert moved Units from B1 to C1."], deleteColumn: ["Pass", "Delete restored Units to B1."],
      hideColumn: ["Fail", "Hide Columns was available under Home > Format and by shortcut, outside the header menu."],
      unhideColumn: ["Fail", "After hiding B with Ctrl+0, the column header menu still omitted Unhide."]
    },
    ui: {
      column: ["Pass", "Column B was selected across 1,000 rows."], row: ["Pass", "Row 2 was selected across A:Z."],
      cell: ["Pass", "Only B2 was outlined."], range: ["Pass", "The selection covered A2:B3."],
      rowsUp: ["Pass", "Rows 3 through 6 were selected across the sheet."], rowsDown: ["Pass", "Rows 6 through 10 were selected across the sheet."],
      columnsLeft: ["Pass", "B, C and D were selected as whole columns."], columnsRight: ["Pass", "B, C and D were selected as whole columns."],
      region: ["Pass", "From B2, Ctrl+A selected A1:B5. The value in D1 beyond blank column C stayed outside."],
      copy: ["Fail", "The status bar prompted for a destination, but the green border around A2:B3 still looked solid."],
      keepCopy: ["Pass", "A2:B3 showed dashes once A4:B5 was selected."]
    },
    references: {
      rowsUp: ["Fail", "=A6:Z6"], rowsDown: ["Fail", "=A6:Z6"], columnsLeft: ["Fail", "=D1:D1000"], columnsRight: ["Fail", "=B1:B1000"]
    }
  },
  FormulaStreak: {
    date: "2026-12-04", surface: "Your first formula · Try it", url: formulaStreak + "/learn/first-formula",
    noHeaderMenu: "Right-clicking the row number and column letter produced no worksheet commands in the lesson grid.",
    ui: {
      column: ["Pass", "B1:B6, the full lesson column."], row: ["Pass", "A2:E2, the full lesson row."],
      cell: ["Pass", "B2 became the active cell."], range: ["Pass", "B2:C3 was highlighted."],
      rowsUp: ["Fail", "Only A6:E6 was selected."], rowsDown: ["Fail", "Dragging from 3 to 6 selected only A3:E3."],
      columnsLeft: ["Fail", "Only D1:D6 was selected."], columnsRight: ["Fail", "Only B1:B6 was selected."],
      region: ["Fail", "After clearing D1 to leave column D blank, Ctrl+A from B2 still selected A1:E6, including the separate Basket column."],
      copy: ["Fail", "The selected B2:C3 outline stayed solid. The copy dashes visible after moving were stationary."],
      keepCopy: ["Pass", "B2:C3 had a dashed border while A4:B5 was selected."]
    },
    references: {
      rowsUp: ["Fail", "The editor closed and selected only row 6."], rowsDown: ["Fail", "The editor closed and selected only row 3."],
      columnsLeft: ["Fail", "The editor closed and selected only D."], columnsRight: ["Fail", "The editor closed and selected only B."]
    }
  },
  "Nail Excel": {
    date: "2026-12-04", surface: "Coffee Cart project · step 1", url: nailExcel + "/projects/coffee-cart",
    noHeaderMenu: "Right-clicking row 2 and column B in the Sales worksheet produced no worksheet commands.",
    ui: {
      column: ["Fail", "Clicking B left the one-cell selection in place."], row: ["Fail", "Clicking 2 left the one-cell selection in place."],
      cell: ["Pass", "B2 alone was outlined."], range: ["Pass", "The selection covered B2:C3."],
      rowsUp: ["Fail", "E2 stayed selected."], rowsDown: ["Fail", "E2 stayed selected."],
      columnsLeft: ["Fail", "E2 stayed selected."], columnsRight: ["Fail", "E2 stayed selected."],
      region: ["Pass", "On Summary, Ctrl+A from B7 selected A7:C12 between the blank rows 6 and 13."],
      copy: ["Pass", "Moving green dashes immediately outlined B2:C3 on Sales."],
      keepCopy: ["Pass", "B2:C3 kept its dashed border while A4:B5 was selected."]
    },
    references: {
      rowsUp: ["Fail", "The draft stayed at =."], rowsDown: ["Fail", "The draft stayed at =."],
      columnsLeft: ["Fail", "The draft stayed at =."], columnsRight: ["Fail", "The draft stayed at =."]
    }
  }
};
