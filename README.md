# Excel Learning Comparison

A side-by-side comparison of SheetTutor, Cell by Cell, The Work Gym and FormulaStreak. It covers pricing, teaching style, gamification and how closely the practice sheets reproduce working in desktop Excel.

Open [index.html](index.html) for the homepage or [comparison.html](comparison.html) for the full matrix. Select a feature name to see the evidence for each site. Both pages run directly from disk without a build or dependencies.

The pricing, feature ratings and source links live in [comparison.js](comparison.js). The simulator and formula section uses [formula-data.js](formula-data.js) for function inventories and lesson links. Its lookup covers the 521 names in Microsoft's alphabetical index and six additional names, including Python in Excel (`PY`).

## Rerun the formula-editing exercise

Open **Formula editing fidelity** immediately below **Formula IntelliSense** in the [comparison](comparison.html). Expand **Worksheet references** or **Excel tables** to see each gesture, the expected Excel behavior, and each simulator’s result. The [case list and result records](exercises/formula-editing.js) supply both the checklist and the score.

1. Start a disposable workbook in the linked worksheet on a desktop browser. For an Excel control, use desktop Excel with A1 references, formula autocomplete, table-name references, automatic table expansion and calculated-column fill enabled. The desktop control on 30 November 2026 confirmed that double-clicking the colon selected all of `A:A`, then clicking B2 replaced the selection and preserved the criterion.
2. For worksheet-reference cases, start with plain cells. Use the formula bar in a cell outside the test ranges and row 1, such as E2. FormulaStreak’s **Your first formula** lesson allows editing E2 with its existing sample data. Run each gesture on a fresh draft. Inspect the literal formula, highlighted characters, active cell and viewport before pressing Escape. For text-selection cases, Home, Right and Shift+Right let you select the exact characters independently of double-click support.
3. For table cases, import [the practice CSV](exercises/formula-editing.csv) or enter its values in A1:B5. Create a table named `Sales` with headers. If the app assigns a different name, substitute its actual name. As a separate engine check, type `=SUM(Sales[Units])` outside the table and record whether it returns **14**. Record column-name suggestions and pointer-generated references independently.
4. Restore the original table before each growth check. For the current-row and fill checks, create the table over A1:C5 with `Amount` in C1 and C2:C5 blank. This lets you test calculated columns even when automatic column expansion fails. For a claimed fill, inspect the formula in C3 as well as the visible values.
5. Update the site's run in [formula-editing.js](exercises/formula-editing.js) with the date, workspace, and observed outcome for each case ID. Record the actual formula or selection for a failure. If editor surfaces or input sequences disagree, record both and score the gesture specified in the case. Preserve previous runs in version control. To add another simulator, use the same case IDs and supply its worksheet link in the site profile.

The score is the percentage of scored gestures that matched Excel, rounded to the nearest whole percent. Each pass earns one point. Failures and confirmed unavailable gestures earn zero. A missing observation is **Untested** and stays out of the denominator. The expanded row shows separate worksheet and table subtotals. The typed-reference engine check is reported separately. SheetTutor is outside the scope of this exercise.
