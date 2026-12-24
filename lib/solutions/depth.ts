/**
 * Extra open content for the pages closest to page one in Google: a direct answer, a flow
 * drawing and the method in full. Same rules as the rest of the library: public standards and
 * common practice only, no prices, no durations, no invented clients or metrics.
 */

export type DepthSection = {
  kicker: string;
  title: string;
  lead: string;
  /** A left-to-right drawing of the process: heading and one short line per box, 4-6 boxes. */
  flow?: { caption: string; steps: [string, string][] };
  /** First cell of each row is the row heading. */
  table?: { head: string[]; rows: string[][] };
};

export type SolutionDepth = {
  /** The question the page answers, in the words people search with. */
  question: string;
  /** Two or three self-contained sentences. */
  answer: string;
  sections: DepthSection[];
};

export const PROJECT_CONTROLS_DEPTH: SolutionDepth = {
  question: "What is oil and gas project controls software?",
  answer:
    "Oil and gas project controls software keeps the scope, cost, schedule, progress, change and risk of a capital project in one structure, so a team can see where the project stands and what it will cost to finish. It sits between the planning tool that holds the schedule and the ledger that holds the actual cost. Offshore, onshore, refining and chemicals projects use the same core, with different work breakdowns and progress rules.",
  sections: [
    {
      kicker: "How it works",
      title: "One control cycle, from baseline to forecast.",
      lead: "Every reporting period follows the same loop. The software matters most at the joins, where figures are otherwise copied between spreadsheets.",
      flow: {
        caption: "The project controls cycle: approved changes move the baseline, and every period ends with a new forecast.",
        steps: [
          ["Baseline", "Scope, budget, schedule"],
          ["Capture", "Progress, cost, commitments"],
          ["Compare", "Earned value and variance"],
          ["Forecast", "Cost and date at completion"],
          ["Decide", "Change, contingency, action"],
        ],
      },
    },
    {
      kicker: "Offshore and onshore",
      title: "What changes between offshore, onshore and downstream projects.",
      lead: "The cost and schedule logic is shared. The work breakdown, the measure of progress and the main risks are not, so they should be settings rather than fixed screens.",
      table: {
        head: ["Project type", "Work breakdown", "How progress is measured", "What needs closest control"],
        rows: [
          [
            "Offshore",
            "Jacket or hull, topsides, subsea, pipelines, installation, hook-up and commissioning",
            "Fabrication weight and completion steps in the yard, then installation milestones offshore",
            "Vessel and weather windows, weight growth, and work carried over from the yard to offshore",
          ],
          [
            "Onshore",
            "Well pads, flowlines, gathering, processing facilities, roads and utilities",
            "Quantities installed by discipline: earthworks, pipe, steel, cable",
            "Many small sites at once, land access, and several contractors sharing one area",
          ],
          [
            "Refining and chemicals",
            "Process units, tie-ins, utilities, turnaround scope",
            "Engineering deliverables, equipment set, piping and tests by system",
            "Tie-in windows, shutdown scope growth and handover by system",
          ],
        ],
      },
    },
    {
      kicker: "The calculations",
      title: "The earned value measures the reports are built on.",
      lead: "These are the standard earned value formulas. The software calculates them at any level of the work breakdown and keeps the inputs behind each figure.",
      table: {
        head: ["Measure", "Formula", "What it tells you"],
        rows: [
          ["Cost variance (CV)", "Earned value − actual cost", "Below zero, the work done has cost more than planned"],
          ["Schedule variance (SV)", "Earned value − planned value", "Below zero, less work is done than planned"],
          ["Cost performance index (CPI)", "Earned value ÷ actual cost", "Below 1, each unit of spend is buying less work than planned"],
          ["Schedule performance index (SPI)", "Earned value ÷ planned value", "Below 1, work is being completed more slowly than planned"],
          ["Estimate at completion (EAC)", "Budget at completion ÷ CPI", "The final cost if performance to date continues; a bottom-up forecast should sit beside it"],
        ],
      },
    },
  ],
};

export const ALLOCATION_DEPTH: SolutionDepth = {
  question: "What does hydrocarbon allocation software do?",
  answer:
    "Hydrocarbon allocation software works out how much of a commingled, measured volume belongs to each well, field and partner. It compares the volume measured at the export or sales meter with what each well should have produced, then shares the difference by agreed rules. Hydrocarbon accounting uses the result for partner statements, royalties and production returns.",
  sections: [
    {
      kicker: "The method",
      title: "How production is allocated back to wells.",
      lead: "Test-based back-allocation is the common method when wells are not metered individually. It runs separately for oil, gas and water.",
      flow: {
        caption: "Back-allocation: the measured total is trusted, and each well receives its share in proportion to its theoretical production.",
        steps: [
          ["Well test", "Rate for each phase"],
          ["Theoretical volume", "Test rate × hours on ÷ 24"],
          ["Measured total", "Export meter plus deductions"],
          ["Allocation factor", "Measured ÷ sum of theoretical"],
          ["Allocated volume", "Theoretical × factor"],
          ["Partner shares", "Volume × interest"],
        ],
      },
    },
    {
      kicker: "Choosing a method",
      title: "Four allocation methods and when each fits.",
      lead: "Most assets use more than one. The software should store the method per node, with the dates it applied from and to.",
      table: {
        head: ["Method", "How the volume is shared", "Where it fits", "What to watch"],
        rows: [
          [
            "Direct measurement",
            "Each stream has its own meter, reconciled to the export meter",
            "High-value wells and third-party streams entering a shared facility",
            "Meter calibration and the uncertainty of each meter",
          ],
          [
            "Test-based back-allocation",
            "In proportion to theoretical production from the latest valid well test",
            "Wells sharing a separator or a pipeline",
            "Old tests, and wells whose rate has changed since the test",
          ],
          [
            "Uncertainty-based",
            "The imbalance is shared by how uncertain each measurement is",
            "Shared facilities where meters differ widely in quality",
            "All parties must agree the uncertainty figures",
          ],
          [
            "By composition",
            "By component, using laboratory analysis and process simulation",
            "Gas and condensate fields where streams differ in composition",
            "Sampling frequency and the version of the simulation used",
          ],
        ],
      },
    },
    {
      kicker: "Allocation and accounting",
      title: "Production allocation or hydrocarbon accounting?",
      lead: "The two terms are often used for the same thing. Separating them helps when you decide what to buy, extend or build.",
      table: {
        head: ["", "Production allocation", "Hydrocarbon accounting"],
        rows: [
          ["Question", "Which well or field produced this volume?", "Who owns it, where is it and what must be reported?"],
          ["Inputs", "Meters, well tests, downtime, laboratory data", "Allocated volumes, agreements, stock, liftings"],
          ["Outputs", "Daily and monthly volumes per well and stream", "Partner entitlements, stock balances, royalty and regulator returns"],
          ["Users", "Production and measurement engineers", "Commercial, finance and joint venture teams"],
        ],
      },
    },
  ],
};

export const DRILLING_DEPTH: SolutionDepth = {
  question: "What is drilling report software?",
  answer:
    "Drilling report software records what happened on a rig each day: depth, time by activity, mud, bit, casing, cost, safety and the plan for the next day. The same record can cover workover and completion jobs. Because entries are structured rather than typed into a spreadsheet, time, lost time and cost can be compared across wells and rigs.",
  sections: [
    {
      kicker: "How it works",
      title: "From the rig floor to one approved well record.",
      lead: "The report is entered once, on the rig. Everything after that reads from the approved version.",
      flow: {
        caption: "One daily report feeds the partners, the cost record and the well file without being typed again.",
        steps: [
          ["Rig entry", "Works without a connection"],
          ["Service data", "WITSML, mud, directional"],
          ["Checks", "24 hours, depth, codes"],
          ["Approval", "Signed and locked"],
          ["Distribution", "Partners, regulator, office"],
          ["Well file", "Time, cost, lessons"],
        ],
      },
    },
    {
      kicker: "Report types",
      title: "Daily drilling, completion and workover reports compared.",
      lead: "They share a header, a time log and a cost section. The technical sections differ, so one system can cover all three with a form for each.",
      table: {
        head: ["Report", "When it is used", "What it records", "What it is used for"],
        rows: [
          [
            "Daily drilling report",
            "While a new well or sidetrack is drilled",
            "Depth, time log, mud properties, bit and BHA, survey, casing and cement, safety",
            "Progress against the depth and time plan, lost time, cost against AFE",
          ],
          [
            "Completion report",
            "From total depth to handover for production",
            "Perforations, tubing and downhole equipment, stimulation, pressure tests",
            "The as-built record of the well",
          ],
          [
            "Workover report",
            "When an existing well is repaired or changed",
            "Reason for the job, equipment pulled and run, fluids, tests, production before and after",
            "Whether the job was worth doing, and the updated well schematic",
          ],
        ],
      },
    },
    {
      kicker: "Data quality",
      title: "The checks that make drilling reports comparable.",
      lead: "Analysis across wells fails when reports are filled in differently. These checks run while the report is being entered.",
      table: {
        head: ["Check", "What it catches"],
        rows: [
          ["The time log adds up to 24 hours", "Gaps and overlaps between activities"],
          ["Each entry carries an activity code", "Free text that cannot be totalled across rigs"],
          ["Depth agrees with the previous report", "Typing errors, and sidetracks not registered"],
          ["Lost time has a cause and a responsible party", "Lost time that cannot be discussed with a contractor"],
          ["Daily cost is set against an AFE line", "Overspend that appears only when invoices arrive"],
        ],
      },
    },
  ],
};

export const OFFLINE_DEPTH: SolutionDepth = {
  question: "What does offline mode mean in oilfield software?",
  answer:
    "Offline mode means field staff can open wells and equipment, enter readings, complete inspections and close work orders with no connection, because the data and the checks are stored on the device. When a link returns, the device sends its changes and receives everyone else's. A true offline mode covers the whole job, not only viewing pages that were opened earlier.",
  sections: [
    {
      kicker: "How it works",
      title: "What happens between a reading and head office.",
      lead: "Nothing waits for the network until the sending step, and nothing is removed from the device until the server confirms it.",
      flow: {
        caption: "Offline-first operation: the first three steps work with no signal, and the last two run when a link appears.",
        steps: [
          ["Prepare", "Route and assets downloaded"],
          ["Record", "Readings, photos, forms"],
          ["Check", "Limits checked on device"],
          ["Send", "Safety and alarms first"],
          ["Reconcile", "Conflicts go to a supervisor"],
        ],
      },
    },
    {
      kicker: "Levels of offline",
      title: "Three things vendors call offline mode.",
      lead: "Ask which one you are being shown. The difference appears on the first day without signal.",
      table: {
        head: ["Level", "What works with no signal", "What does not"],
        rows: [
          ["Cached pages", "Viewing records opened earlier", "New entries, search, and records not opened before"],
          ["Offline forms", "Filling in a form that is sent later", "Looking up history, checking against past readings, handling conflicts"],
          ["Offline-first", "The full job: search, history, entry, checks, photos and work orders", "Seeing other people's changes until the next sync"],
        ],
      },
    },
    {
      kicker: "Acceptance test",
      title: "Seven checks before you accept an offline app.",
      lead: "Run these on the actual device in flight mode, using a real route.",
      table: {
        head: ["Test", "Pass"],
        rows: [
          ["Restart the device with no signal and sign in", "The user can sign in and carry on working"],
          ["Search for a well that was not opened before", "It is found with its recent readings"],
          ["Enter a reading outside the normal range", "The warning appears at once, on the device"],
          ["Complete a full shift, with photos", "Nothing is lost and the device stays responsive"],
          ["Change one record on two devices", "Both versions are kept and a supervisor decides"],
          ["Cut the link halfway through a sync", "Sync resumes with no duplicates or missing records"],
          ["Lose the device", "Local data is encrypted and access can be withdrawn"],
        ],
      },
    },
  ],
};
