// A cell records the availability of this specific feature and the page supporting the note.
const sheetTutor = "https://sheettutor.top";
const cellByCell = "https://cellbycell.app";
const workGym = "https://theworkgym.com";
const formulaStreak = "https://formulastreak.com";
const makerNotes = "https://github.com/sancarn/awesome-excel/pull/57";

const sites = [
  { name: "SheetTutor", website: sheetTutor + "/" },
  { name: "Cell by Cell", website: cellByCell + "/" },
  { name: "The Work Gym", website: workGym + "/excel/" },
  { name: "FormulaStreak", website: formulaStreak + "/" }
];
const features = [
  {
    topic: "Access & cost", name: "Start without an account",
    cells: [
      ["Yes", "Free task library", "Open a task and work through the sheet without registering.", sheetTutor + "/about"],
      ["Yes", "Free lessons", "Lessons and the general skills test can be opened without registration.", cellByCell + "/test"],
      ["Yes", "First unit and test", "Start the first unit or the ten-task skills test without registering.", workGym + "/excel/"],
      ["Yes", "Nine introductory lessons", "The first two units are open without an account. They cover cell references, filling formulas down and basic functions.", formulaStreak + "/"]
    ]
  },
  {
    topic: "Access & cost", name: "Free access to the course",
    cells: [
      ["Yes", "Free courses and tasks", "The independent project offers free browser practice and ordered courses.", sheetTutor + "/courses"],
      ["Yes", "Full lesson sequence", "The free course spans beginner formulas, lookups, PivotTables and dynamic arrays.", cellByCell + "/learn"],
      ["Limited", "Introductory unit free", "Later units require paid access after any time-limited trial. The free skills test samples later topics.", workGym + "/excel/"],
      ["Limited", "First two units free", "The remaining course units require Pro. The standalone formula guides with editable examples are free.", formulaStreak + "/pricing"]
    ]
  },
  {
    topic: "Access & cost", name: "Sync progress across devices",
    cells: [
      ["No", "Saved on this device", "The course catalogue describes progress as local to the device.", sheetTutor + "/courses"],
      ["Yes", "Optional free account", "The maker describes local progress by default and cross-device sync when signed in.", makerNotes],
      ["Yes", "With an account", "Test results stay in the browser or can be saved to a signed-in account.", workGym + "/excel/test/"],
      ["Unverified", "Account saves progress", "The privacy policy documents stored exercises, streaks and test results for account holders. It does not specify cross-device behavior.", formulaStreak + "/privacy"]
    ]
  },
  {
    topic: "Learning workflow", name: "Guided worksheet practice",
    cells: [
      ["Yes", "Select, build, then vary", "In the conditional-sum task, identify the records that match before constructing the formula.", sheetTutor + "/tasks/sumifs-multiple-criteria/game"],
      ["Yes", "Checked lesson steps", "The SUM lesson progresses from a first range through AutoSum to a weekend subtotal.", cellByCell + "/lesson/sum"],
      ["Yes", "Worked example and drills", "The first lesson combines cell entry, typed values, text-number repair and date arithmetic.", workGym + "/excel/worksheet-basics/"],
      ["Yes", "Short daily formula drills", "Learners write formulas on a live sheet. The provider says it checks cell results and reruns answers on changed inputs.", formulaStreak + "/"]
    ]
  },
  {
    topic: "Learning workflow", name: "Gamified learning",
    cells: [
      ["Unverified", "Points-based rewards unconfirmed", "Course checkpoints record completed work and help used. We could not verify a system where practice earns points toward a rank, badge or unlock.", sheetTutor + "/courses"],
      ["Yes", "XP unlocks named ranks", "Solving daily formula puzzles earns XP. The progress page shows how much XP is needed for the next level and the ranks reached along the way, including Formula Apprentice at level 3.", cellByCell + "/progress"],
      ["Yes", "Course points determine rank", "Points earned across courses count toward a weekly leaderboard. The weekly standings start over each Monday.", workGym + "/leaderboard/"],
      ["Yes", "500 XP earns a badge", "Correct exercises award XP. Reaching 500 XP unlocks the “500 club” badge. A separate “Clean run” badge rewards getting every answer right on the first try in one lesson.", formulaStreak + "/learn/first-formula"]
    ]
  },
  {
    topic: "Learning workflow", name: "Formula troubleshooting",
    cells: [
      ["Yes", "Repair a workbook", "Workshops cover incomplete ranges, copied-formula exceptions and changed-input checks across a report.", sheetTutor + "/workshops"],
      ["Yes", "Diagnose by error code", "The lookup guide compares visually similar failures and offers small sheets where you can repair them.", cellByCell + "/errors/na"],
      ["Yes", "Formula auditing lesson", "The course includes tracing formula errors in a simulated workbook. Ongoing access to this unit is paid.", workGym + "/excel/trace-errors/"],
      ["Yes", "Error decoder and fixes", "The free decoder explains worksheet errors, common causes and ways to fix them. The course also demonstrates how a shifting reference creates an incorrect result farther down a column.", formulaStreak + "/tools/excel-error-decoder"]
    ]
  },
  {
    topic: "Learning workflow", name: "Download practice data as XLSX",
    cells: [
      ["Yes", "Task-matched workbooks", "The SUMIFS page pairs its examples with downloadable workbooks, including specific date and criteria variations.", sheetTutor + "/tasks/sumifs-multiple-criteria"],
      ["Unverified", "Lesson files unconfirmed", "The inspected lesson offers a browser worksheet. We did not confirm a corresponding practice-data download for the course.", cellByCell + "/lesson/sum"],
      ["Yes", "Separate dataset library", "The retail-sales dataset is available as a four-sheet Excel workbook with suggested projects. This is a dataset download, separate from lesson grading.", workGym + "/datasets/retail-sales/"],
      ["Unverified", "Lesson downloads unconfirmed", "The course describes browser worksheets. A downloadable practice workbook paired with a lesson was not established.", formulaStreak + "/learn"]
    ]
  },
  {
    topic: "Desktop Excel practice", name: "Full Windows Excel ribbon",
    cells: [
      ["No", "Task-specific worksheet", "The SUMIFS practice sheet has a formula bar and lesson controls. You can download the workbook and use the full ribbon in your own copy of Excel.", sheetTutor + "/tasks/sumifs-multiple-criteria/practice"],
      ["No", "Compact worksheet toolbar", "The playground groups actions such as Bold, Sort, Table and Chart in a toolbar. It does not reproduce the desktop ribbon tabs.", cellByCell + "/playground"],
      ["Limited", "Excel-style ribbon simulator", "The playground includes Home, Insert, Page Layout, Formulas, Data, Review, View, Automate and Developer tabs. It is the closest match here for learning where commands live. Complete desktop command coverage is unverified.", workGym + "/playground/excel/"],
      ["No", "Formula bar and grid", "The first lesson provides a formula bar and selectable cells. There are no desktop ribbon tabs in that practice sheet.", formulaStreak + "/learn/first-formula"]
    ]
  },
  {
    topic: "Desktop Excel practice", name: "Copy, paste, undo and redo (Ctrl+C/V/Z/Y)",
    cells: [
      ["Limited", "Copy and paste verified", "In the SUMIFS sheet we copied a cell and pasted a replacement in Edge. We could not confirm worksheet undo and redo with Ctrl+Z and Ctrl+Y.", sheetTutor + "/tasks/sumifs-multiple-criteria/practice"],
      ["Yes", "All four in the grid", "The playground handles clipboard copy and paste for selected cells. Its Undo and Redo buttons also identify Ctrl+Z and Ctrl+Y.", cellByCell + "/playground"],
      ["Yes", "All four in the simulator", "The playground labels worksheet Copy, Paste, Undo and Redo with their Windows shortcuts.", workGym + "/playground/excel/"],
      ["Yes", "All four in the lesson grid", "With the grid focused, the lesson handles copying a selection, pasting into editable cells, undoing an edit and redoing it. Some exercise cells are protected.", formulaStreak + "/learn/first-formula"]
    ]
  },
  {
    topic: "Desktop Excel practice", name: "Formatting and tables (Ctrl+B/U/I/T)",
    cells: [
      ["Unverified", "Shortcut recall available", "The shortcut trainer covers bold, underline, italic and table creation. Worksheet execution of those four key combinations remains unverified.", sheetTutor + "/shortcuts"],
      ["Limited", "Bold and italic", "The playground binds Ctrl+B and Ctrl+I. It offers a Table button. Worksheet bindings for Ctrl+U and Ctrl+T were not found in the reviewed grid.", cellByCell + "/playground"],
      ["Limited", "Bold, underline and italic", "The simulator offers all three formatting shortcuts. The provider flags Ctrl+T as reserved for a new browser tab in Chrome and Edge, which limits physical-key practice for creating a table.", workGym + "/excel-shortcuts/"],
      ["No", "No formatting or table bindings", "The reviewed lesson grid accepts formula and editing keys. Its worksheet key handler has no commands for Ctrl+B, Ctrl+U, Ctrl+I or Ctrl+T.", formulaStreak + "/learn/first-formula"]
    ]
  },
  {
    topic: "Desktop Excel practice", name: "Alt ribbon sequences (e.g. Alt, H, V)",
    cells: [
      ["Unverified", "Recall drills for ribbon keys", "SheetTutor teaches Windows ribbon sequences in its shortcut trainer. Executing Alt, H, V to reach Paste in a practice sheet is unconfirmed.", sheetTutor + "/shortcuts"],
      ["No", "No ribbon KeyTips in playground", "The toolbar supports Alt+= for AutoSum. That is a simultaneous shortcut. The playground has no Home ribbon with sequential KeyTips for Paste.", cellByCell + "/playground"],
      ["Limited", "Selected KeyTips exercises", "The ribbon lesson asks you to tap Alt, then H, then W for Wrap Text. It also covers borders and other commands. The specific Alt, H, V route to Paste is unverified.", workGym + "/excel/ribbon-key-tips/"],
      ["No", "No ribbon in the lesson", "The formula worksheet has no Home tab, KeyTips overlay or Paste submenu to navigate with Alt, H, V.", formulaStreak + "/learn/first-formula"]
    ]
  },
  {
    topic: "Topics & tools", name: "Dynamic-array formulas",
    cells: [
      ["Yes", "List and ranking projects", "The course catalogue includes spill formulas, ranked records and dynamic-array reports.", sheetTutor + "/courses"],
      ["Yes", "Editable spill exercises", "Use UNIQUE and SORT, refer to a spilled range, then change a source value to see the result change.", cellByCell + "/lesson/spill-unique-sort"],
      ["Yes", "Report-building tasks", "The advanced review asks for sorted, distinct spill results and handles empty result groups. The unit is paid.", workGym + "/excel/practice-assessment-review/"],
      ["Yes", "Dedicated Pro unit", "The paid dynamic-array unit covers FILTER, UNIQUE, SORT, SEQUENCE and spill references.", formulaStreak + "/learn"]
    ]
  },
  {
    topic: "Topics & tools", name: "PivotTable practice",
    cells: [
      ["Yes", "Reporting workshops", "A connected reporting course covers grouping, filtering and interpreting the result.", sheetTutor + "/courses"],
      ["Yes", "Short pivot lessons", "The PivotTable track covers fields, summaries, layout, filters and grouping by date.", cellByCell + "/practice#pivots"],
      ["Yes", "Grouping and filters", "The paid course teaches PivotTables. The free placement test samples grouping and filters.", workGym + "/excel/test/"],
      ["Unverified", "PivotTable practice unconfirmed", "The reporting unit teaches formula-based summaries. The course map does not document building or manipulating a PivotTable.", formulaStreak + "/learn"]
    ]
  },
  {
    topic: "Topics & tools", name: "Power Query practice",
    cells: [
      ["Unverified", "Coverage unconfirmed", "Data cleaning and reporting appear in the workshop catalogue. A hands-on Power Query unit was not verified.", sheetTutor + "/workshops"],
      ["No", "Outside simulator scope", "The maker explicitly identifies Power Query as outside the course simulator’s scope.", makerNotes],
      ["Yes", "Merge and append", "The course offers simulated query exercises. One query task is also sampled in the free placement test.", workGym + "/excel/power-query-merge/"],
      ["Unverified", "Coverage unconfirmed", "The published curriculum describes formula-based cleaning and reporting. A hands-on Power Query exercise was not verified.", formulaStreak + "/learn"]
    ]
  },
  {
    topic: "Topics & tools", name: "Office Scripts practice",
    cells: [
      ["Unverified", "Coverage unconfirmed", "The reviewed course catalogue documents worksheet and reporting topics. We could not confirm a scripting exercise.", sheetTutor + "/courses"],
      ["Unverified", "Coverage unconfirmed", "We could not confirm an Office Scripts lesson in the published course sequence.", cellByCell + "/learn"],
      ["Yes", "Script a workbook", "Published tasks include getting a sheet by name, handling a missing sheet and writing a header row. Ongoing unit access is paid.", workGym + "/excel/office-scripts-first/"],
      ["Unverified", "Coverage unconfirmed", "The course includes LAMBDA formulas. The syllabus does not establish an Office Scripts programming exercise.", formulaStreak + "/learn"]
    ]
  },
  {
    topic: "Assessment", name: "Independent skill checks",
    cells: [
      ["Yes", "Topic checkpoints", "A checkpoint starts with blank answers and records which help was opened during that attempt.", sheetTutor + "/courses"],
      ["Yes", "Formula skills test", "The general skills test asks learners to produce results across references, conditional sums, lookups and arrays.", cellByCell + "/test"],
      ["Yes", "Placement and next lesson", "Ten tasks sample four levels. Results point to a starting lesson using the published scoring rules.", workGym + "/excel/test/"],
      ["Yes", "Free placement test", "The no-account assessment progresses through worksheet tasks and recommends a starting lesson based on the result.", formulaStreak + "/excel-test"]
    ]
  },
  {
    topic: "Assessment", name: "Job or interview tests",
    cells: [
      ["Unverified", "Topic checks documented", "Course checkpoints are documented. A distinct role-specific or interview test was not confirmed.", sheetTutor + "/courses"],
      ["Yes", "Role-specific tests", "An accounting assessment uses worksheet tasks tailored to that role, alongside the general skills test.", cellByCell + "/test/accounting"],
      ["Yes", "Interview assessment", "The test page links to a longer timed interview-style assessment and describes its per-skill report.", workGym + "/excel/test/"],
      ["Yes", "Timed job-test pack", "Pro includes timed practice rounds and a case study modeled on spreadsheet hiring tests.", formulaStreak + "/pricing"]
    ]
  }
];
