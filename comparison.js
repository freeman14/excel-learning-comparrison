// A cell records the availability of this specific feature and the page supporting the note.
const sheetTutor = "https://sheettutor.top";
const cellByCell = "https://cellbycell.app";
const workGym = "https://theworkgym.com";
const formulaStreak = "https://formulastreak.com";
const nailExcel = "https://nailexcel.com";
const nailExcelShortcut = nailExcel + "/learn/move-like-a-pro?ex=jump-to-edge";
const nailExcelFormula = nailExcel + "/sumif-practice";
const nailExcelTables = nailExcel + "/learn/excel-tables?ex=table-ctrl-t";
const makerNotes = "https://github.com/sancarn/awesome-excel/pull/57";

const sites = [
  {
    name: "SheetTutor", website: sheetTutor + "/",
    overall: {
      score: 1,
      review: "In the TEXTJOIN lesson I had to join text by hand in about six rows, then couldn’t work out how to get past the next step. I missed having an open Excel-style simulator and the keyboard shortcuts I use in Excel.",
      recommendation: "SheetTutor has a creative design, and I love the building-block feel. In my experience, it doesn’t quite measure up to the competition yet. I’d love to see it turn into Scratch for Excel."
    },
    worksheet: sheetTutor + "/workshops", curriculum: sheetTutor + "/courses",
    pricing: {
      free: "Full course and practice workbooks.",
      source: sheetTutor + "/about"
    }
  },
  {
    name: "Cell by Cell", website: cellByCell + "/",
    overall: {
      score: 7,
      review: "If I were learning Excel on my own, I’d start here. The whole course is free, and the simulator checks each step as I go. Its formula editor matched desktop Excel more often than The Work Gym’s in my tests, though I noticed a few visual bugs and missed some of Excel’s native features. I’d work through these lessons before paying for a course."
    },
    worksheet: cellByCell + "/playground", curriculum: cellByCell + "/learn",
    pricing: {
      free: "All lessons, puzzles and skills tests.",
      source: cellByCell + "/teachers"
    }
  },
  {
    name: "The Work Gym", website: workGym + "/excel/",
    overall: {
      score: 7,
      review: "The ribbon and workbook look familiar, and the course covers a wide range of Excel tools. Only the first unit of the Excel course is free. At about £18 a month for the rest, I’d expect editing formulas to feel much closer to desktop Excel. I’d still like Python in Excel and broader VBA support.",
      recommendation: "If you’re a business and you want to train your team, The Work Gym would be my pick."
    },
    worksheet: workGym + "/playground/excel/", curriculum: workGym + "/excel/",
    pricing: {
      free: "First unit of each course and the skills test.",
      plans: [
        ["One Course (Excel)", "US$17.99/month, US$54.99/year or US$149.99 for lifetime access when offered."],
        ["All Access", "US$29.99/month, US$139.99/year or US$349.99 for lifetime access when offered."]
      ],
      source: workGym + "/pricing/",
      extra: {
        label: "UK prices",
        notes: [
          "One Course costs £17.99/month or £54.99/year. Lifetime access is £149.99 when offered.",
          "All Access costs £29.99/month or £139.99/year. Lifetime access is £349.99 when offered."
        ],
        link: "Regional rates", url: workGym + "/api/billing/settings?country=GB"
      }
    }
  },
  {
    name: "FormulaStreak", website: formulaStreak + "/",
    overall: {
      score: 4,
      review: "From a brief try, the formula drills showed promise, though I ran into a few visual bugs. Too many formulas were unavailable, and the worksheet tools and course material felt limited.",
      recommendation: "This course has potential, but I wouldn’t recommend it yet."
    },
    worksheet: formulaStreak + "/learn/first-formula", curriculum: formulaStreak + "/learn",
    pricing: {
      free: "First nine lessons, formula guides and placement test.",
      plans: [["Pro (advertised)", "US$6/month, US$40/year or US$99 one-time."]],
      source: formulaStreak + "/pricing",
      extra: {
        label: "Pro sales unconfirmed",
        notes: ["The pricing page lists Pro, but the terms say sales have yet to open."],
        link: "Provider terms", url: formulaStreak + "/terms"
      }
    }
  },
  {
    name: "Nail Excel", website: nailExcel + "/",
    overall: {
      score: 3,
      review: "The formula drills showed promise, though I ran into a few visual bugs. Too many formulas were unavailable, and the worksheet tools and course material feel limited. The course definitely has potential but I wouldn't recommend it especially at this price tag.",
      attribution: "~Sancarn 03/12/2026"
    },
    worksheet: nailExcelFormula, curriculum: nailExcel + "/learn",
    pricing: {
      date: "9 Dec 2026",
      free: "Three exercises from any lesson without an account, or ten total with a free account. Coffee Cart, standalone drills and two timed tests are also free.",
      plans: [["Pro", "$19.99/month, $59.99/year or $199 for lifetime access."]],
      source: nailExcel + "/pricing"
    }
  }
];

// A checked exercise can document both what the learner does and what the lesson teaches.
function rating(status, evidence, url) {
  return [status, "", evidence, url];
}

function exercise(url, action, lesson) {
  return { simulator: rating("Yes", action, url), course: rating("Yes", lesson, url) };
}

function tool(name, coverage) {
  return {
    topic: "Topics & tools", name,
    cells: sites.map(site => {
      const entry = coverage[site.name] ?? {};
      return {
        simulator: entry.simulator ?? rating("Unverified", "We could not confirm this action in the site's worksheet.", site.worksheet),
        course: entry.course ?? rating("Unverified", "We could not identify a lesson on this topic in the published course list.", site.curriculum)
      };
    })
  };
}

const features = [
  {
    topic: "Access & cost", name: "Start without an account",
    cells: [
      ["Yes", "Free task library", "Open a task and work through the sheet without registering.", sheetTutor + "/about"],
      ["Yes", "Free lessons", "Lessons and the general skills test can be opened without registration.", cellByCell + "/test"],
      ["Yes", "First unit and test", "Start the first unit or the ten-task skills test without registering.", workGym + "/excel/"],
      ["Yes", "Nine introductory lessons", "The first two units are open without an account. They cover cell references, filling formulas down and basic functions.", formulaStreak + "/"],
      ["Yes", "Any three exercises", "Open an exercise in any lesson, including Pro lessons, without signing up. After three solved exercises, the site asks you to create a free account to continue.", nailExcel + "/learn/freeze-panes"]
    ]
  },
  {
    topic: "Access & cost", name: "Free access to the course",
    cells: [
      ["Yes", "Free courses and tasks", "The independent project offers free browser practice and ordered courses.", sheetTutor + "/courses"],
      ["Yes", "Full lesson sequence", "The free course spans beginner formulas, lookups, PivotTables and dynamic arrays.", cellByCell + "/learn"],
      ["Limited", "Introductory unit free", "Later units require paid access after any time-limited trial. The free skills test samples later topics.", workGym + "/excel/"],
      ["Limited", "First two units free", "The remaining course units require Pro. The standalone formula guides with editable examples are free.", formulaStreak + "/pricing"],
      ["Limited", "Ten exercises from any lesson", "Three exercises are free without an account. The sign-up step offers seven more with a free account. The Coffee Cart project is also free. Pro unlocks the rest of the course and the remaining projects.", nailExcel + "/pricing"]
    ]
  },
  {
    topic: "Access & cost", name: "Sync progress across devices",
    cells: [
      ["No", "Saved on this device", "The course catalogue describes progress as local to the device.", sheetTutor + "/courses"],
      ["Yes", "Optional free account", "The maker describes local progress by default and cross-device sync when signed in.", makerNotes],
      ["Yes", "With an account", "Test results stay in the browser or can be saved to a signed-in account.", workGym + "/excel/test/"],
      ["Unverified", "Account saves progress", "The privacy policy documents stored exercises, streaks and test results for account holders. It does not specify cross-device behavior.", formulaStreak + "/privacy"],
      ["Yes", "With an account", "The privacy policy describes cross-device sync for completed exercises, points, streaks and test scores. Guest progress is stored in the browser.", nailExcel + "/privacy"]
    ]
  },
  {
    topic: "Learning workflow", name: "Guided worksheet practice",
    cells: [
      ["Yes", "Choose the rows, then build the formula", "In the conditional-sum task, choose which paid orders count toward October sales. A refund and a date outside October test your choices before you write the formula.", sheetTutor + "/tasks/sumifs-multiple-criteria/game"],
      ["Yes", "Checked lesson steps", "The SUM lesson progresses from a first range through AutoSum to a weekend subtotal.", cellByCell + "/lesson/sum"],
      ["Yes", "Worked example and drills", "The first lesson combines cell entry, typed values, text-number repair and date arithmetic.", workGym + "/excel/worksheet-basics/"],
      ["Yes", "Short daily formula drills", "Learners write formulas on a live sheet. The provider says it checks cell results and reruns answers on changed inputs.", formulaStreak + "/"],
      ["Yes", "Guided shortcut and formula drills", "Jump to the last filled cell in row 2 with Ctrl+Right (Cmd+Right on Mac). In formula exercises, the grid checks the answer and gives hints for common mistakes.", nailExcelShortcut]
    ]
  },
  {
    topic: "Learning workflow", name: "Non-blocking lessons",
    note: "Can you reach later teaching material in the same lesson without getting the current practice question right? A quiz after the teaching material can still be required for XP or lesson completion.",
    cells: [
      ["No", "Blocked on the duplicate-email question", "In “Find and flag duplicate values”, a learner selected the later copies of repeated email addresses. The task expected the first copy of each address too. The learner could not skip ahead to build the formula.", sheetTutor + "/tasks/flag-duplicates/game"],
      ["Yes", "Skip a lesson step after revealing the answer", "In the SUM and AutoSum lesson, open the available hints and select Show answer. Then select Skip this step to continue without solving it.", cellByCell + "/lesson/sum"],
      ["Yes", "Jump to another exercise in the lesson", "In “Cells, data types and editing”, select a later exercise using the dots at the top. You can open it while the current exercise is still unsolved.", workGym + "/excel/worksheet-basics/"],
      ["Limited", "Practice can block the next worked example", "In “Your first formula”, four checked questions come before the multiplication example at step 6. Correct answers can earn XP. You can open the lesson guide to read about multiplication or reveal and submit a solution for no XP to move on in the guided lesson.", formulaStreak + "/learn/first-formula"],
      ["Yes", "Skip directly to the next worked example", "In the SUMIF lesson, Next was disabled on unsolved exercises. Selecting Skip on both the guided exercise and the first practice question opened the following worked example without entering or submitting an answer.", nailExcel + "/learn/sumif-add-what-matches?ex=sumif-south"]
    ]
  },
  {
    topic: "Learning workflow", name: "Gamified learning",
    cells: [
      ["Unverified", "Points-based rewards unconfirmed", "Course checkpoints record completed work and help used. We could not verify a system where practice earns points toward a rank, badge or unlock.", sheetTutor + "/courses"],
      ["Yes", "XP unlocks named ranks", "Solving daily formula puzzles earns XP. The progress page shows how much XP is needed for the next level and the ranks reached along the way, including Formula Apprentice at level 3.", cellByCell + "/progress"],
      ["Yes", "Course points determine rank", "Points earned across courses count toward a weekly leaderboard. The weekly standings start over each Monday.", workGym + "/leaderboard/"],
      ["Yes", "500 XP earns a badge", "Correct exercises award XP. Reaching 500 XP unlocks the “500 club” badge. A separate “Clean run” badge rewards getting every answer right on the first try in one lesson.", formulaStreak + "/learn/first-formula"],
      ["Yes", "Points, streaks and daily scores", "A solved exercise earns 10 points. Practice can award 5 extra points on the first try. The lesson shows a streak and a daily scoreboard.", nailExcelShortcut]
    ]
  },
  {
    topic: "Learning workflow", name: "Formula troubleshooting",
    cells: [
      ["Yes", "Repair a workbook", "Workshops cover incomplete ranges, copied-formula exceptions and changed-input checks across a report.", sheetTutor + "/workshops"],
      ["Yes", "Diagnose by error code", "A missing key, a trailing space and a number stored as text can all cause the same lookup error. Small repair exercises let you change the data or the formula.", cellByCell + "/errors/na"],
      ["Yes", "Formula auditing lesson", "The course includes tracing formula errors in a simulated workbook. Ongoing access to this unit is paid.", workGym + "/excel/trace-errors/"],
      ["Yes", "Error decoder and fixes", "The free decoder explains worksheet errors, common causes and ways to fix them. The course also demonstrates how a shifting reference creates an incorrect result farther down a column.", formulaStreak + "/tools/excel-error-decoder"],
      ["Yes", "Mistake-specific hints and a formula checker", "The free checker explains errors and highlights issues such as missing quotation marks, unclosed parentheses and incorrect regional separators.", nailExcel + "/tools/excel-formula-checker"]
    ]
  },
  {
    topic: "Learning workflow", name: "Download practice data as XLSX",
    cells: [
      ["Yes", "Task-matched workbooks", "The SUMIFS page pairs its examples with downloadable workbooks, including specific date and criteria variations.", sheetTutor + "/tasks/sumifs-multiple-criteria"],
      ["Unverified", "Lesson files unconfirmed", "The inspected lesson offers a browser worksheet. We did not confirm a corresponding practice-data download for the course.", cellByCell + "/lesson/sum"],
      ["Yes", "Separate dataset library", "The retail-sales dataset is available as a four-sheet Excel workbook with suggested projects. This is a dataset download, separate from lesson grading.", workGym + "/datasets/retail-sales/"],
      ["Unverified", "Lesson downloads unconfirmed", "The course describes browser worksheets. A downloadable practice workbook paired with a lesson was not established.", formulaStreak + "/learn"],
      ["Yes", "Coffee Cart workbook", "Download the two-sheet Coffee Cart project as an XLSX without signing up. The site also lists three Pro workbooks.", nailExcel + "/excel-practice-sheets"]
    ]
  },
  {
    topic: "Desktop Excel practice", name: "Full Windows Excel ribbon",
    cells: [
      ["No", "Task-specific worksheet", "The SUMIFS practice sheet has a formula bar and lesson controls. You can download the workbook and use the full ribbon in your own copy of Excel.", sheetTutor + "/tasks/sumifs-multiple-criteria/practice"],
      ["No", "Compact worksheet toolbar", "The playground groups actions such as Bold, Sort, Table and Chart in a toolbar. It does not reproduce the desktop ribbon tabs.", cellByCell + "/playground"],
      ["Limited", "Excel-style ribbon simulator", "The playground includes Home, Insert, Page Layout, Formulas, Data, Review, View, Automate and Developer tabs. It is the closest match here for learning where commands live. Complete desktop command coverage is unverified.", workGym + "/playground/excel/"],
      ["No", "Formula bar and grid", "The first lesson provides a formula bar and selectable cells. There are no desktop ribbon tabs in that practice sheet.", formulaStreak + "/learn/first-formula"],
      ["Limited", "Partial ribbon in worksheet-tools lessons", "The freeze panes lesson shows groups for Font, Alignment, Styles and View, with Windows KeyTips for several commands. The worksheet uses a single toolbar.", nailExcel + "/learn/freeze-panes"]
    ]
  },
  {
    topic: "Desktop Excel practice", name: "Copy, paste, undo and redo (Ctrl+C/V/Z/Y)",
    cells: [
      {
        simulator: rating("Limited", "In the SUMIFS sheet we copied and pasted a cell in Edge. Worksheet undo and redo with Ctrl+Z and Ctrl+Y remain unverified.", sheetTutor + "/tasks/sumifs-multiple-criteria/practice"),
        course: rating("Unverified", "The shortcut trainer quizzes all four key combinations. A lesson teaching the editing shortcuts remains unverified.", sheetTutor + "/shortcuts")
      },
      {
        simulator: rating("Yes", "The playground handles clipboard copy and paste for selected cells. Its Undo and Redo buttons identify Ctrl+Z and Ctrl+Y.", cellByCell + "/playground"),
        course: rating("Yes", "Editing without the mouse asks you to delete a range and restore it with Ctrl+Z. It also teaches Ctrl+Y for redo.", cellByCell + "/lesson/editing-shortcuts")
      },
      {
        simulator: rating("Yes", "In the playground we copied a cell with Ctrl+C, pasted it with Ctrl+V, undid the paste with Ctrl+Z and restored it with Ctrl+Y.", workGym + "/playground/excel/"),
        course: rating("Yes", "The copy-and-paste lesson has you copy a formula from D2 to D3 with Ctrl+C and Ctrl+V, then check how its references change.", workGym + "/excel/copy-paste/")
      },
      {
        simulator: rating("Yes", "With the grid focused, the lesson handles copying a selection, pasting into editable cells, undoing an edit and redoing it.", formulaStreak + "/learn/first-formula"),
        course: rating("Unverified", "The course includes copying a formula down a column. A lesson teaching clipboard or undo and redo shortcuts remains unverified.", formulaStreak + "/learn")
      },
      {
        simulator: rating("Yes", "In the Coffee Cart project, Ctrl+C copied D2, Ctrl+V pasted its value into E2, Ctrl+Z cleared the paste and Ctrl+Y restored it.", nailExcel + "/projects/coffee-cart"),
        course: rating("Yes", "The “Copy, cut, paste and undo” lesson asks you to copy B2:B6 into C2:C6 with Ctrl+C and Ctrl+V. Its note also lists Ctrl+X, Ctrl+Z and Ctrl+Y.", nailExcel + "/learn/clipboard-undo")
      }
    ]
  },
  {
    topic: "Desktop Excel practice", name: "Formatting and tables (Ctrl+B/U/I/T)",
    note: "Platform-specific yes means the simulator supports all the shortcut practice its host allows. In a regular Chrome or Edge tab, Ctrl+T opens a new tab before the worksheet can use it to create a table. A Simulator rating of Yes means you can practise all four shortcuts on the keyboard, including creating a table with Ctrl+T.",
    cells: [
      {
        simulator: rating("Unverified", "Using these four key combinations in the worksheet remains unverified.", sheetTutor + "/tasks/sumifs-multiple-criteria/practice"),
        course: rating("Unverified", "The recall trainer covers bold, underline, italic and table creation. A lesson teaching these shortcuts remains unverified.", sheetTutor + "/shortcuts")
      },
      {
        simulator: rating("Limited", "The playground binds Ctrl+B and Ctrl+I and has a Table button. We could only verify keyboard bindings for bold and italic.", cellByCell + "/playground"),
        course: rating("Yes", "The formatting lesson asks you to bold the coffee-cart report headers with Ctrl+B and italicise a note with Ctrl+I.", cellByCell + "/lesson/formatting-shortcuts")
      },
      {
        simulator: rating("Platform-specific yes", "In the playground, Ctrl+B, Ctrl+U and Ctrl+I each toggled the corresponding format on the selected cell.", workGym + "/playground/excel/"),
        course: rating("Yes", "The editing lesson teaches Ctrl+B, and the table lesson asks you to select A1:D7 and create a table with Ctrl+T. The shortcut guide links to both lessons.", workGym + "/excel-shortcuts/")
      },
      {
        simulator: rating("No", "The reviewed lesson grid handles formula and editing keys. Its keyboard commands omit all four formatting and table shortcuts.", formulaStreak + "/learn/first-formula"),
        course: rating("Unverified", "The course catalogue lists formula lessons. A lesson on these formatting or table shortcuts remains unverified.", formulaStreak + "/learn")
      },
      {
        simulator: rating("Platform-specific yes", "The formatting lesson provides drills for Ctrl+B, Ctrl+I and Ctrl+U. With B3 selected, an automated Ctrl+T keypress reached the grid in T3 Code’s Chromium preview on Windows and opened Create Table for A1:E11. In a regular Brave tab on Windows, Ctrl+T opened a browser tab. Format as Table opens the dialog from the toolbar.", nailExcelTables),
        course: rating("Yes", "The Excel tables lesson teaches Ctrl+T. The Bold, italic and underline lesson teaches the three text styles as keyboard toggles.", nailExcelTables)
      }
    ]
  },
  {
    topic: "Desktop Excel practice", name: "Alt ribbon sequences (e.g. Alt, H, V)",
    cells: [
      {
        simulator: rating("Unverified", "We could not confirm that Alt, H, V executes Paste in a practice worksheet.", sheetTutor + "/tasks/sumifs-multiple-criteria/practice"),
        course: rating("Unverified", "The shortcut trainer offers recall drills for Windows ribbon sequences. A KeyTips lesson remains unverified.", sheetTutor + "/shortcuts")
      },
      {
        simulator: rating("No", "The playground uses a compact toolbar. It has no Home ribbon with sequential KeyTips for Paste.", cellByCell + "/playground"),
        course: rating("Unverified", "The keyboard track covers navigation, editing and formatting. A lesson on sequential Alt ribbon commands remains unverified.", cellByCell + "/learn")
      },
      {
        simulator: rating("Yes", "In the playground, Alt displayed the tab letters and H displayed the Home commands. After copying a cell and selecting a destination, Alt, H, V pasted its value there.", workGym + "/playground/excel/"),
        course: rating("Yes", "The KeyTips lesson asks you to wrap the header in D1 with Alt, H, W. It also teaches Alt, H, B, A for All Borders.", workGym + "/excel/ribbon-key-tips/")
      },
      {
        simulator: rating("No", "The formula worksheet has no Home ribbon or KeyTips overlay to navigate with Alt, H, V.", formulaStreak + "/learn/first-formula"),
        course: rating("Unverified", "A lesson teaching Windows ribbon KeyTips remains unverified in the published formula course.", formulaStreak + "/learn")
      },
      {
        simulator: rating("Limited", "Worksheet-tools lessons show a Home ribbon with KeyTips on Windows. After copying A2 and moving to F2, Alt, H, V, P pasted the value. Alt, W, F, R also froze the top row. The lesson presents these as Windows shortcuts, and the standalone SUMIF grid has no ribbon.", nailExcel + "/learn/freeze-panes"),
        course: rating("Limited", "The worksheet-tools lesson teaches Alt, H, L, H, G for Greater Than alongside the invoice formatting exercise.", nailExcel + "/learn/cf-highlight-cells")
      }
    ]
  },
  tool("Conditional sums (SUMIFS)", {
    SheetTutor: exercise(sheetTutor + "/tasks/sumifs-multiple-criteria/game",
      "Choose qualifying orders and build the formula in the worksheet.", "The guided task uses October sales, including a refund, to teach multiple criteria."),
    "Cell by Cell": {
      simulator: rating("Yes", "Change a rep or region in the worked example and recalculate the total.", cellByCell + "/functions/SUMIFS"),
      course: rating("Yes", "The multiple-criteria lesson covers SUMIFS, COUNTIFS and MAXIFS.", cellByCell + "/lesson/multiple-criteria")
    },
    "The Work Gym": exercise(workGym + "/excel/sumifs-countifs/",
      "Build a total driven by the region and quarter in two input cells.", "The paid lesson teaches how to sum or count rows that meet several conditions."),
    FormulaStreak: {
      simulator: rating("Yes", "The free guide lets you total revenue from the date in K1 onward.", formulaStreak + "/guides/sumifs"),
      course: rating("Yes", "The Pro conditional-totals unit includes a SUMIFS lesson.", formulaStreak + "/learn/sumifs")
    },
    "Nail Excel": {
      simulator: rating("Yes", "The free grid accepts SUMIF or SUMIFS for the Search spend total.", nailExcelFormula),
      course: rating("Yes", "The Pro lesson teaches how to total rows that meet multiple criteria and put the sum range first.", nailExcel + "/learn/sumifs-many-rules")
    }
  }),
  tool("Dynamic-array formulas", {
    SheetTutor: exercise(sheetTutor + "/array-course",
      "Change the source data and inspect the resulting spill range.", "The array course builds reports with spill references and multiple criteria."),
    "Cell by Cell": exercise(cellByCell + "/lesson/spill-unique-sort",
      "Use UNIQUE and SORT, then change an input to update the spilled result.", "The lesson covers spill ranges and how to reference them."),
    "The Work Gym": exercise(workGym + "/excel/practice-assessment-review/",
      "Build sorted, distinct results from a changing range.", "The paid review covers empty groups, cutoff ties and overlapping groups."),
    FormulaStreak: {
      simulator: rating("Yes", "Edit a live example with UNIQUE and SORT in the free guide.", formulaStreak + "/guides/unique-sort"),
      course: rating("Yes", "The Pro unit covers FILTER, UNIQUE, SORT, SEQUENCE and spill references.", formulaStreak + "/learn")
    },
    "Nail Excel": exercise(nailExcel + "/learn/me-sort-unique",
      "Build spilled results with UNIQUE and SORT and nest SORT with FILTER.", "The Modern Excel unit covers filtering, sorting and removing duplicates from spilled arrays.")
  }),
  tool("PivotTable practice", {
    SheetTutor: exercise(sheetTutor + "/pivot-course",
      "Change report fields and filters against the original records.", "The reporting course covers grouping, filtering and interpreting the result."),
    "Cell by Cell": exercise(cellByCell + "/lesson/pivot-filter-sort",
      "Filter a PivotTable and change the order of its items.", "The PivotTable track covers fields, summaries, layout, filtering and grouping."),
    "The Work Gym": exercise(workGym + "/excel/pivot-group-filter/",
      "Group dates or numbers and apply a value filter to a report.", "The paid course teaches PivotTables. The free placement test also samples grouping and filtering."),
    "Nail Excel": {
      simulator: rating("Yes", "In the free exercise, tick or drag Region into Rows and Sales into Values to build a summary.", nailExcel + "/pivot-table-practice"),
      course: rating("Yes", "The Pro unit covers field layout, filters, date grouping and percentage summaries.", nailExcel + "/learn/pv-first-pivot")
    }
  }),
  tool("Power Query practice", {
    "Cell by Cell": { simulator: rating("No", "The maker explicitly excludes Power Query from the worksheet engine.", makerNotes) },
    "The Work Gym": exercise(workGym + "/excel/power-query-merge/",
      "Merge and append data in the simulated query editor.", "The course teaches query joins and appends. The free placement test samples a query task.")
  }),
  tool("Office Scripts practice", {
    "The Work Gym": exercise(workGym + "/excel/office-scripts-first/",
      "Open the code editor, run a script and check the cell it changed.", "The paid unit teaches how to find a sheet and write to a range.")
  }),
  tool("VBA macros", {
    SheetTutor: { course: rating("Unverified", "The shortcut reference covers opening the VBA editor. A course on writing or running VBA was not identified.", sheetTutor + "/shortcuts") },
    "Cell by Cell": { simulator: rating("No", "The maker explicitly excludes VBA from the worksheet engine.", makerNotes) },
    "The Work Gym": {
      simulator: rating("Limited", "Open Visual Basic and run a procedure that writes a total to B5. The training runtime supports the lesson's VBA commands.", workGym + "/excel/vba-read/"),
      course: rating("Yes", "Lessons cover recording macros, reading and fixing procedures, and writing worksheet functions.", workGym + "/excel/#u-vba")
    }
  }),
  tool("Charts", {
    SheetTutor: exercise(sheetTutor + "/workshops/charts",
      "Group the source data and change the chart type to compare the results.", "The workshop covers trends over time, part-to-whole comparisons and combination charts."),
    "Cell by Cell": exercise(cellByCell + "/lesson/column-chart",
      "Select a range, insert a column chart, edit its title and change its source values.", "The chart track starts with columns and goes on to bars, lines, pies and scatter plots."),
    "The Work Gym": exercise(workGym + "/excel/column-bar-charts/",
      "Create clustered and stacked charts from worksheet data.", "The lesson compares values across categories and shows how stacking represents their parts."),
    "Nail Excel": exercise(nailExcel + "/learn/ch-build-a-chart",
      "Build a chart from a worksheet range and widen the range to add another series.", "The charts unit covers chart types, data ranges, formatting and dashboards.")
  }),
  tool("Slicers", {
    SheetTutor: exercise(sheetTutor + "/workshops/linked-slicers",
      "Choose multiple items and connect the slicer to two reports.", "The workshop shows how report connections determine which PivotTables a slicer filters."),
    "The Work Gym": exercise(workGym + "/excel/pivot-group-filter/",
      "Insert a Channel slicer and select Web to filter the PivotTable.", "The PivotTable lesson includes an exercise on slicers and how filters combine.")
  }),
  tool("Conditional formatting", {
    SheetTutor: exercise(sheetTutor + "/workshops/conditional-formatting",
      "Edit invoice data, reorder rules and see which cells change appearance.", "The workshop covers data bars, colour scales, icon sets and rule priority."),
    "Cell by Cell": exercise(cellByCell + "/lesson/conditional-formatting-basics",
      "Apply a highlight rule to a range in the worksheet.", "The conditional formatting track covers thresholds, duplicates, colour scales and formula rules."),
    "The Work Gym": exercise(workGym + "/excel/cf-formulas/",
      "Apply a formula rule to highlight rows based on another column.", "The lesson teaches how references in a formatting rule change across a range."),
    "Nail Excel": {
      simulator: rating("Yes", "In the Pro lesson, with D2:D13 selected, Home › Conditional Formatting › Highlight Cells Rules › Greater Than with 1000 highlighted the five invoices above 1,000.", nailExcel + "/learn/cf-highlight-cells"),
      course: rating("Yes", "The syllabus lists two Pro lessons, “Highlight cells that matter” and “Top items, data bars and formula rules”. The first starts with Highlight Cells Rules.", nailExcel + "/learn/cf-top-bars-formulas")
    }
  }),
  tool("Review · Protect a worksheet", {
    "The Work Gym": exercise(workGym + "/excel/protect-sheets/",
      "Use Protect Sheet and leave selected input cells editable.", "The lesson covers locked cells and which actions users can take on a protected sheet.")
  }),
  tool("Review · Protect workbook structure", {
    "The Work Gym": exercise(workGym + "/excel/protect-sheets/",
      "Turn on Protect Workbook to restrict changes to the arrangement of sheets.", "A separate exercise covers structure protection after the sheet-protection tasks.")
  }),
  tool("View · Freeze panes", {
    "Cell by Cell": exercise(cellByCell + "/lesson/freeze-panes",
      "Freeze the top row or both rows and columns while scrolling the sheet.", "The lesson uses a long table to teach how to keep headings in view."),
    "The Work Gym": exercise(workGym + "/excel/worksheets/",
      "Choose Freeze Top Row to keep the header visible while scrolling.", "The worksheets lesson includes a task on freezing headers."),
    "Nail Excel": exercise(nailExcel + "/learn/freeze-panes",
      "In a 31-row staff list, Alt, W, F, R applied Freeze Top Row through the View commands.", "The Pro lesson’s note covers Freeze Top Row, Freeze First Column and freezing at the selected cell.")
  }),
  tool("View · Split the window", {
    "The Work Gym": { simulator: rating("No", "The View tab shows Split, but selecting it does not create independently scrollable panes.", workGym + "/playground/excel/") }
  }),
  tool("View · Save and restore custom views", {}),
  tool("Home · Fonts and text styles", {
    SheetTutor: exercise(sheetTutor + "/workshops/grid-basics",
      "Apply a font family to selected cells and format characters within a cell.", "The workshop covers font changes, underline, strikethrough, subscript and superscript."),
    "Cell by Cell": {
      simulator: rating("Limited", "Bold and italic work in the grid. Font family and size controls are unverified.", cellByCell + "/playground"),
      course: rating("Limited", "The shortcut lesson teaches bold and italic. Broader font management is unverified.", cellByCell + "/lesson/formatting-shortcuts")
    },
    "The Work Gym": exercise(workGym + "/excel/text-formatting/",
      "Select cells and change their emphasis or font colour using Home.", "The formatting lesson uses a report header to teach text and fill formatting."),
    "Nail Excel": {
      simulator: rating("Limited", "The worksheet supports bold, italic and underline shortcuts. Font family and size controls are unverified.", nailExcel + "/learn/bold-italic-underline"),
      course: rating("Limited", "The lesson teaches bold, italic and underline. Broader font management is unverified.", nailExcel + "/learn/bold-italic-underline")
    }
  }),
  tool("Home · Alignment and wrap text", {
    SheetTutor: exercise(sheetTutor + "/workshops/grid-basics",
      "Apply alignment, wrap and text rotation to selected cells.", "The workshop shows how wrapping affects row height."),
    "The Work Gym": exercise(workGym + "/excel/text-formatting/",
      "Set horizontal alignment and wrap text in selected cells.", "The lesson covers left, centre and right alignment and wrapping long entries."),
    "Nail Excel": {
      simulator: rating("Yes", "Worksheet-tools lessons show a Home ribbon with an Alignment group. In the freeze panes exercise, Alt, H, A, C centred A1 and Alt, H, W turned on Wrap Text.", nailExcel + "/learn/freeze-panes")
    }
  }),
  tool("Home · Number formatting", {
    SheetTutor: exercise(sheetTutor + "/workshops/grid-basics",
      "Apply currency and percentage formats to ranges and inspect their stored values.", "The workshop compares display precision with the values used in calculations."),
    "Cell by Cell": exercise(cellByCell + "/lesson/formatting-shortcuts",
      "Apply currency and percentage formats with toolbar buttons or shortcuts.", "The exercise formats sales amounts and margins in a report."),
    "The Work Gym": exercise(workGym + "/excel/format-cells-dialog/",
      "Use Format Cells to apply a custom display format.", "The lesson covers leading zeros, dates, multiples and negative numbers."),
    FormulaStreak: {
      simulator: rating("Unverified", "The sheet displays preset currency and percentage formats. A control for changing the selected cells' format is unconfirmed.", formulaStreak + "/learn/shares-percent-change"),
      course: rating("Limited", "The percentage lesson explains why 1.04 displays as 104%. It supplies the cell format for the exercise.", formulaStreak + "/learn/shares-percent-change")
    },
    "Nail Excel": exercise(nailExcel + "/learn/number-formats",
      "Apply number, currency, percent, date and General formats with keyboard shortcuts.", "The lesson explains how formatting changes the display while preserving the underlying value.")
  }),
  tool("Home · Merge and unmerge cells", {
    SheetTutor: exercise(sheetTutor + "/workshops/grid-basics",
      "Merge the heading range, then unmerge it in the worksheet.", "The workshop covers how a merged heading changes the grid."),
    "The Work Gym": {
      simulator: rating("Yes", "The Home tab provides Merge & Center, Merge Cells and Unmerge Cells for a selection.", workGym + "/playground/excel/"),
      course: rating("Yes", "The formatting lesson explains Merge & Center and which cell's value survives.", workGym + "/excel/text-formatting/")
    },
    "Nail Excel": exercise(nailExcel + "/learn/merge-cells",
      "Merge & Center A1:E1, or merge two filled cells and accept the warning. Unmerge Cells restores separate cells.", "The Pro lesson starts with Merge & Center and notes that only the upper-left value survives a merge.")
  }),
  {
    topic: "Assessment", name: "Independent skill checks",
    cells: [
      ["Yes", "Topic checkpoints", "A checkpoint starts with blank answers and records which help was opened during that attempt.", sheetTutor + "/courses"],
      ["Yes", "Formula skills test", "Some guided lessons show the full formula, including the LAMBDA lesson. The general skills test asks you to choose your own formulas for references, conditional sums, lookups and arrays.", cellByCell + "/test"],
      ["Yes", "Placement and next lesson", "Ten tasks sample worksheet actions and formulas across four levels. The first missed level sets the ceiling for your placement and determines your starting lesson.", workGym + "/excel/test/"],
      ["Yes", "Free placement test", "The no-account assessment progresses through worksheet tasks and recommends a starting lesson based on the result.", formulaStreak + "/excel-test"],
      ["Yes", "Course skill checks", "The course lists topic checks that ask learners to pick formulas or worksheet actions on fresh data, plus a ten-question final check.", nailExcel + "/learn/check-sums"]
    ]
  },
  {
    topic: "Assessment", name: "Job or interview tests",
    cells: [
      ["Unverified", "Topic checks documented", "Course checkpoints are documented. A distinct role-specific or interview test was not confirmed.", sheetTutor + "/courses"],
      ["Yes", "Role-specific tests", "An accounting assessment uses worksheet tasks tailored to that role, alongside the general skills test.", cellByCell + "/test/accounting"],
      ["Yes", "Interview assessment", "The test page links to a longer timed interview-style assessment and describes its per-skill report.", workGym + "/excel/test/"],
      ["Yes", "Timed job-test pack", "Pro includes timed practice rounds and a case study modeled on spreadsheet hiring tests.", formulaStreak + "/pricing"],
      ["Yes", "Timed mini-test and role assessments", "The free interview mini-test covers SUMIF, VLOOKUP and IF. The Sales Analyst test is also free. Pro adds Operations and Office Admin tests.", nailExcel + "/excel-interview-test"]
    ]
  }
];
