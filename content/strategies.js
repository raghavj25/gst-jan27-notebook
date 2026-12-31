// One entry per strategy. subject: accounts | law | it | gst
// {id, subject, chapter?, label?, tone?, title, subtitle?, plan?, resources?, examDay?, roadmap?, resourceOverview?, principle?, cheatSheet?, footnote?}
window.STRATEGIES = [
  {
    "id": "it-dt-revision-roadmap-jan27",
    "subject": "it",
    "title": "Direct Tax – Revision Roadmap",
    "subtitle": "CA Intermediate · January 2027 · Chapter-wise revision sequence and resource allocation",
    "roadmap": [
      {
        "chapter": "1. Basics of Income Tax",
        "steps": [
          "Audio notes",
          "Main notebook",
          "Examples and solved question answers",
          "Sir's concise textbook",
          "Solve a few important questions"
        ]
      },
      {
        "chapter": "2. Residential Status",
        "steps": [
          "Audio notes",
          "Concise"
        ]
      },
      {
        "chapter": "3. Agricultural Income",
        "steps": [
          "Audio notes",
          "Concise, particularly computation"
        ]
      },
      {
        "chapter": "4. Income from House Property",
        "steps": [
          "Audio notes alongside concise",
          "Previously solved questions",
          "Solve a few important questions"
        ]
      },
      {
        "chapter": "5. Income from Salary",
        "steps": [
          "Concise – allowances and retirement compensation",
          "Chart book and handwritten chart – perquisites",
          "Basic MRP questions related to perquisites"
        ]
      },
      {
        "chapter": "6. Income from Other Sources",
        "steps": [
          "Audio notes – available portion, including gifts",
          "Quick chart revision lecture – remaining portion",
          "Concise wherever required"
        ]
      },
      {
        "chapter": "7. Capital Gains",
        "steps": [
          "Audio notes – available portion",
          "Concise – remaining portion",
          "Previously marked important solved questions",
          "Solve selected questions if necessary"
        ]
      },
      {
        "chapter": "8. PGBP",
        "steps": [
          "Audio notes – available portions, including depreciation",
          "Concise – remaining portions",
          "Concise – presumptive income, tax audit and 40-series provisions",
          "Gemini-generated quizzes – 40-series and related provisions"
        ]
      },
      {
        "chapter": "9. Clubbing of Income",
        "steps": [
          "Concise",
          "Gemini-generated quiz"
        ]
      },
      {
        "chapter": "10. Set-off and Carry Forward of Losses",
        "steps": [
          "Main notebook – self-developed explanation of rules",
          "Previously solved questions and mistakes",
          "Additional selected MRP questions"
        ]
      },
      {
        "chapter": "11. Deductions",
        "steps": [
          "Gemini-generated 20-minute lecture",
          "Concise alongside the lecture",
          "Selected important questions from concise"
        ]
      },
      {
        "chapter": "12. Exemptions",
        "steps": [
          "Chart book",
          "Chart revision lecture"
        ]
      },
      {
        "chapter": "13. TDS / TCS",
        "steps": [
          "Claude-generated HTML artifacts",
          "Concise alongside the artifacts",
          "Selected MRP questions"
        ]
      },
      {
        "chapter": "14. Alternate Minimum Tax (AMT)",
        "steps": [
          "Quick revision from chart"
        ]
      },
      {
        "chapter": "15. Advance Tax",
        "steps": [
          "Chart book",
          "Chart revision lecture",
          "Selected MRP questions"
        ]
      },
      {
        "chapter": "16. Return of Income",
        "steps": [
          "Concise",
          "Main notebook",
          "Special revision page near the end of notebook"
        ],
        "note": "No lecture required."
      },
      {
        "chapter": "17. Computation of Total Income",
        "steps": [
          "Solve selected comprehensive questions"
        ]
      }
    ],
    "resourceOverview": [
      {
        "name": "Audio Notes",
        "detail": "Basics, Residential Status, Agricultural Income, House Property, Other Sources, Capital Gains and PGBP."
      },
      {
        "name": "Main Notebook",
        "detail": "Basics, Set-off and Carry Forward, Return of Income."
      },
      {
        "name": "Sir's Concise",
        "detail": "Primary reference material across most chapters."
      },
      {
        "name": "Chart Book / Handwritten Charts",
        "detail": "Salary, Exemptions, AMT and Advance Tax."
      },
      {
        "name": "Gemini Lectures",
        "detail": "Deductions, Other Sources, Advance Tax and Exemptions."
      },
      {
        "name": "Gemini Quizzes",
        "detail": "PGBP and Clubbing of Income."
      },
      {
        "name": "Claude HTML Artifacts",
        "detail": "TDS / TCS."
      },
      {
        "name": "MRP Questions",
        "detail": "Basics, House Property, Salary, Set-off, Deductions, TDS/TCS and Advance Tax."
      },
      {
        "name": "Previously Solved Questions",
        "detail": "House Property, Capital Gains and Set-off."
      },
      {
        "name": "Comprehensive Questions",
        "detail": "Computation of Total Income."
      }
    ],
    "principle": "Follow the predefined resource sequence for each chapter. Avoid unnecessary resource switching or repeatedly revising already-covered material. The objective is execution, retention and question-solving."
  },
  {
    "id": "gst-revision-roadmap-jan27",
    "subject": "gst",
    "title": "GST – Revision Roadmap",
    "subtitle": "CA Intermediate · January 2027 · Chapter-wise revision sequence and resource allocation",
    "roadmap": [
      {
        "chapter": "1. GST in India / Introduction",
        "steps": [
          "Gemini-generated 12-minute revision lecture"
        ],
        "note": "Replacing the previously considered 45-minute revision lecture of Yashwant Sir."
      },
      {
        "chapter": "2. Revision of GST",
        "steps": [
          "Personal voice recording",
          "Chart book alongside the recording"
        ]
      },
      {
        "chapter": "3. Time of Supply",
        "steps": [
          "Concept book"
        ],
        "note": "No voice lecture available."
      },
      {
        "chapter": "4. Value of Supply",
        "steps": [
          "Concept book"
        ],
        "note": "No voice lecture available."
      },
      {
        "chapter": "5. Input Tax Credit (ITC)",
        "steps": [
          "Personal voice recording – Section 16",
          "Chart book – remaining portions",
          "Concept book alongside chart book for selected concepts"
        ]
      },
      {
        "chapter": "6. Composition Scheme, RCM & E-commerce Operator (ECO)",
        "steps": [
          "Gemini-generated short revision lecture",
          "Chart book – primary revision"
        ]
      },
      {
        "chapter": "7. Place of Supply",
        "steps": [
          "Chart book"
        ],
        "note": "Chart book considered sufficient."
      },
      {
        "chapter": "8. Exemptions",
        "steps": [
          "Vishal Sir's 2-hour chart revision lecture",
          "Detailed revision and consolidation"
        ],
        "note": "Major focus area – requires particularly thorough preparation."
      },
      {
        "chapter": "9. Registration",
        "steps": [
          "Personal voice recording – entire chapter",
          "Concept book alongside recording"
        ]
      },
      {
        "chapter": "10. TDS / TCS",
        "steps": [
          "Gemini-generated short revision lecture",
          "Chart book – primary revision",
          "Concept book wherever important"
        ]
      },
      {
        "chapter": "11. Payment of Tax and Interest",
        "steps": [
          "Gemini-generated short revision lecture",
          "Chart book"
        ]
      },
      {
        "chapter": "12. Tax Invoice",
        "steps": [
          "Gemini-generated short revision lecture",
          "Concept book – primary revision"
        ]
      },
      {
        "chapter": "13. Accounts and Records",
        "steps": [
          "Gemini-generated short revision lecture",
          "Chart book alongside revision"
        ]
      },
      {
        "chapter": "14. Returns",
        "steps": [
          "Gemini-generated short revision lecture",
          "Chart book alongside concept book"
        ]
      },
      {
        "chapter": "15. E-way Bill",
        "steps": [
          "Gemini-generated short revision lecture",
          "Concept book"
        ]
      },
      {
        "chapter": "16. Computation of GST",
        "steps": [
          "Solve a maximum of 2 selected questions"
        ],
        "note": "Objective: regain the trigger-recognition and question-solving flow."
      }
    ],
    "resourceOverview": [
      {
        "name": "Personal Voice Recordings",
        "detail": "GST revision, ITC Section 16 and complete Registration chapter."
      },
      {
        "name": "Concept Book",
        "detail": "Time of Supply, Value of Supply, ITC, Registration, Tax Invoice and E-way Bill. Also used alongside other relevant revisions."
      },
      {
        "name": "Chart Book",
        "detail": "GST revision, ITC, Composition Scheme, RCM, ECO, Place of Supply, TDS/TCS, Payment of Tax, Returns and Accounts & Records."
      },
      {
        "name": "Gemini Revision Lectures",
        "detail": "Introduction, Composition Scheme, RCM, ECO, TDS/TCS, Payment of Tax and Interest, Tax Invoice, Returns, E-way Bill and Accounts & Records."
      },
      {
        "name": "Vishal Sir's Lecture",
        "detail": "Two-hour chart revision lecture for Exemptions."
      },
      {
        "name": "Question Practice",
        "detail": "Relevant chapter-wise questions and maximum two GST computation questions."
      }
    ],
    "principleTitle": "Primary focus: Exemptions",
    "principle": "Exemptions require particularly thorough revision. Give this chapter the attention needed to consolidate the provisions properly."
  },
  {
    "id": "it-total-income-traps-layout",
    "subject": "it",
    "chapter": "Total Income",
    "title": "Conceptual Traps & Exam-Hall Layout",
    "subtitle": "CA Intermediate · AY 2026-27 · Computation of Total Income & Tax Liability",
    "sections": [
      {
        "heading": "Conceptual & Adjustment Traps",
        "tone": "indigo",
        "items": [
          {
            "title": "Scan the P&L debit side for double effects first",
            "body": "Add back every capital expenditure (e.g., purchase of car u/s 37(1)) and non-business expense (e.g., House Property municipal tax) to PGBP before claiming depreciation u/s 32 or House Property deductions."
          },
          {
            "title": "Run a Section 10 filter before moving credits to IFOS",
            "body": "Do not mechanically shift removed P&L credits into IFOS—check exemptions first (e.g., interest on Gold Monetisation Scheme, 2015 deposit certificates is exempt u/s 10(15))."
          },
          {
            "title": "Honorarium is always IFOS",
            "body": "Deduct honorarium for valuation of answer papers or lectures from PGBP Net Profit and tax it under Income from Other Sources."
          },
          {
            "title": "Don't over-disallow business expenses",
            "body": "Allow travelling and foreign professional tour expenses u/s 37(1) unless personal use or an RBI breach is explicitly stated."
          },
          {
            "title": "Watch adjacent disallowance sections",
            "body": "Cash payment exceeding ₹10,000 in a day is disallowed u/s 40A(3) (not 40A(2), which covers excessive payments to relatives)."
          },
          {
            "title": "Sec. 80D preventive health check-up cap",
            "body": "Strictly restricted to ₹5,000 in aggregate (even if paid in cash) across self/family and parents, within the overall 80D limits."
          },
          {
            "title": "Lock the two slab anchors (AY 2026-27, non-senior)",
            "body": "Avoid inventing mid-way shortcuts (like ₹15L or ₹20L) under time pressure.",
            "subItems": [
              "Default Regime (115BAC): 0–4L Nil | 4–8L 5% | 8–12L 10% | 12–16L 15% | 16–20L 20% | 20–24L 25% → Up to ₹24,00,000 = ₹3,00,000, balance @ 30%.",
              "Old Regime (Regular): 0–2.5L Nil | 2.5–5L 5% | 5–10L 20% → Up to ₹10,00,000 = ₹1,12,500, balance @ 30%."
            ]
          },
          {
            "title": "Validated tax & rounding sequence",
            "body": "Round off Total Income u/s 288A first → compute Tax on Total Income → Add: 4% HEC → Total Tax Liability → Less: Advance Tax & TDS → Net Tax Payable → round off u/s 288B at the very last line."
          }
        ]
      },
      {
        "heading": "Presentation & Exam-Hall Layout",
        "tone": "teal",
        "items": [
          {
            "title": "Keep both regimes upfront, all Working Notes together at the end",
            "body": "Never split Working Notes between the two regimes.",
            "subItems": [
              "Page 1: Default Regime (115BAC) Total Income + Tax Liability.",
              "Page 2: Old Regime Total Income + Tax Liability + 1-Line Recommendation.",
              "Pages 3–4: All Working Notes (WN 1 to WN 4) together."
            ]
          },
          {
            "title": "Use the GTI Reconciliation Bridge for the Old Regime",
            "body": "Never recompute all heads from scratch; start from GTI as per Default Regime, adjust only regime-specific differences (if any), and deduct Chapter VI-A."
          },
          {
            "title": "Keep PGBP vertical (Add / Less)",
            "body": "Avoid the two-column side-by-side layout; use a clean vertical Add / Less working note with a short section/reason next to each line."
          },
          {
            "title": "Create a clear visual break between Income and Tax",
            "body": "Double-underline rounded Total Income, leave two blank lines, write a centered Computation of Tax Liability heading, and put Tax on Total Income of ₹XX,XX,XXX: inside the Particulars column—never place Total Income inside the ₹ tax column."
          }
        ]
      }
    ]
  },
  {
    "id": "ac-amalgamation-cheatsheet",
    "subject": "accounts",
    "chapter": "Amalgamation",
    "label": "Amalgamation",
    "tone": "pink",
    "title": "AS 14 Amalgamation — 1-Page Exam Cheat Sheet",
    "subtitle": "All 18 CA Aakash Kandoi (Ed. 4) LDR traps distilled into one matrix",
    "cheatSheet": [
      {
        "group": "1. Purchase Consideration (PC) Mechanics",
        "rows": [
          {
            "adj": "Net Assets PC + Balance Cash",
            "q": "Q. 2 (30.2) · Q. 14 (30.24) · Q. 32 (30.82)",
            "pg": "",
            "noteHtml": "Use <strong>Net Assets Method</strong> when share count isn't given or \"balance in cash\" is stated. Deduct liabilities at <strong>agreed/discharge value</strong> (Q. 2: Deb ₹770k incl. 10% prem; Cash = NA − Pref − Eq)."
          },
          {
            "adj": "Intrinsic Value Ratio @ Par Entry",
            "q": "Q. 3",
            "pg": "pg 30.4",
            "noteHtml": "Ratio uses intrinsic values (<code class=\"cs-mono\">20/30 × 7.5L = 5L sh</code>), <strong>but</strong> if question says \"entry at par only\", value PC at <strong>FV ₹10</strong> (₹50L, not ₹150L)."
          },
          {
            "adj": "Equivalent-Income Pref / Deb",
            "q": "Q. 6 (30.6) · Q. 13 (30.22)",
            "pg": "",
            "noteHtml": "Target return % on revalued Net Assets ÷ new security rate (<code class=\"cs-mono\">8% NA × 100/12</code> or <code class=\"cs-mono\">100/15</code>). <strong>Q. 13 Trap:</strong> Debentures issued to <em>owners/SH</em> (no prior deb) ARE part of PC!"
          },
          {
            "adj": "Profitability Ratio (Loss / 2-Yr Co.)",
            "q": "Q. 13 (30.22) · Q. 15 (30.27)",
            "pg": "",
            "noteHtml": "Subtract loss years in average profit (Q. 13: <code class=\"cs-mono\">−2,500</code>). For 2-year-old cos (Q. 15), treat <strong>Opening P&amp;L</strong> as Yr 1 profit &amp; <strong>Current Profit</strong> as Yr 2."
          },
          {
            "adj": "Derived Securities Premium",
            "q": "Q. 22",
            "pg": "pg 30.47",
            "noteHtml": "New Co's Share Capital fixed = combined capital (₹14.4L), split in NA ratio (3:2); excess NA over FV becomes <strong>SP ₹15/sh</strong>. Apply same ₹15 SP to fresh public issue."
          },
          {
            "adj": "Fractional Shares Paid in Cash",
            "q": "Q. 14",
            "pg": "pg 30.26",
            "noteHtml": "When <code class=\"cs-mono\">NA ÷ Issue Price</code> leaves a fraction, issue whole shares only and pay fractional balance in <strong>Cash</strong> (reduce Cash &amp; Bank in BS)."
          },
          {
            "adj": "Cum. Pref Dividend Arrears",
            "q": "Q. 36",
            "pg": "pg 30.93",
            "noteHtml": "Arrears settled in shares (1 yr paid, 2 yrs forgone = ₹5,400) ARE <strong>part of PC</strong>; debit Realisation A/c &amp; credit Pref SH A/c."
          }
        ]
      },
      {
        "group": "2. Debentures, Loans & Liabilities",
        "rows": [
          {
            "adj": "Debentures @ Prem Issued @ Disc",
            "q": "Q. 10",
            "pg": "pg 30.15",
            "noteHtml": "Record takeover at discharge value (<code class=\"cs-mono\">1.5L × 108% = 1.62L</code>); divide by issue price (<code class=\"cs-mono\">1.62L ÷ 0.90 = 1.80L FV</code>); debit <strong>Discount on Issue ₹18k</strong>."
          },
          {
            "adj": "Maintain Same Debenture Interest",
            "q": "Q. 15 (30.27) · Q. 25 (30.58)",
            "pg": "",
            "noteHtml": "<code class=\"cs-mono\">Old Deb × Old Rate ÷ New Rate</code>. Deduct at this <strong>new discharge value</strong> in Net Assets / Intrinsic Value (Q. 25: ₹1.5L × 14/12 = ₹1.75L)."
          },
          {
            "adj": "50% Deb / Creditors / Employees in Eq Sh",
            "q": "Q. 14 (30.25) · Q. 23 (30.51) · Q. 36 (30.93)",
            "pg": "",
            "noteHtml": "<strong>Never put in PC!</strong> Deduct 100% as liability in NA, then discharge by issuing Equity Shares. Remember to include these shares in <strong>Note 1 (other than cash)</strong> &amp; public-issue balance (Q. 36)."
          },
          {
            "adj": "Contingent Liab & Gratuity Fund",
            "q": "Q. 19 (30.36) · Q. 27 (30.64) · Q. 42 (30.106)",
            "pg": "",
            "noteHtml": "Contingent liability becoming actual → credit <strong>Other Liabilities</strong> (raises Goodwill). <strong>Gratuity Fund / WCR:</strong> Liability portion → Realisation; surplus/free portion → <strong>Equity SH A/c</strong>."
          },
          {
            "adj": "Pledged Inventory & Interest Waiver",
            "q": "Q. 23",
            "pg": "pg 30.51",
            "noteHtml": "Pledged inventory NOT taken over: deduct its realizable value (<code class=\"cs-mono\">80% × 3.68Cr</code>) directly from Secured Loan; only net ₹25.6L loan enters BS. Waive 50% of Ganga's ₹32L accrued interest."
          }
        ]
      },
      {
        "group": "3. Reserves, Dividends & Pre-Amalgamation Events",
        "rows": [
          {
            "adj": "Pre-Amalgamation Reval & Dividend",
            "q": "Q. 10 (30.15) · Q. 19 (30.36)",
            "pg": "",
            "noteHtml": "Pass Revaluation &amp; Dividend JEs <strong>before</strong> absorption. Reduce transferor's <strong>Cash taken over</strong> by dividend paid (Q. 10: 40k − 30k = 10k; Q. 19: 3L − 2.4L = 60k)."
          },
          {
            "adj": "Pre-Absorption Bonus Issue",
            "q": "Q. 29",
            "pg": "pg 30.73",
            "noteHtml": "Pass Bonus JE in selling co. first (<code class=\"cs-mono\">R&amp;S Dr. To Share Cap</code>); compute PC on <strong>post-bonus share count</strong> (15,000 × ₹100)."
          },
          {
            "adj": "Statutory Reserves (IAR / EPR)",
            "q": "Q. 14 (30.25) · Q. 25 (30.59)",
            "pg": "",
            "noteHtml": "Even if silent (Q. 14), ICAI maintains Statutory Reserves: <code class=\"cs-mono\">AAR Dr. To Stat. Reserve</code>. Show <strong>AAR as negative</strong> under Reserves &amp; Surplus (Sch. III)."
          },
          {
            "adj": "Liquidation Expenses Treatment",
            "q": "Q. 10 (30.16) · Q. 19 (30.37) · Q. 27 (30.66)",
            "pg": "",
            "noteHtml": "<strong>Purchasing Co.:</strong> Debit Goodwill (or set off vs. Cap Res) To Bank. <strong>Selling Co. partial reimb (Q. 27):</strong> Reimbursed ₹10k via Purchaser A/c; excess ₹2.5k to <strong>Realisation A/c</strong>."
          }
        ]
      },
      {
        "group": "4. Goodwill, Stock URP & Inter-Company Eliminations",
        "rows": [
          {
            "adj": "Goodwill: Non-Trade Inv & Abnormal Items",
            "q": "Q. 25 (30.59) · Q. 32 (30.84)",
            "pg": "",
            "noteHtml": "<strong>Q. 25:</strong> Exclude Non-trade Inv (80%) from Capital Employed &amp; its income from Avg Profit, <strong>but INCLUDE 100% in Intrinsic Value</strong>! <strong>Q. 32:</strong> Deduct abnormal claim credit (−25k); add back embezzlement (+10k)."
          },
          {
            "adj": "Unrealised Profit (URP) on Stock",
            "q": "Q. 29 (30.75) · Q. 33 (30.87)",
            "pg": "",
            "noteHtml": "Normal URP: <code class=\"cs-mono\">Cap Res / P&amp;L Dr. To Inventory</code>. <strong>Q. 33 Killer Trap:</strong> Gross URP ₹12,500 <strong>minus</strong> 10% asset write-down already taken on ₹50k stock (₹5,000) = <strong>Net URP ₹7,500</strong>!"
          },
          {
            "adj": "Provision for Doubtful Debts & Unrecorded Asset",
            "q": "Q. 10 (30.15) · Q. 32 (30.82)",
            "pg": "",
            "noteHtml": "Keep <strong>Debtors at gross</strong> &amp; credit <strong>Provision for Bad Debts</strong> separately (never net in JE). Debit <strong>Unrecorded Asset</strong> (Q. 32: ₹15k) in acquisition JE &amp; NA."
          },
          {
            "adj": "Mutual Owings & Bank OD Set-Off",
            "q": "Q. 19 (30.37) · Q. 22 (30.49)",
            "pg": "",
            "noteHtml": "Cancel inter-company Debtors/Creditors &amp; Loans (Q. 19: ₹2.2L). Set off transferred <strong>Bank OD against Cash</strong> when positive cash balance exists (Q. 22: 3L + 18L − 5.4L = 15.6L)."
          }
        ]
      },
      {
        "group": "5. Selling Co. Closure & Interim Takeover",
        "rows": [
          {
            "adj": "Assets / Liab NOT Taken Over & Fictitious Assets",
            "q": "Q. 27 (30.65) · Q. 33 (30.85) · Q. 42 (30.106)",
            "pg": "",
            "noteHtml": "<strong>Cash &amp; non-taken liabilities:</strong> Don't transfer to Realisation; settle via Cash A/c (diff → Realisation). <strong>Fictitious assets / P&amp;L Dr.</strong> (Q. 33/36) → Equity SH A/c. <strong>Partial asset sale (Q. 42):</strong> Full cost to Realisation Dr., sale proceeds (₹55k) to Realisation Cr."
          },
          {
            "adj": "Interim-Date Takeover (3-Month Roll-Forward)",
            "q": "Q. 34",
            "pg": "pg 30.89",
            "noteHtml": "BS 31 Mar → Takeover 1 Jul: deduct <strong>3m depn</strong> from PPE first; roll Cash forward as <code class=\"cs-mono\">Op Cash + PAT + Depn (non-cash) − Dividend</code> for BOTH cos."
          }
        ]
      }
    ],
    "footnote": "PC Rule (AS 14) Only payments to Equity & Pref SH. Exclude debentures, creditors, employees & liquidation exp.  |  Purchase vs. Merger All 18 LDRs use Purchase Method (agreed values; Goodwill/Cap Res; Statutory Res via AAR).  |  Two-Transferor Netting Set off 1 transferor's Goodwill against the other's Capital Reserve (and liq. exp) to show one net figure."
  },
  {
    "id": "ac-as21-adjustments-cheatsheet",
    "subject": "accounts",
    "chapter": "AS-21",
    "title": "AS 21 — All Unique Adjustments Cheat Sheet",
    "subtitle": "CA Aakash Kandoi (Ed. 4) · 15 unique Qs only (routine duplicates excluded)",
    "cheatSheet": [
      {
        "group": "1. PPE Revaluation & Depreciation",
        "rows": [
          {
            "adj": "Upward & Downward Revaluation",
            "q": "Q. 5",
            "pg": "pg 20.8",
            "noteHtml": "Gain/Loss → <strong>Capital Profit</strong>. Upward = short dep (<strong>deduct</strong> from Post-Acq P&amp;L); Downward = excess dep (<strong>add back</strong> to Post-Acq P&amp;L &amp; asset)."
          },
          {
            "adj": "Mid-Year Upward Revaluation",
            "q": "Q. 8",
            "pg": "pg 20.16",
            "noteHtml": "Deduct pre-acq dep first to get <strong>acquisition-date WDV</strong> (<code class=\"cs-mono\">1.5L − 7.5k = 1.425L</code>) before computing gain (<code class=\"cs-mono\">37.5k</code>). Charge addl. dep only for post-acq months (<code class=\"cs-mono\">1.5k</code>)."
          },
          {
            "adj": "Mid-Year Downward Revaluation",
            "q": "Q. 24",
            "pg": "pg 20.47",
            "noteHtml": "Same WDV rule (<code class=\"cs-mono\">2.5L − 12.5k = 2.375L → 2.2L</code> = <code class=\"cs-mono\">17.5k</code> Capital Loss); 6m dep savings (<code class=\"cs-mono\">+1.5k</code>) added to Post-Acq P&amp;L."
          },
          {
            "adj": "Missing Depreciation Rate",
            "q": "Q. 11",
            "pg": "pg 20.27",
            "noteHtml": "Compare opening vs. closing PPE (<code class=\"cs-mono\">4,000 − 3,600 = 400 → 10%</code>) to extract the hidden rate before computing addl. dep on revaluation."
          }
        ]
      },
      {
        "group": "2. Bonus Shares, Dividends & Share Capital",
        "rows": [
          {
            "adj": "Bonus from Pre-Acq GR",
            "q": "Q. 10",
            "pg": "pg 20.23",
            "noteHtml": "Reverse-work pre-bonus capital (<code class=\"cs-mono\">4,800 ÷ 8/5 = 3,000</code>). Holding %, Goodwill/CR, MI &amp; Cons. P&amp;L stay unchanged; never deduct CY GR transfer (<code class=\"cs-mono\">180</code>) from Pre-Acq P&amp;L."
          },
          {
            "adj": "Bonus from Post-Acq GR",
            "q": "Q. 15",
            "pg": "pg 20.37",
            "noteHtml": "<strong>MI stays unchanged</strong>, but H's bonus share (<code class=\"cs-mono\">5.25L</code>) shifts Goodwill → Capital Reserve AND drops Cons. P&amp;L by the exact same amount. Pre-incorp profits = Capital Profit."
          },
          {
            "adj": "Pre-Acq Dividend Rectification",
            "q": "Q. 8, 10",
            "pg": "pg 20.16, 23",
            "noteHtml": "<strong>100% dividend</strong> (<code class=\"cs-mono\">600L</code>) reduces S's Opening P&amp;L; <strong>only H's share %</strong> (<code class=\"cs-mono\">360L</code>) reduces H's P&amp;L &amp; Cost of Investment. Compute on pre-bonus capital. <em>Proposed only (AS 4) = ignore.</em>"
          },
          {
            "adj": "Outside Preference Shares",
            "q": "Q. 11",
            "pg": "pg 20.27",
            "noteHtml": "100% outside Preference Share Capital (<code class=\"cs-mono\">1,000L</code>) goes straight into <strong>Minority Interest</strong>."
          },
          {
            "adj": "Opening Loss in Subsidiary",
            "q": "Q. 13",
            "pg": "pg 20.33",
            "noteHtml": "<strong>Sign trap:</strong> <code class=\"cs-mono\">CY Profit = Closing Profit + Opening Loss</code> (<code class=\"cs-mono\">90k + 10k = 1L</code>). Split 1L pre/post, then net <code class=\"cs-mono\">−10k</code> inside Pre-Acq P&amp;L."
          }
        ]
      },
      {
        "group": "3. Unrealized Profit (URP) & Inter-Company Eliminations",
        "rows": [
          {
            "adj": "Downstream URP (H → S)",
            "q": "Q. 10, 27",
            "pg": "pg 20.23, 58",
            "noteHtml": "Deduct <strong>100% from H's P&amp;L</strong> &amp; Consolidated Inventory (MI untouched; never in Cost of Control). Check <strong>on cost</strong> (<code class=\"cs-mono\">r/100+r</code>) vs. <strong>on SP</strong> (<code class=\"cs-mono\">r/100</code>, Q. 27)."
          },
          {
            "adj": "Post-Acq Upstream URP (S → H)",
            "q": "Q. 5, 24.1",
            "pg": "pg 20.8, 51",
            "noteHtml": "Deduct from <strong>S's Revenue Profit</strong> (auto-splits H% : MI%) &amp; 100% from Consolidated Inventory."
          },
          {
            "adj": "Pre-Acq Upstream URP (S → H)",
            "q": "Q. 30",
            "pg": "pg 20.63",
            "noteHtml": "Sale happened <em>before</em> acquisition → deduct from <strong>S's Capital Profit</strong> (reduces Capital Reserve H% &amp; MI%) &amp; Current Assets."
          },
          {
            "adj": "Endorsed Bills Payable",
            "q": "Q. 10",
            "pg": "pg 20.23",
            "noteHtml": "Eliminate <strong>only bills still held in hand</strong> (<code class=\"cs-mono\">45L</code>); endorsed/discounted bills are owed to outsiders—never knock off."
          },
          {
            "adj": "Cash in Transit",
            "q": "Q. 13",
            "pg": "pg 20.33",
            "noteHtml": "Cancel matched mutual owing (<code class=\"cs-mono\">30k</code>); show the difference (<code class=\"cs-mono\">36k − 30k = 6k</code>) as <strong>Cash in Transit</strong> under Cash &amp; Cash Equivalents."
          },
          {
            "adj": "Inter-Company Debentures",
            "q": "Q. 24.1",
            "pg": "pg 20.51",
            "noteHtml": "Knock off subsidiary debentures held by H (<code class=\"cs-mono\">280L</code>) against <strong>Long-Term Borrowings</strong> &amp; Non-Current Investments (Jan'26 PYQ)."
          }
        ]
      },
      {
        "group": "4. Special AS 21 Paragraphs (High-ROI Standalone)",
        "rows": [
          {
            "adj": "Excess MI Losses (Para 26)",
            "q": "Q. 22",
            "pg": "pg 20.43",
            "noteHtml": "<strong>7× tested:</strong> Once MI hits NIL, H absorbs excess losses (<code class=\"cs-mono\">21k + 36k = 57k</code>) &amp; takes 100% of future MI profits until fully recouped. <strong>Goodwill stays constant.</strong>"
          },
          {
            "adj": "Uniform Policy Restatement",
            "q": "Q. 23, 24",
            "pg": "pg 20.45, 47",
            "noteHtml": "<strong>Para 20–21:</strong> Adjust closing inv only (ignore opening); gross up debtors (<code class=\"cs-mono\">÷ 99%</code>, not <code class=\"cs-mono\">+1%</code>); write off deferred advt. Mid-year reversal splits pre/post (Q. 24)."
          },
          {
            "adj": "Step Acquisition + Yield PC",
            "q": "Q. 21",
            "pg": "pg 20.42",
            "noteHtml": "Goodwill = <code class=\"cs-mono\">(Old 46% cost + New 54% gross PC) − Net Assets</code> after PPE write-down. TDS &amp; deferred loan only explain discharge—never reduce PC."
          },
          {
            "adj": "AS 21 + AS 23 Combo & 2/12m",
            "q": "Q. 30",
            "pg": "pg 20.63",
            "noteHtml": "1 Feb acq → add only <strong>2/12m</strong> of S's Revenue &amp; RM (Para 15/22). Associate (25%) = <strong>Goodwill only</strong> (no line-by-line). Securities Premium = Capital Profit."
          }
        ]
      },
      {
        "group": "5. Consolidated Statement of Profit & Loss",
        "rows": [
          {
            "adj": "Sch. III P&L Eliminations",
            "q": "Q. 27",
            "pg": "pg 20.58",
            "noteHtml": "Knock off inter-co Sales, Consultancy, Royalty &amp; Brokerage from Revenue &amp; matching Expense. Net Loss on Investments &amp; Inter-co Dividend inside <strong>Other Income</strong>."
          },
          {
            "adj": "Dividend Appropriation",
            "q": "Q. 26",
            "pg": "pg 20.56",
            "noteHtml": "Deduct H's % share of S's dividend (<code class=\"cs-mono\">240L</code>) from combined dividends paid so only H's dividend + MI's dividend leave the group."
          },
          {
            "adj": "Subsidiary Net Loss + Pref. Div",
            "q": "Q. 28",
            "pg": "pg 20.60",
            "noteHtml": "Both MI's share of loss (<code class=\"cs-mono\">+1,800</code>) and 3m Pre-Acq Loss (<code class=\"cs-mono\">+1,800</code>) are <strong>added back</strong> in Cons. P&amp;L. Transfer 3m Pre-Acq Pref. Dividend (<code class=\"cs-mono\">3,500</code>) to Investment A/c."
          }
        ]
      },
      {
        "group": "★ New from RTP Jan'27",
        "rows": [
          {
            "adj": "Significant Influence & Resale Exemption",
            "q": "RTP Jan'27 Q. 1 (MCQ)",
            "pg": "",
            "noteHtml": "<strong>18% + board seat</strong> where decisions need <strong>3/4th majority</strong> &amp; no active participation = <span class=\"cs-trap\">NO significant influence</span>. <strong>25% held for resale within 6 months</strong> = <strong>exempt</strong> from Equity Method."
          }
        ]
      }
    ],
    "footnote": "Quick Notes-to-Accounts rule: Skip separate notes for straight 2-number additions with no sub-heads/adjustments—show (H + S) in brackets on the BS face.",
    "label": "AS-21",
    "tone": "pink"
  },
  {
    "id": "ac-as3-cfs-cheatsheet",
    "subject": "accounts",
    "chapter": "Cash Flow Statement",
    "label": "Cash Flow Statement",
    "tone": "pink",
    "title": "AS 3 Cash Flow Statement: Exam-Eve Trap Matrix",
    "subtitle": "CA Aakash Kandoi Ed. 4 · All 11 LDR Qs + 2 recent PYQ traps",
    "cheatSheet": [
      {
        "group": "Classification & Cash Equivalents (CCE)",
        "rows": [
          {
            "adj": "Bank Overdraft & Cash Credit",
            "q": "Q. 1",
            "pg": "pg 29.1",
            "noteHtml": "Always <strong>Financing</strong> (bank loan facility) under ICAI's AS 3 view — never club into CCE."
          },
          {
            "adj": "Intangibles, Brokerage & Commissions",
            "q": "Q. 1",
            "pg": "pg 29.1",
            "noteHtml": "Goodwill/Patents &amp; investment brokerage → <strong>Investing</strong>; Underwriting comm. → <strong>Financing</strong>; Trading comm. received → <strong>Operating</strong>."
          },
          {
            "adj": "Short-Term Deposits & CCE Filters",
            "q": "Q. 1 (29.1), Q. 8",
            "pg": "pg 29.4",
            "noteHtml": "CCE only if maturity <strong>≤ 3m from acquisition date</strong> &amp; no price risk (exclude equity shares &amp; 5.5m FD). Deduct cheques issued not presented; translate foreign bank bal. at <strong>closing FX rate</strong>."
          },
          {
            "adj": "TDS on Interest Received",
            "q": "Q. 4",
            "pg": "pg 29.3",
            "noteHtml": "<strong>Gross-up rule:</strong> show gross interest received (68k + 8.2k) as Investing inflow and TDS (8.2k) separately as Investing outflow."
          },
          {
            "adj": "Fire Insurance Claim on Plant",
            "q": "Q. 4",
            "pg": "pg 29.2",
            "noteHtml": "<strong>Extraordinary item:</strong> disclose separately <em>after</em> normal Cash Used in Investing Activities (never merge with regular inflows)."
          }
        ]
      },
      {
        "group": "PBT, Income Tax & Reserves (Indirect Method)",
        "rows": [
          {
            "adj": "Provision for Tax (No Extra Info)",
            "q": "Q. 28 (29.33), Q. 37",
            "pg": "pg 29.46",
            "noteHtml": "ICAI default: <strong>Closing</strong> balance = Provision made (add to PBT); <strong>Opening</strong> balance = Tax Paid (deduct at end of Operating)."
          },
          {
            "adj": "Advance Tax + Provision for Tax",
            "q": "Q. 22",
            "pg": "pg 29.23",
            "noteHtml": "Op Provision (180) settles Op Advance Tax (180) → <strong>Closing Advance Tax (195)</strong> is actual Cash Tax Paid in both Direct &amp; Indirect."
          },
          {
            "adj": "Deferred Tax Liability (DTL) (PYQ May'25)",
            "q": "Q. 36",
            "pg": "pg 29.44",
            "noteHtml": "DTL created (6k inside 15k tax expense) is <strong>non-cash</strong> → subtract DTL when finding Tax Paid (15k + 10k − 15k − 6k = 4k)."
          },
          {
            "adj": "Opening P&L Debit Balance (PYQ May'24)",
            "q": "Q. 33",
            "pg": "pg 29.41",
            "noteHtml": "Subtract negative opening: Cl − (−Op) = 37,800 + 5,400 = 43,200 (don't subtract 5,400)."
          },
          {
            "adj": "Capital Reserve (Reval.) & CRR from GR",
            "q": "Q. 27",
            "pg": "pg 29.30",
            "noteHtml": "Both are <strong>non-cash</strong> reserve movements → <strong>exclude</strong> ΔCapital Reserve &amp; GR→CRR transfer from PBT computation."
          },
          {
            "adj": "Opening Inventory Undervalued 10%",
            "q": "Q. 28",
            "pg": "pg 29.33",
            "noteHtml": "<strong>Double effect:</strong> add 2.16L × 10/90 = 24k to BOTH <strong>Opening P&amp;L</strong> (reduces ΔP&amp;L to 76k) &amp; <strong>Opening Other CA</strong> (reduces ΔWC to −16k)."
          }
        ]
      },
      {
        "group": "PPE, Investments & Non-Cash Swaps",
        "rows": [
          {
            "adj": "Debentures Issued for Plant Purchase",
            "q": "Q. 4 (29.2), Q. 27",
            "pg": "pg 29.30",
            "noteHtml": "Exclude non-cash portion from Investing &amp; Financing (show only net cash paid/raised); disclose as <strong>Significant Non-Cash Item</strong>."
          },
          {
            "adj": "Pre-Acquisition Dividend Received",
            "q": "Q. 4 (29.2), Q. 27",
            "pg": "pg 29.30",
            "noteHtml": "Still an <strong>Investing inflow</strong> even though credited to Investment A/c under AS 13; credit Investment A/c so balancing fig. = true cash Purchase."
          },
          {
            "adj": "Land Sold + Balance Revalued",
            "q": "Q. 27",
            "pg": "pg 29.30",
            "noteHtml": "Sale profit (30k) deducted in Op; Sale proceeds (1.5L) in Inv; Revaluation surplus (70k) goes to Capital Reserve (non-cash, ignore)."
          },
          {
            "adj": "PPE Write-Off & Building Renovation",
            "q": "Q. 10 (29.7), Q. 28",
            "pg": "pg 29.33",
            "noteHtml": "Written-off WDV (16k) → add back in Op &amp; clear from PPE/Acc. Dep A/cs. Capitalized renovation (2.8L) → <strong>Investing outflow</strong>."
          },
          {
            "adj": "Goodwill Drop (Amortisation)",
            "q": "Q. 37",
            "pg": "pg 29.46",
            "noteHtml": "Decrease in Goodwill (8L → 6L) is non-cash <strong>amortisation</strong> (add back in Operating), NOT an Investing sale."
          }
        ]
      },
      {
        "group": "Financing, Interest, Dividends & Debtors",
        "rows": [
          {
            "adj": "Debenture Interest Timing (Hidden Adj.)",
            "q": "Q. 24, 27, 28, 37",
            "pg": "",
            "noteHtml": "Issued/redeemed at <strong>year-end</strong> → % on <strong>Opening</strong> bal.; issued <strong>1st Apr</strong> → % on <strong>Closing</strong> bal.; issued <strong>31st Mar</strong> → <strong>zero</strong> interest (Q. 17)."
          },
          {
            "adj": "Unpaid / Accrued Interest Ledger",
            "q": "Q. 24 (29.26), Q. 37",
            "pg": "pg 29.46",
            "noteHtml": "Operating: reverse full <strong>accrued</strong> interest. Financing/Investing: show actual <strong>cash</strong> (Accrued + Op O/s − Cl O/s)."
          },
          {
            "adj": "Redemption Premium (Deb. / Pref.)",
            "q": "Q. 24 (29.26), Q. 28",
            "pg": "pg 29.33",
            "noteHtml": "Add back in Op <strong>only if charged to P&amp;L</strong> (skip in Op if charged to Sec. Premium); always include in <strong>Financing outflow</strong>."
          },
          {
            "adj": "Declared vs. Interim Dividends",
            "q": "Q. 9 (29.5), Q. 27",
            "pg": "pg 29.30",
            "noteHtml": "If PBT is given directly, don't add back dividend. Op Declared Dividend = Paid (Q. 9); Interim = declared &amp; paid same year (Q. 27)."
          },
          {
            "adj": "Bad Debts Written Off vs. PDD",
            "q": "Q. 24",
            "pg": "pg 29.26",
            "noteHtml": "Debtors written off against Provision for Doubtful Debts = <strong>zero CFS effect</strong> (non-cash internal offset)."
          }
        ]
      },
      {
        "group": "Direct Method & Foreign Currency",
        "rows": [
          {
            "adj": "GP Ratio, Wages & Inventory Wording",
            "q": "Q. 17",
            "pg": "pg 29.17",
            "noteHtml": "Cash Sales = GP / GP%. Wages are <strong>inside GP</strong> (don't deduct again for PBT; show outflow in Direct). \"Op &lt; Cl by 25k\" = Inv ↑ (−25k Indirect; ignore Direct)."
          },
          {
            "adj": "Foreign Currency Bank Deposit (AS 3)",
            "q": "Q. 34",
            "pg": "pg 29.42",
            "noteHtml": "Interest on last day (€5k × ₹85 = 4.25L) → Inv inflow (deduct in Op). Unrealised FX gain (€1L × ₹3 = 3L) → <strong>deduct in Op</strong> + add in <strong>CCE reconciliation note</strong>."
          }
        ]
      }
    ],
    "footnote": "Last-Second Sign Check: In Indirect WC, Current Assets ↑ = (−), Current Liabilities ↑ = (+). Always verify: Op + Inv + Fin = Cl. CCE − Op. CCE."
  },
  {
    "id": "ac-schiii-cheatsheet",
    "subject": "accounts",
    "chapter": "Sch. III",
    "label": "Sch. III",
    "tone": "pink",
    "title": "Ch. 33 · Schedule III & Divisible Profits",
    "subtitle": "CA Aakash Kandoi Ed. 4 LDR · Jan 2027 Sprint",
    "cheatSheet": [
      {
        "group": "Balance Sheet & Notes Classification Traps",
        "rows": [
          {
            "adj": "Current Maturities of LT Debt",
            "q": "Q. 10",
            "pg": "pg 33.24",
            "noteHtml": "2021 Amendment: Repayable within 12m (₹4.80L) goes under <strong>Short-Term Borrowings</strong> (NOT Other Current Liabilities)."
          },
          {
            "adj": "Interest accrued inside Loan A/c",
            "q": "Q. 10",
            "pg": "pg 33.24",
            "noteHtml": "Strip ₹1.34L accrued-not-due interest out of PFC Loan (₹26.30L → ₹24.96L LT Debt) into <strong>Other Current Liabilities</strong>."
          },
          {
            "adj": "Forfeited-share Cap Res in Eq Cap",
            "q": "Q. 2",
            "pg": "pg 33.4",
            "noteHtml": "Eq Cap ₹8,05,000 hides ₹5,000 reissue profit on 100 forfeited shares → split ₹8L Share Cap + <strong>₹5k Capital Reserve</strong>."
          },
          {
            "adj": "Loose Tools & Non-Scheduled Bank",
            "q": "Q. 4, 7, 10",
            "pg": "",
            "noteHtml": "<strong>Loose Tools = Inventories</strong> (not PPE). Bank balance with non-scheduled bank → separate line <em>\"With others\"</em> under Cash &amp; Cash Equivalents."
          },
          {
            "adj": "Unrecorded Bonus & Advance Tax",
            "q": "Q. 7, 14, 19",
            "pg": "",
            "noteHtml": "<strong>Q. 19:</strong> 1:2 Bonus (₹100k) exhausts Sec Prem (₹27k) first, then GR (₹73k). <strong>Q. 7 vs. 14:</strong> Show Adv Tax &amp; Tax Prov gross (Q. 7) or net when same year (Q. 14)."
          }
        ]
      },
      {
        "group": "P&L Adjustments & Rule 3 Dividend out of Reserves",
        "rows": [
          {
            "adj": "Suspense A/c = Asset Sale",
            "q": "Q. 4, 19",
            "pg": "",
            "noteHtml": "Remove Cost from Gross Block &amp; Acc Depn from Opening Prov; Profit/Loss → Other Income/Exp; depreciate <strong>remaining</strong> cost only."
          },
          {
            "adj": "Closing Stock inside TB",
            "q": "Q. 7",
            "pg": "pg 33.15",
            "noteHtml": "Means TB Purchases are <strong>Adjusted Purchases</strong>; back-calculate Opening Stock &amp; actual Purchases using stock delta (₹1.60L)."
          },
          {
            "adj": "Samples, Capitalized Wages & BR",
            "q": "Q. 14",
            "pg": "pg 33.30",
            "noteHtml": "Free samples: Purchases ↓, Advt ↑. Install wages: Salaries ↓, Furniture ↑ (+10% WDV depn). Dishonoured BR: BR ↓, Debtors ↑, then 50% Bad Debts."
          },
          {
            "adj": "Final Div vs. GR Transfer & Pref Div",
            "q": "Q. 2, 7, 14, 19",
            "pg": "",
            "noteHtml": "<strong>Final Eq Div</strong> declared after 31 Mar = <strong>Note only</strong> (AS 4). Proposed <strong>GR transfer</strong> IS appropriated in Note 2. Provide unpaid 2nd-half <strong>Pref Div</strong> (Q. 14)."
          },
          {
            "adj": "Rule 3: Dividend out of Reserves",
            "q": "Q. 20, 21",
            "pg": "",
            "noteHtml": "<strong>3 Conditions:</strong> (1) Rate ≤ 3-yr avg (ignore yrs 4–5); (2) Withdrawal ≤ 10% of (PUSC incl. Pref + Free Res); (3) Post-withdrawal Res ≥ 15% of PUSC. <strong>Set off CY loss (Q. 21) or Pref Div (Q. 20) first!</strong>"
          }
        ]
      }
    ]
  },
  {
    "id": "ac-reconstruction-cheatsheet",
    "subject": "accounts",
    "chapter": "Reconstruction",
    "label": "Reconstruction",
    "tone": "pink",
    "title": "Ch. 31 · Internal Reconstruction",
    "subtitle": "CA Aakash Kandoi Ed. 4 LDR · Jan 2027 Sprint",
    "cheatSheet": [
      {
        "group": "Share Capital, Surrender & Arrears",
        "rows": [
          {
            "adj": "Uncalled capital before reduction",
            "q": "Q. 12",
            "pg": "pg 31.25",
            "noteHtml": "Call up unpaid ₹10/sh <strong>first</strong> (Bank Dr. ₹10L To Eq Cap), then reduce all shares ₹50 → ₹40."
          },
          {
            "adj": "Reduction + reconsolidation",
            "q": "Q. 13",
            "pg": "pg 31.29",
            "noteHtml": "Two entries: reduce ₹10 → ₹7 (credit Cap Red ₹3), then reconsolidate 30k × ₹7 into 21k × ₹10."
          },
          {
            "adj": "Share surrender & reissue",
            "q": "Q. 21",
            "pg": "pg 31.44",
            "noteHtml": "Credit <strong>Share Surrender A/c</strong> on surrender; debit it to issue Pref/Eq to creditors; cancel unissued balance to Reconstruction A/c."
          },
          {
            "adj": "Pref. dividend arrears",
            "q": "Q. 1, 13, 26",
            "pg": "",
            "noteHtml": "Unrecorded liability: <strong>no entry</strong> for waived part; paid/share-settled part debited to <strong>Cap Red A/c</strong>."
          }
        ]
      },
      {
        "group": "Debentures, Loans, Assets & Liabilities",
        "rows": [
          {
            "adj": "Asset taken by debenture-holders",
            "q": "Q. 1, 13, 17, 26",
            "pg": "",
            "noteHtml": "Compare agreed value vs. book value (Q. 1/26 revalue first; Q. 17 loss ₹3L Dr. Cap Red). In Q. 13, excess value (₹2.10L vs. ₹1.254L) = <strong>cash received ₹84,600</strong>."
          },
          {
            "adj": "Own debentures (sale & cancel)",
            "q": "Q. 17",
            "pg": "pg 31.40",
            "noteHtml": "Sold @ 98 cum-int on 1 Apr (int paid 31 Mar → <strong>zero accrued int</strong>). Profit on sale (₹4,800) &amp; cancellation (₹14,400) both Cr. Cap Red."
          },
          {
            "adj": "Director loan vs. contingent liab.",
            "q": "Q. 26",
            "pg": "pg 31.59",
            "noteHtml": "Director compensates ₹1L loss from loan: <strong>Loan Dr. To Prov for Contingent Liab</strong> (bypasses Cap Red)."
          },
          {
            "adj": "Hidden deb. int / fees refund",
            "q": "Q. 15",
            "pg": "pg 31.35",
            "noteHtml": "Deb int forgone inside Trade Payables → Dr. Trade Payables To Cap Red. Directors' fee refund → Dr. Bank To Cap Red."
          },
          {
            "adj": "3-way Zia Ltd. + WCF Inv",
            "q": "Q. 15",
            "pg": "pg 31.35",
            "noteHtml": "Allot Chennai Works + Eq shares to Deb-holders (₹4.40L), then Dr. Eq Shares of Zia Ltd. ₹90k To Deb-holders. Sell WCF Inv (BV ₹14k) @ 10% profit for creditors."
          },
          {
            "adj": "Contract penalty / UW comm. / tax",
            "q": "Q. 1, 13, 26",
            "pg": "",
            "noteHtml": "Contract penalty, fresh-issue underwriting commission, unprovided contingent liab paid &amp; recon exp → <strong>Dr. Cap Red To Bank</strong>. Tax settled lower → gain Cr. Cap Red."
          }
        ]
      },
      {
        "group": "Closing Capital Reduction & Bank Traps",
        "rows": [
          {
            "adj": "Cap Red deficit vs. split balance",
            "q": "Q. 12, 13, 15",
            "pg": "",
            "noteHtml": "<strong>Q. 12:</strong> Deficit ₹5L met by Dr. existing Capital Reserve. <strong>Q. 13:</strong> Don't write off P&amp;L Dr. unless scheme specifies. <strong>Q. 15:</strong> Split balance 2/3 Bombay Works : 1/3 Cap Res."
          },
          {
            "adj": "Bank OD netting & bal. equity",
            "q": "Q. 1, 13",
            "pg": "",
            "noteHtml": "<strong>Q. 1:</strong> Net cash inflow ₹2.30L wipes OD ₹1.95L → Cash ₹35k. <strong>Q. 13:</strong> Fresh equity ₹1.26L = OD ₹2,23,100 − available cash ₹97,100."
          }
        ]
      }
    ]
  },
  {
    "id": "ac-as16-cheatsheet",
    "subject": "accounts",
    "chapter": "AS-16",
    "label": "AS-16",
    "tone": "yellow",
    "title": "AS 16 — Borrowing Costs (Yellow Tier · 10 LDR Qs)",
    "subtitle": "CA Aakash Kandoi Ed. 4 LDR · Write: Q. 22 · WN-Only: Q. 18, Q. 20 · Audit: Q. 11, 13–17, 21",
    "cheatSheet": [
      {
        "group": "A. Specific vs. General Borrowings & Capitalisation Rate",
        "rows": [
          {
            "adj": "Specific + General WAR + Temp Income + Depn",
            "q": "Q. 22",
            "pg": "pg 15.14–16",
            "noteHtml": "Specific ₹14L @ 12% × 10/12 (Apr–Jan) − ₹15k temp inv income = ₹1,25,000. General WAR = 5.4L / 50L = 10.8% on ₹25L × 2/12 = ₹45,000 (31 Jan ₹5L × 0/12 = 0). <strong>Total BC = ₹1,70,000</strong>; Cost = ₹45,70,000. <span class=\"cs-trap\">Trap:</span> Depn starts 1 Feb (2m on 20 yr SLM = ₹38,083) → <strong>CV = ₹45,31,917</strong>."
          },
          {
            "adj": "Specific Loan Used in Tranches",
            "q": "Q. 13",
            "pg": "pg 15.7–8",
            "noteHtml": "Specific loan is earmarked solely for the QA → capitalise <strong>full-period actual interest</strong> (₹20L × 10% = ₹2,00,000) even if spent in parts (₹10L Apr + ₹10L Aug). Apply general rate (12%) only to excess expenditure weighted by time (₹1,24,000). <strong>Total BC = ₹3,24,000</strong>."
          },
          {
            "adj": "General Exp > General Loans (Ceiling Rule)",
            "q": "Q. 14",
            "pg": "pg 15.9",
            "noteHtml": "Bldg ₹70L takes ₹25L specific loan first; balance ₹45L + P&amp;M ₹90L + Shed ₹43L + Furniture ₹22L = ₹200L general exp vs ₹63L general loans. <span class=\"cs-trap\">Trap:</span> Never capitalise more than actual BC — cap at <strong>₹7,50,000</strong> &amp; split in exp ratio (45:22:90:43); Furniture (Non-QA, ₹82,500) → P&amp;L."
          },
          {
            "adj": "Changing OD Balance & Rate (WAR)",
            "q": "Q. 16",
            "pg": "pg 15.10–11",
            "noteHtml": "Weight both interest (numerator) and general loan principal (denominator) by months: Deb ₹20L (12m = ₹1.80L) + OD ₹4L @ 10% (9m = ₹30k) + ₹4L @ 12% (2m = ₹8k) + ₹8L @ 12% (1m = ₹8k). Weighted loan = ₹24,33,334 → Cap Rate = <code class=\"cs-mono\">2,26,000 / 24,33,334</code> = <strong>9.29% p.a.</strong>"
          }
        ]
      },
      {
        "group": "B. Qualifying Assets, Suspension & Cessation",
        "rows": [
          {
            "adj": "QA vs. Non-QA & Completion Cut-off",
            "q": "Q. 11, 15",
            "pg": "pg 15.5, 15.9",
            "noteHtml": "Q.11: 12% Deb ₹100L issued 1.6.21 (10m) = ₹10L − ₹50k FD int = ₹9.50L net; only Factory Bldg (40%) is QA → Cap ₹3.80L, P&amp;L ₹5.70L (ready machinery/truck/furniture/WC are Non-QA). Q.15: Completed 31.1.23 (10m) → stop cap on 31 Jan; last 2m int + WC int → P&amp;L (<strong>Cap ₹4.82L | P&amp;L ₹1.60L</strong>)."
          },
          {
            "adj": "Phased Project (Partial Completion)",
            "q": "Q. 17",
            "pg": "pg 15.11–12",
            "noteHtml": "Loan ₹200L @ 15% = ₹30L int; total exp ₹221L (Ph I+II ₹98L, Ph III+IV ₹123L). Split ₹30L proportionally → Ph I+II ₹13,30,317 (operational mid-yr → <strong>50% cap in 34:64, 50% P&amp;L</strong>); Ph III+IV ₹16,69,683 → <strong>100% CWIP</strong>."
          },
          {
            "adj": "Strike, Surplus Cash & OD Cap",
            "q": "Q. 18",
            "pg": "pg 15.12–13",
            "noteHtml": "Monthly compounded OD @ 15%. <span class=\"cs-trap\">3 Traps:</span> (1) Dec strike → <strong>NO suspension</strong> because substantial admin work continued (Para 18); (2) Jan surplus cash → <strong>₹0 cap</strong> (no actual BC incurred); (3) Feb OD capped at <strong>₹14L</strong> even though cumulative exp exceeded ₹14L. <strong>Total BC = ₹86,409</strong>."
          }
        ]
      },
      {
        "group": "C. Foreign Currency Loans & Bond Discount",
        "rows": [
          {
            "adj": "Para 4(e) FC Loan (AS 16 vs. AS 11)",
            "q": "Q. 20",
            "pg": "pg 15.13–14",
            "noteHtml": "US$15L @ LIBOR(1%)+4%=5%, Spot ₹72 → Closing ₹76, Local 9.5%. (i) FC Int = $15L×5%×76 = ₹57L; (ii) Principal exch loss = $15L×₹4 = ₹60L; (iii) Local Int = $15L×72×9.5% = ₹102.60L; (iv) Savings = ₹45.60L. <strong>AS 16 BC = ₹57L + ₹45.60L = ₹102.60L</strong>; <strong>AS 11 Exch Diff = ₹14.40L</strong>."
          },
          {
            "adj": "Discount on Bonds (Para 4(b))",
            "q": "Q. 21",
            "pg": "pg 15.14",
            "noteHtml": "3-yr 10% bond FV ₹1L issued at ₹90k (₹10k discount), asset ready end Yr 2. SLM amortisation: ₹10k coupon + ₹3,333 discount = ₹13,333/yr. Cap Yr 1 &amp; Yr 2; <span class=\"cs-trap\">expense Yr 3 (₹13,334)</span> after asset is ready."
          }
        ]
      }
    ]
  },
  {
    "id": "ac-as2-cheatsheet",
    "subject": "accounts",
    "chapter": "AS-2",
    "label": "AS-2",
    "tone": "yellow",
    "title": "AS 2 — Valuation of Inventories (Yellow Tier — 7 LDR Qs)",
    "subtitle": "CA Aakash Kandoi Ed. 4 LDR · Jan 2027 Sprint",
    "cheatSheet": [
      {
        "group": "A. Cost of Purchase & Conversion (Waste, GST ITC & Normal Capacity FOH)",
        "rows": [
          {
            "adj": "Normal vs. Abnormal Waste (Unit Cost Dilution)",
            "q": "Q.2",
            "pg": "pg 5.1",
            "noteHtml": "Normal waste (<code class=\"cs-mono\">5% = 250 MT</code>) absorbed by good units (<code class=\"cs-mono\">50L / 4,750 MT = 1,052.6315</code>). Abnormal waste (<code class=\"cs-mono\">50 MT</code>) &rarr; P&amp;L (<code class=\"cs-mono\">52,632</code>); Cl. Stock <code class=\"cs-mono\">4,700 MT</code> = <strong>₹49,47,368</strong>."
          },
          {
            "adj": "Admissible GST ITC + Freight + Transit Loss",
            "q": "Q.9",
            "pg": "pg 5.4",
            "noteHtml": "Deduct admissible GST ITC (<code class=\"cs-mono\">12/kg</code>), add Freight (<code class=\"cs-mono\">1,17,600</code>) = <code class=\"cs-mono\">20,77,600</code> &divide; Normal Qty (<code class=\"cs-mono\">98% = 19,600 kg</code>) = <strong>₹106/kg</strong>. Allocate across Consumed (<code class=\"cs-mono\">18k</code>), Cl. Stock (<code class=\"cs-mono\">1.5k</code>), Abnormal Loss (<code class=\"cs-mono\">100</code>)."
          },
          {
            "adj": "Back-Calc Production Qty + Unallocated FOH",
            "q": "Q.19",
            "pg": "pg 5.9–5.10",
            "noteHtml": "Produced = <code class=\"cs-mono\">Sales 10k + Cl FG 1.2k &minus; Op FG 1k = 10,200 kg</code>. FOH absorbed = <code class=\"cs-mono\">75k &times; 10,200/15,000 = 51k</code> (<code class=\"cs-mono\">24k</code> to P&amp;L). Cost <code class=\"cs-mono\">₹22.50</code> &gt; NRV <code class=\"cs-mono\">₹20</code> &rArr; FG @ <code class=\"cs-mono\">20</code>, RM @ <code class=\"cs-mono\">9.50</code>. Total = <strong>₹32,550</strong>."
          }
        ]
      },
      {
        "group": "B. NRV, Item-by-Item Write-Down & RM Replacement Cost",
        "rows": [
          {
            "adj": "RM Replacement Cost Trigger + Normal Cap. FOH",
            "q": "Q.12",
            "pg": "pg 5.6–5.7",
            "noteHtml": "FOH = <code class=\"cs-mono\">3,00,000 / 30,000</code> normal cap (<code class=\"cs-mono\">₹10/u</code>, NOT <code class=\"cs-mono\">25k</code> actual!). FG Cost = <code class=\"cs-mono\">₹360</code>. If FG NRV <code class=\"cs-mono\">450 &ge; 360</code> &rarr; RM @ Cost (<code class=\"cs-mono\">275</code>); if FG NRV <code class=\"cs-mono\">340 &lt; 360</code> &rarr; RM @ <strong>Replacement Cost</strong> (<code class=\"cs-mono\">180</code>)."
          },
          {
            "adj": "Item-by-Item Write-Down + \"NRV\" Wording Trap",
            "q": "Q.17",
            "pg": "pg 5.8",
            "noteHtml": "Defective coats: write down <code class=\"cs-mono\">2,200 &rarr; 2,000</code> (<code class=\"cs-mono\">&minus;20,000</code>). <span class=\"cs-trap\">Trap:</span> Shirts' <strong>NRV</strong> is already given as <code class=\"cs-mono\">55,000</code> (above Cost <code class=\"cs-mono\">50,000</code>) &rarr; do <strong>NOT</strong> deduct 10% commission again!"
          },
          {
            "adj": "3-Stage Valuation (RM + WIP + FG) + Brokerage",
            "q": "Q.18",
            "pg": "pg 5.8–5.9",
            "noteHtml": "FG NRV = <code class=\"cs-mono\">280 &minus; 5% brokerage = 266</code> (&lt; Cost <code class=\"cs-mono\">295</code>) &rArr; triggers RM @ Replacement (<code class=\"cs-mono\">80</code>), WIP @ lower of Cost (<code class=\"cs-mono\">245</code>) or NRV (<code class=\"cs-mono\">266 &minus; 50 = 216</code>), FG @ <code class=\"cs-mono\">266</code>. Total = <strong>₹3,71,200</strong>."
          }
        ]
      },
      {
        "group": "C. Joint Products, By-Products & Excluded Storage Costs",
        "rows": [
          {
            "adj": "Joint Products + By-Product NRV + Godown Rent",
            "q": "Q.25 (5.12), Q.26",
            "pg": "pg 5.14",
            "noteHtml": "Deduct By-Product NRV (<code class=\"cs-mono\">SP &minus; sep. proc &minus; packing = 1,09,000</code>; <span class=\"cs-trap\">ignore</span> \"profit of 8,000\" distractor!) &amp; Scrap (<code class=\"cs-mono\">5,000</code>) from Joint Cost &rarr; split on Output Sales Value. In Q.26, <span class=\"cs-trap\">exclude</span> FG godown rent (<code class=\"cs-mono\">15,000</code>) from FOH!"
          }
        ]
      },
      {
        "group": "★ New from RTP Sep'26",
        "rows": [
          {
            "adj": "Custom Inventory vs Sundry Debtors",
            "q": "RTP Sep'26 Q. 8",
            "pg": "",
            "noteHtml": "Custom inventory for a winding-up customer: <strong>AS 2 covers WIP + FG (<code class=\"cs-mono\">₹140L</code>) only</strong> — <span class=\"cs-trap\">exclude Sundry Debtors (<code class=\"cs-mono\">₹65L</code>)</span> (assess debtors for doubtful debts separately)."
          }
        ]
      }
    ]
  },
  {
    "id": "ac-as22-cheatsheet",
    "subject": "accounts",
    "chapter": "AS-22",
    "label": "AS-22",
    "tone": "yellow",
    "title": "AS 22 — Accounting for Taxes on Income (Yellow · 30m)",
    "subtitle": "CA Aakash Kandoi Ed. 4 LDR · Exam-trap matrix",
    "cheatSheet": [
      {
        "group": "AS 22 — Accounting for Taxes on Income (Yellow · 30m)",
        "rows": [
          {
            "adj": "POCM vs Completed Contract",
            "q": "Q. 3",
            "pg": "pg 21.1",
            "noteHtml": "Assume revenue = taxable profit. DTL bal: <strong>₹1.2L → ₹0.6L → NIL</strong>. Total Tax = Current + DT (<strong>₹10.2L / ₹15L / ₹19.5L</strong> = 30% of Acct Income)."
          },
          {
            "adj": "Offsetting Depn TDs + BS Disclosure",
            "q": "Q. 5",
            "pg": "pg 21.2",
            "noteHtml": "Old asset (Book 2.8L &gt; Tax 1.9L) = <span class=\"cs-trap\">Reversal of DTL ₹36k</span>; New machine 100% tax depn = Creation of DTL ₹36k → Net DT <strong>NIL</strong>, Current Tax <strong>₹1.32L</strong>. Show separately + BS disclosure (distinct from current tax)."
          },
          {
            "adj": "Opening DTL/DTA + 4-Item Movement",
            "q": "Q. 7",
            "pg": "pg 21.4",
            "noteHtml": "Book depn &gt; Tax depn (no additions) = <span class=\"cs-trap\">Reversal of DTL</span> (not DTA creation!): <strong>₹11.2L</strong>. Sec 35D (1/10th) &amp; prior disallowance reverse DTA (<strong>₹2.8L + ₹5.6L</strong>). Repairs 100% tax-allowed creates DTL (<strong>₹28L</strong>). Cl. DTL <strong>₹44.8L</strong>, DTA <strong>₹5.6L</strong>."
          },
          {
            "adj": "DTA Prudence (Venture Capital)",
            "q": "Q. 11",
            "pg": "pg 21.6",
            "noteHtml": "Capital gain ₹4 Cr taxed @ 20% (Acct Income Nil) creates TD, <span class=\"cs-trap\">but NO DTA (₹0.8 Cr)</span> because remaining startups are winding up (fails reasonable certainty). Book only Current Tax <strong>₹0.8 Cr</strong>."
          },
          {
            "adj": "Tax Rate Change + Journal Entries",
            "q": "Q. 12",
            "pg": "pg 21.7",
            "noteHtml": "Remeasure <span class=\"cs-trap\">closing accumulated TD</span> at substantively enacted rate (40%/35%/38%): Cl. DTL <strong>₹40k → ₹17.5k → 0</strong>; P&amp;L Dr/(Cr) = <strong>+40k / (22.5k) / (17.5k)</strong>."
          },
          {
            "adj": "MAT + Deferred Tax",
            "q": "Q. 13",
            "pg": "pg 21.9",
            "noteHtml": "Compute DTL at <span class=\"cs-trap\">normal tax rate (20%)</span>, never MAT rate: DTL = <strong>₹1,08,000</strong>. P&amp;L Tax = Current (12k) + DTL (1,08k) + Excess MAT over normal tax (14,250) = <strong>₹1,34,250</strong>."
          },
          {
            "adj": "50%/50% Tax Depn (Y1 & Y2)",
            "q": "Q. 18",
            "pg": "pg 21.10",
            "noteHtml": "Tax depn 10L/10L/0/0 vs SLM 5L/yr → DT: <strong>+1.5L / +1.5L / (1.5L) / (1.5L)</strong>; Total Tax = <strong>3.9L / 5.1L / 6.0L / 7.5L</strong>."
          }
        ]
      }
    ],
    "footnote": "Skip on sight (pure duplicate): AS 22 Q. 2 (covered in Q. 3)."
  },
  {
    "id": "ac-as29-cheatsheet",
    "subject": "accounts",
    "chapter": "AS-29",
    "label": "AS-29",
    "tone": "yellow",
    "title": "AS 29 — Provisions, Contingent Liabilities & Assets (Yellow · 45m)",
    "subtitle": "CA Aakash Kandoi Ed. 4 LDR · Exam-trap matrix",
    "cheatSheet": [
      {
        "group": "AS 29 — Provisions, Contingent Liabilities & Assets (Yellow · 45m)",
        "rows": [
          {
            "adj": "20 Lawsuits (Expected Value CL)",
            "q": "Q. 1",
            "pg": "pg 28.1",
            "noteHtml": "Win probability = 50% (loss not &gt;50% probable) → <span class=\"cs-trap\">No provision</span>. Disclose Contingent Liability at <span class=\"cs-trap\">expected loss</span> (not max loss): 10×₹68k + 5×₹72k = <strong>₹10,40,000</strong>."
          },
          {
            "adj": "Paid Under Protest + Retro Wage Hike",
            "q": "Q. 2",
            "pg": "pg 28.1",
            "noteHtml": "Unappealed tax (<strong>₹0.66 Cr</strong>) = Provide; appealed (<strong>₹2.10 Cr</strong>) = Loans &amp; Advances + CL. May agreement with retro hike from June X1 = Provide 10-month arrears in FY X1-X2."
          },
          {
            "adj": "Unfulfilled Contract Compensation",
            "q": "Q. 4",
            "pg": "pg 28.2",
            "noteHtml": "Provide <span class=\"cs-trap\">full ₹1.50 Cr</span> compensation, NOT excess over expected profit (₹0.50 Cr), because goods weren't manufactured and no profit accrued."
          },
          {
            "adj": "2-Yr Warranty (Incremental P&L)",
            "q": "Q. 11",
            "pg": "pg 28.5",
            "noteHtml": "Check <span class=\"cs-trap\">remaining</span> warranty on each BS date (&lt;1 yr 3%, &gt;1 yr 4%); drop expired Jan'19 invoice. Prov: <strong>₹6,600</strong> (2020) → <strong>₹13,050</strong> (2021); P&amp;L debit = <strong>₹6,450</strong>."
          },
          {
            "adj": "NPO 5% Unforeseen Contingency",
            "q": "Q. 12",
            "pg": "pg 28.6",
            "noteHtml": "Future stampede/calamity = no past obligating event → <span class=\"cs-trap\">No provision</span>; reclassify existing balance as a <span class=\"cs-trap\">Reserve</span>."
          },
          {
            "adj": "4-in-1 Triggers (Delay / Law / Warranty)",
            "q": "Q. 16",
            "pg": "pg 28.8",
            "noteHtml": "(i) Delivery due 30 Apr (no delay on 31 Mar) = <span class=\"cs-trap\">No prov</span>; (ii) Likely litigation loss = <strong>₹3L</strong>; (iii) Future upgrade deadline 31.3.23 = <span class=\"cs-trap\">No prov</span>; (iv) Warranty = 5 Cr×1%×10% = <strong>₹50,000</strong>."
          },
          {
            "adj": "Unlimited Right of Return",
            "q": "Q. 18",
            "pg": "pg 28.10",
            "noteHtml": "Apply return % to <span class=\"cs-trap\">cumulative</span> sales backwards (Mar 60L×6%, Feb 108L×7%, Jan 144L×8% = <strong>₹22.68L</strong>), then × <span class=\"cs-trap\">20% GP</span> = <strong>₹4.536L</strong> prov. Book full <strong>₹400L</strong> revenue."
          },
          {
            "adj": "BS Approval Cut-off + Counter-Claim",
            "q": "Q. 21",
            "pg": "pg 28.11",
            "noteHtml": "Provide <strong>₹5.20 Cr</strong> (ignore 15 May revision after 26 Apr approval). <span class=\"cs-trap\">Do NOT book ₹3.60 Cr</span> counter-claim (\"very high\" ≠ virtual certainty → Contingent Asset)."
          },
          {
            "adj": "Onerous Lease + Lawyer Fee + Insurance",
            "q": "Q. 23",
            "pg": "pg 28.13",
            "noteHtml": "(i) Onerous lease = lower of cancel (<strong>₹4.8L</strong>) vs sub-let net (<strong>₹4.2L</strong>) = <strong>₹4.20L</strong>; (ii) Penalty 75% unlikely = CL, but <span class=\"cs-trap\">provide unpaid 50% lawyer fee</span> (<strong>₹1L</strong>); (iii) Insurance <strong>₹27L</strong> separate asset, loss <strong>₹3L</strong>, dealer comp <strong>₹4.5L</strong>."
          }
        ]
      }
    ],
    "footnote": "Skip on sight (pure duplicate): AS 29 Q. 9 (absorbed verbatim into Q. 23 part iii)."
  },
  {
    "id": "ac-as19-cheatsheet",
    "subject": "accounts",
    "chapter": "AS-19",
    "label": "AS-19",
    "tone": "yellow",
    "title": "AS 19 — Leases (Yellow Tier · 7 LDR Qs)",
    "subtitle": "CA Aakash Kandoi Ed. 4 LDR · Write: Q. 7 · WN-Only: Q. 10, Q. 12 · Audit: Q. 4, 6, 11, 17",
    "cheatSheet": [
      {
        "group": "A. Lessee & Lessor Finance Lease Accounting",
        "rows": [
          {
            "adj": "Lessee: Lower of FV or PV(MLP)",
            "q": "Q. 4",
            "pg": "pg 18.2–3",
            "noteHtml": "Lessee MLP = Annual rentals + <strong>GRV by lessee (₹70k)</strong>. <span class=\"cs-trap\">Trap:</span> Ignore lessor's lower expected RV (₹25k). PV @ 10% = ₹11,56,960 vs FV ₹11,50,000 → recognise asset &amp; liability at <strong>LOWER = ₹11,50,000</strong>."
          },
          {
            "adj": "Lessor: Reverse Annual Rent, Classification & UFI",
            "q": "Q. 6, 7",
            "pg": "pg 18.4–5",
            "noteHtml": "Step 1: <code class=\"cs-mono\">PV(MLP) = Cost − PV(URV)</code>. Step 2: <code class=\"cs-mono\">Annual Rent = PV(MLP) ÷ PVAF</code> (Q.7: ₹9,24,870 ÷ 2.4868 = <strong>₹3,71,911.70</strong>). Step 3: Check <code class=\"cs-mono\">PV(MLP)/FV</code> (92.48% → Finance Lease). Step 4: <strong>UFI = Gross Inv (Total MLP + URV) − Net Inv (Cost)</strong> = <strong>₹2,15,735</strong> (Q.6: ₹3,64,000.50)."
          },
          {
            "adj": "Interest Rate Implicit in Lease (IRR)",
            "q": "Q. 10",
            "pg": "pg 18.7",
            "noteHtml": "Discount <strong>MLP + GRV + URV</strong> at 2 trial rates bracketing FV (₹2L): 10% → ₹2,14,340; 14% → ₹1,92,360. Interpolate: <code class=\"cs-mono\">10% + [(2,14,340 − 2,00,000) / (2,14,340 − 1,92,360)] × 4%</code> = <strong>12.6%</strong>."
          }
        ]
      },
      {
        "group": "B. Operating Lease & Sale and Leaseback",
        "rows": [
          {
            "adj": "Operating Lease (Lessor — Output Basis)",
            "q": "Q. 11",
            "pg": "pg 18.7–8",
            "noteHtml": "Total rent = <code class=\"cs-mono\">130% × ₹1.5L × (3-yr output 1.5L / 5-yr output 3.0L)</code> = ₹97,500 (cash ₹32,500/yr). <span class=\"cs-trap\">Trap:</span> Recognise P&amp;L income in output ratio <strong>40:50:60</strong> (₹26k, ₹32.5k, ₹39k), NOT SLM; depn in 40:50:60:80:70 (₹20k, ₹25k, ₹30k)."
          },
          {
            "adj": "Sale & Leaseback — Operating Lease (6 Cases)",
            "q": "Q. 12",
            "pg": "pg 18.8–9",
            "noteHtml": "WDV ₹40L: (a/b) <strong>SP = FV or SP &lt; FV (profit)</strong> → immediate P&amp;L; (c) <strong>SP &lt; FV (loss)</strong> → immediate P&amp;L unless compensated by below-market future rent (then defer); (d/e) <strong>SP &gt; FV</strong> → profit up to FV (FV−WDV) immediate, <strong>defer SP−FV</strong>; (f) <span class=\"cs-trap\">FV &lt; WDV (FV 35, SP 39):</span> immediate loss <strong>WDV−FV (₹5L)</strong> + defer <strong>SP−FV (₹4L)</strong>."
          },
          {
            "adj": "Sale & Leaseback — Finance Lease",
            "q": "Q. 17",
            "pg": "pg 18.11",
            "noteHtml": "8-yr lease = economic life → Finance Lease. Profit = SP ₹8,52,800 − WDV ₹1,80,000 = ₹6,72,800 → <span class=\"cs-trap\">never book in Yr 1</span>; defer &amp; amortise in depn ratio (₹84,100/yr). Depn = ₹1,06,600/yr → <strong>Net P&amp;L debit = ₹22,500/yr</strong> for 8 yrs."
          }
        ]
      }
    ]
  },
  {
    "id": "ac-as20-cheatsheet",
    "subject": "accounts",
    "chapter": "AS-20",
    "label": "AS-20",
    "tone": "yellow",
    "title": "AS 20 — Earnings Per Share (Yellow Tier · 8 LDR Qs)",
    "subtitle": "CA Aakash Kandoi Ed. 4 LDR · Write: Q. 22 · WN-Only: Q. 11.1, Q. 16 · Audit: Q. 4, 6, 9, 14, 17",
    "cheatSheet": [
      {
        "group": "A. Basic EPS — Partly Paid, Bonus & Reverse Opening Shares",
        "rows": [
          {
            "adj": "Partly Paid Shares & Calls-in-Arrears",
            "q": "Q. 4, 16",
            "pg": "pg 19.2, 19.10",
            "noteHtml": "Weight partly paid shares by <code class=\"cs-mono\">(Paid-up ÷ Face Value) × months/12</code>; arrears stay at old paid-up fraction (Q.4: 4,57,500 sh → Basic ₹4.80; Q.16: 46,000 sh). <span class=\"cs-trap\">Check wording:</span> Q.4 NP is already <em>after</em> pref div; Q.16 deducts ₹1.60L pref div from ₹3.44L PAT."
          },
          {
            "adj": "Bonus Issue + Fresh Full-MV Issue Same Day",
            "q": "Q. 6",
            "pg": "pg 19.2–3",
            "noteHtml": "Bonus (1:2 on 1.1.X2) has <strong>no consideration</strong> → weight <strong>12/12</strong> + restate PY EPS (<code class=\"cs-mono\">62.30 × 10L / 15L = ₹41.53</code>). Fresh 2L issue at full MV brings resources → weight only <strong>3/12</strong> (no PY restatement) → CY Basic = <strong>₹5.29</strong>."
          },
          {
            "adj": "Reverse-Working Opening Shares (Closing Given)",
            "q": "Q. 22",
            "pg": "pg 19.13–14",
            "noteHtml": "Closing 8L (31.3.24) − New 2L (1.1.24) = 6L post-bonus. Since Bonus was 1:5, Bonus = <code class=\"cs-mono\">6L × 1/(1+5) = 1L</code> → Opening = <strong>5L</strong>! WANES = <code class=\"cs-mono\">5L + 1L + (2L×3/12)</code> = <strong>6,50,000</strong> → Basic = <strong>₹4.80</strong>."
          }
        ]
      },
      {
        "group": "B. Rights Issue (TERP, Adjustment Factor & Restatement)",
        "rows": [
          {
            "adj": "Rights Issue + PBT vs. PAT Trap",
            "q": "Q. 9, 11.1",
            "pg": "pg 19.4, 19.7",
            "noteHtml": "<span class=\"cs-trap\">Q.11.1 Trap:</span> PBT given → deduct 20% tax first (PAT ₹20L, ₹26L). <code class=\"cs-mono\">TERP = (Pre-sh×Cum-FV + Rights×Price) ÷ Total sh</code>; <code class=\"cs-mono\">AF = Cum-FV ÷ TERP</code>. Multiply pre-rights period by AF &amp; restate PY EPS. Watch Calendar Year (Q.9: 3/12 &amp; 9/12, AF 1.04) vs FY (Q.11.1: AF 1.029, PY ₹1.62, CY ₹1.91)."
          }
        ]
      },
      {
        "group": "C. Diluted EPS & Anti-Dilutive Test",
        "rows": [
          {
            "adj": "Options (Free Shares) + Convertible Debentures",
            "q": "Q. 14, 16, 22",
            "pg": "pg 19.9–14",
            "noteHtml": "<strong>Options:</strong> Free shares = <code class=\"cs-mono\">Options − (Options × Exercise Price ÷ Avg FV)</code> (Q.22: 80k − 64k = 16k; ₹0 earnings impact). <strong>Conv. Deb:</strong> Add back <code class=\"cs-mono\">Interest × (1 − Tax Rate)</code> to numerator &amp; converted shares to denominator (Q.16: Diluted ₹3.53; Q.22: Diluted <strong>₹4.29</strong>)."
          },
          {
            "adj": "Anti-Dilutive Test (Standalone Loss vs. Group Profit)",
            "q": "Q. 17",
            "pg": "pg 19.11",
            "noteHtml": "Test dilution strictly on <strong>profit/loss from continuing operations</strong>. Consolidated Profit ₹40L → Basic ₹8, Diluted ₹6.66 (Dilutive). Standalone Loss ₹(2 Cr) → adding 1L free options cuts loss/sh from ₹(40) to ₹(33.33) → <span class=\"cs-trap\">Anti-dilutive! Report Diluted = ₹(40)</span>."
          }
        ]
      },
      {
        "group": "★ New from RTP Sep'26",
        "rows": [
          {
            "adj": "Vested Unexercised ESOPs",
            "q": "RTP Sep'26 Q. 18",
            "pg": "",
            "noteHtml": "<strong>Vested, unexercised ESOPs</strong> stay out of Basic EPS (<strong>Diluted only</strong>)."
          }
        ]
      }
    ]
  },
  {
    "id": "ac-buyback-cheatsheet",
    "subject": "accounts",
    "chapter": "Buy Back",
    "label": "Buy Back",
    "tone": "yellow",
    "title": "Ch. 32 · Buy Back of Securities (Sec. 68–70)",
    "subtitle": "CA Aakash Kandoi Ed. 4 LDR · Jan 2027 Sprint",
    "cheatSheet": [
      {
        "group": "Ch. 32 · Buy Back of Securities (Sec. 68–70)",
        "rows": [
          {
            "adj": "Free Reserves filter (Sec. 68 vs. 69)",
            "q": "Q. 8, 14, 16",
            "pg": "",
            "noteHtml": "<strong>Sec Prem</strong> = Free Reserve for Sec 68 tests (Resources &amp; DE), <strong>NOT</strong> for CRR (except old Q. 8 alt). Exclude Cap Res, Reval Res, Statutory/Infra Dev Res, Div Eq Fund, CRR."
          },
          {
            "adj": "Current Liabilities in Debt",
            "q": "Q. 12, 16",
            "pg": "",
            "noteHtml": "ICAI includes CL in Debt in Q. 12 (₹45.25L) and shows <strong>both</strong> options in Q. 16. Write a 1-line note on your assumption."
          },
          {
            "adj": "Fresh Debs vs. Pref Shares for CRR",
            "q": "Q. 7, 8",
            "pg": "",
            "noteHtml": "<strong>Debentures NEVER reduce CRR</strong> (excluded from specified securities). Only fresh <strong>Preference Shares</strong> reduce CRR; Sec Prem on debs can still absorb BB premium."
          },
          {
            "adj": "Chronological Pref Redemption",
            "q": "Q. 16",
            "pg": "pg 32.28",
            "noteHtml": "1 Apr Pref Red (₹240L + ₹24L prem) runs <strong>before</strong> 2 Apr BB tests: deduct ₹240L CRR + ₹24L prem from Free Reserves (→ ₹561L) &amp; exclude Pref from Paid-up Cap (₹780L)."
          },
          {
            "adj": "Sec. 133 Pref Prem & ESOP Sec Prem",
            "q": "Q. 5, 16",
            "pg": "",
            "noteHtml": "<strong>Q. 16:</strong> Sec 133 company writes off Pref Red Prem from GR/P&amp;L (not Sec Prem). <strong>Q. 5:</strong> ESOP O/S (₹5L in CL) creates ₹10L new Sec Prem that absorbs ₹2L Pref Prem."
          },
          {
            "adj": "Own Debs cancel & Post-BB Bonus",
            "q": "Q. 5, 8, 16",
            "pg": "",
            "noteHtml": "Own Deb cancellation profit → <strong>Capital Reserve</strong> (not P&amp;L). Bonus ratio applies strictly to <strong>post-BB shares</strong> (<code class=\"cs-mono\">Opening − Bought Back</code>), funded from CRR."
          },
          {
            "adj": "BB expenses & Min GR floor",
            "q": "Q. 7, 8",
            "pg": "",
            "noteHtml": "BB expenses (₹2k) &amp; investment loss → <strong>P&amp;L</strong>. Respect minimum GR balance (Q. 7: keep ₹20k; Q. 8: keep ₹2L) before tapping GR for CRR."
          }
        ]
      }
    ],
    "footnote": "Debt-Equity Test Shortcut (Skips Simultaneous Equations) — Max Shares = [Present Equity − (Total Debt ÷ 2)] ÷ (Buy-back Price + Face Value) · Works when BB is out of Free Reserves & CRR is created."
  },
  {
    "id": "ac-branch-cheatsheet",
    "subject": "accounts",
    "chapter": "Branch",
    "label": "Branch",
    "tone": "yellow",
    "title": "Branch Accounts (Yellow Tier — 18 LDR Qs)",
    "subtitle": "CA Aakash Kandoi Ed. 4 LDR · Jan 2027 Sprint",
    "cheatSheet": [
      {
        "group": "A. Dependent Branches — Debtors Method",
        "rows": [
          {
            "adj": "Direct Purchases & Cash in Transit",
            "q": "Q.1",
            "pg": "pg 34.1",
            "noteHtml": "Direct purchases paid by HO &rarr; Dr Branch A/c (<code class=\"cs-mono\">To Creditors</code>). <span class=\"cs-trap\">Trap:</span> Add Cash in Transit (<code class=\"cs-mono\">5,000</code>) to BOTH Remittances Cr &amp; Debtors Collection formula (<code class=\"cs-mono\">1,65,000+5,000&minus;45,000=1,25,000</code>)."
          },
          {
            "adj": "Op. Stock @ Cost + Goods in Transit (Debtors @ IP)",
            "q": "Q.3",
            "pg": "pg 34.5",
            "noteHtml": "Convert Op. Stock given at Cost (<code class=\"cs-mono\">25,000</code>) to IP (<code class=\"cs-mono\">30,000</code>) &amp; Cr Op. Stock Reserve (<code class=\"cs-mono\">5,000</code>). Cl. Stock = Branch Stock + Transit (<code class=\"cs-mono\">28,000+20,000=48,000</code>); Stock Reserve on full <strong>48,000</strong>."
          },
          {
            "adj": "Dual Manager Commissions + Depn Base",
            "q": "Q.5",
            "pg": "pg 34.6–34.8",
            "noteHtml": "Branch Mgr: <code class=\"cs-mono\">10/110</code> of Branch Profit (<code class=\"cs-mono\">5,303</code>). Gen. Mgr: <code class=\"cs-mono\">10/110</code> of <strong>overall</strong> profit (HO GP + Branch Net Profit <code class=\"cs-mono\">53,032</code> &minus; HO Exp/Depn). <span class=\"cs-trap\">Trap:</span> P&amp;M Cl. Bal is already post-depn &rarr; compute 15% on Op + Addition."
          },
          {
            "adj": "Stock Deficiency Deduction from Commission",
            "q": "Q.7",
            "pg": "pg 34.9–34.10",
            "noteHtml": "GP 25% on SP = <code class=\"cs-mono\">1/3</code> on Cost. Branch Stock A/c b.f. = Deficiency at SP (<code class=\"cs-mono\">1,280</code>). <span class=\"cs-trap\">Trap:</span> Deduct 25% of <strong>COST</strong> of deficiency (<code class=\"cs-mono\">25% &times; 75% &times; 1,280 = 240</code>), NOT 25% of SP!"
          },
          {
            "adj": "Fire Insurance Claim, Direct Remittance & Prepaid Ins.",
            "q": "Q.8",
            "pg": "pg 34.10–34.12",
            "noteHtml": "Cr Branch A/c with Insurance Claim (<code class=\"cs-mono\">1,000</code>) &amp; Direct Debtor Remittance to HO (<code class=\"cs-mono\">2,000</code>); <span class=\"cs-trap\">do NOT</span> debit fire loss separately (closing stock already reduced). Closing Prepaid Ins. = <code class=\"cs-mono\">3/12 &times; 600 = 150</code>."
          },
          {
            "adj": "5-Memo Debtors Sum + Mid-Year Asset + O/S Exp",
            "q": "Q.16",
            "pg": "pg 34.21–34.23",
            "noteHtml": "Retained cash <code class=\"cs-mono\">10</code> &rarr; Memo Cash gives Remittance (<code class=\"cs-mono\">11,700</code>). Customer Returns (<code class=\"cs-mono\">102</code>) go on Dr of Memo Stock. New Furniture (<code class=\"cs-mono\">100</code>) on 1 Jan &rarr; 3-month WDV depn. Closing O/S Exp (<code class=\"cs-mono\">6</code>) on Dr of Branch A/c."
          }
        ]
      },
      {
        "group": "B. Dependent Branches — Stock & Debtors Method & Wholesale Branch",
        "rows": [
          {
            "adj": "Surplus over IP & Branch Cash Exp (S&D Method)",
            "q": "Q.9",
            "pg": "pg 34.12–34.13",
            "noteHtml": "Dr b.f. in Branch Stock A/c (<code class=\"cs-mono\">2,000</code>) = Excess of Sale over IP &rarr; Cr Branch Adj. A/c. Back-calc Collections (<code class=\"cs-mono\">1,71,000</code>) in Debtors A/c &rarr; plug into Cash A/c to get Branch Exp met by branch (<code class=\"cs-mono\">10,000</code>)."
          },
          {
            "adj": "Normal vs. Abnormal Loss (Pilferage) in S&D",
            "q": "Q.12",
            "pg": "pg 34.16–34.17",
            "noteHtml": "<strong>Normal Loss</strong> (<code class=\"cs-mono\">36,000</code> IP): 100% to Branch Adj. A/c. <strong>Abnormal Loss</strong> (<code class=\"cs-mono\">24,000</code> IP): split &rarr; Loading (<code class=\"cs-mono\">6,000</code>) to Branch Adj., Cost (<code class=\"cs-mono\">18,000</code>) to Branch P&amp;L. Transit (<code class=\"cs-mono\">48,000</code>) gets Cl. Stock Reserve."
          },
          {
            "adj": "Dual Selling Price (List Price vs. IP)",
            "q": "Q.14",
            "pg": "pg 34.19–34.20",
            "noteHtml": "List = Cost+100% (<code class=\"cs-mono\">200</code>); IP = 20% off List (<code class=\"cs-mono\">160</code> &rArr; Loading <code class=\"cs-mono\">60/160</code>). Credit Sales @ List (<code class=\"cs-mono\">1,00,000</code>) create Surplus = <code class=\"cs-mono\">1,00,000 &times; 40/200 = 20,000</code> (Dr Stock, Cr Adj.) before finding Shortage (<code class=\"cs-mono\">400</code>)."
          },
          {
            "adj": "Dishonoured Cheques in Debtors A/c",
            "q": "Q.16.1",
            "pg": "pg 34.23–34.24",
            "noteHtml": "Debit dishonoured cheques (<code class=\"cs-mono\">80,000</code>) to Branch Debtors A/c (<code class=\"cs-mono\">To Bank</code>) &rarr; <span class=\"cs-trap\">Trap:</span> this <strong>reduces</strong> the back-calculated Credit Sales balancing figure (<code class=\"cs-mono\">39,00,000</code>)."
          },
          {
            "adj": "Wholesale Branch (Back-Calc Retail Sales & Fire Loss)",
            "q": "Q.19",
            "pg": "pg 34.26–34.27",
            "noteHtml": "Cost <code class=\"cs-mono\">100</code> &rarr; WP <code class=\"cs-mono\">125</code> &rarr; RP <code class=\"cs-mono\">150</code>. Outlet GP = <code class=\"cs-mono\">25/150</code> of Sales &rArr; Sales = <code class=\"cs-mono\">60,000 &times; 150/25 = 3,60,000</code>. Outlet Stock A/c b.f. = Fire Loss (<code class=\"cs-mono\">18,000</code> &rarr; Outlet P&amp;L). Stock Reserve @ <code class=\"cs-mono\">25/125</code>."
          }
        ]
      },
      {
        "group": "C. Independent Branches & Inter-Branch Transactions",
        "rows": [
          {
            "adj": "Independent Columnar FS + Transit in Recipient Books",
            "q": "Q.26",
            "pg": "pg 34.33–34.35",
            "noteHtml": "Adjust Cash in Transit (<code class=\"cs-mono\">1,500</code>) in HO books &amp; Goods in Transit (<code class=\"cs-mono\">1,500</code>) in Branch books. Derive HO Cl. Stock (<code class=\"cs-mono\">15,000</code>) via Factory Cost less COGS (<code class=\"cs-mono\">70%</code>) less Goods Sent @ Cost (<code class=\"cs-mono\">46,000&times;100/115</code>). Charge net Stock Reserve (<code class=\"cs-mono\">47</code>)."
          },
          {
            "adj": "Independent Branch Reconciliation (No Full FS)",
            "q": "Q.27",
            "pg": "pg 34.35–34.36",
            "noteHtml": "HO books: record Cash in Transit (<code class=\"cs-mono\">3,500</code>). Branch books: record Goods in Transit (<code class=\"cs-mono\">3,641</code>), Lorry (<code class=\"cs-mono\">2,500</code>), Debtor Direct Remittance (<code class=\"cs-mono\">750</code>). Both inter-office A/cs reconcile to <strong>₹28,036</strong>. Stock Reserve includes transit."
          },
          {
            "adj": "Inter-Branch Single Consolidated JE",
            "q": "Q.29",
            "pg": "pg 34.37–34.38",
            "noteHtml": "Rule: <strong>Dr Receiver Branch, Cr Giver Branch</strong>. <span class=\"cs-trap\">Trap:</span> Branch <em>sending acceptance (BP)</em> is Credited; branch receiving acceptance (BR) is Debited. Net each branch column into 1 JE."
          }
        ]
      },
      {
        "group": "D. Foreign Branches (AS 11 — Integral vs. Non-Integral)",
        "rows": [
          {
            "adj": "Foreign Branch — IFO Rates & Mgr Commission",
            "q": "Q.38",
            "pg": "pg 34.49–34.51",
            "noteHtml": "<strong>IFO (AS 11):</strong> FA/Depn @ Historical (<code class=\"cs-mono\">40</code>); Op. Stock @ Op (<code class=\"cs-mono\">46</code>); Inc/Exp @ Avg (<code class=\"cs-mono\">47</code>); Monetary &amp; Cl. Stock @ Closing (<code class=\"cs-mono\">48</code>); Goods/HO A/c @ Actual INR. Exch. Diff (<code class=\"cs-mono\">47,000</code>) &rarr; <strong>P&amp;L</strong>. Comm (<code class=\"cs-mono\">$470</code>) @ <strong>Closing</strong> (<code class=\"cs-mono\">48</code>)."
          },
          {
            "adj": "Foreign IFO + Local Closing Stock (Zero Cl. Reserve)",
            "q": "Q.39",
            "pg": "pg 34.51–34.53",
            "noteHtml": "Translate Depn Reserve @ PPE Historical Rate (<code class=\"cs-mono\">46</code>). Branch Cl. Stock is 100% local purchases &rarr; <strong>Nil</strong> Cl. Stock Reserve, <span class=\"cs-trap\">but MUST reverse</span> Op. Stock Reserve (<code class=\"cs-mono\">4</code>) to P&amp;L Cr!"
          },
          {
            "adj": "Foreign Branch — NIFO Rates & FCTR",
            "q": "Q.41",
            "pg": "pg 34.55–34.57",
            "noteHtml": "<strong>NIFO (AS 11):</strong> <strong>ALL Assets &amp; Liab (incl. PPE &amp; Acc. Depn)</strong> @ Closing Rate (<code class=\"cs-mono\">75</code>); Inc/Exp @ Avg (<code class=\"cs-mono\">72</code>); Op. Stock @ Op (<code class=\"cs-mono\">64</code>). Exch. Gain (<code class=\"cs-mono\">3,75,100</code>) &rarr; <strong>FCTR</strong> (BS), NOT P&amp;L! Asset sold 31/3 at BV <code class=\"cs-mono\">$405</code> &rarr; Receivable @ <code class=\"cs-mono\">75</code>."
          },
          {
            "adj": "Foreign IFO + AS 2 Inventory (INR Cost vs NRV)",
            "q": "Q.43",
            "pg": "pg 34.58–34.59",
            "noteHtml": "Compare <code class=\"cs-mono\">Cost &times; Purchase Rate</code> vs <code class=\"cs-mono\">NRV &times; Closing Rate</code> in <strong>INR</strong>! <span class=\"cs-trap\">Trap (Stock Q):</span> In $, NRV (<code class=\"cs-mono\">1,035</code>) &lt; Cost (<code class=\"cs-mono\">1,065</code>), but in INR Cost (<code class=\"cs-mono\">56,445</code>) &lt; NRV (<code class=\"cs-mono\">60,030</code>) &rarr; value at <strong>₹56,445</strong>!"
          }
        ]
      }
    ]
  },
  {
    "id": "ac-as7-cheatsheet",
    "subject": "accounts",
    "chapter": "AS-7",
    "label": "AS-7",
    "tone": "orange",
    "title": "AS 7 — Construction Contracts",
    "subtitle": "CA Aakash Kandoi Ed. 4 · LDR Exam-Trap Matrix",
    "cheatSheet": [
      {
        "group": "AS 7 — Construction Contracts",
        "rows": [
          {
            "adj": "Contract Revenue Build-Up",
            "q": "Q.3",
            "pg": "pg 8.2",
            "noteHtml": "Fixed ₹5 Cr + Early incentive ₹0.50 + Material esc. (capped 20% = ₹0.40) + Labour esc. (25% &lt; 30% cap = ₹0.30) + Variation ₹1.00 + Claim ₹0.20 = <strong>₹7.40 Cr</strong>."
          },
          {
            "adj": "Foreseeable Loss + Provision",
            "q": "Q.6",
            "pg": "pg 8.3",
            "noteHtml": "Recognize <strong>100% expected loss immediately</strong> (₹97L − ₹85L = ₹12L). At 67% completion, actual loss is ₹8.04L → book <strong>extra Provision ₹3.96L</strong>."
          },
          {
            "adj": "Unused Site Material + Variation",
            "q": "Q.11 (8.6) · [≈ Q.13, Q.22]",
            "pg": "",
            "noteHtml": "<span class=\"cs-trap\">Trap:</span> Exclude standard materials stored at site for next year (₹100L in Q.11; ₹2.5 Cr in Q.13; ₹10 Cr in Q.22) from numerator when computing % completion. Q.11 Profit: <strong>₹247L / ₹493L / ₹260L</strong>."
          },
          {
            "adj": "Architect Cert. / Retention Trap",
            "q": "Q.20",
            "pg": "pg 8.12",
            "noteHtml": "<span class=\"cs-trap\">Trap:</span> Ignore 80% certification &amp; 20% retention for revenue—they are cash terms. Use Cost-to-Cost %: Yr 1 46.24% (<strong>₹9,24,800</strong>), Yr 2 76.95% (<strong>₹6,14,200</strong>), Yr 3 bal. (<strong>₹4,61,000</strong>)."
          },
          {
            "adj": "Cost-Plus Contract with Cost Cap",
            "q": "Q.23",
            "pg": "pg 8.15",
            "noteHtml": "Profit = 25% on cost capped at ₹22 Cr. If actual cost = ₹25 Cr, price caps at ₹22 + ₹5.50 = <strong>₹27.50 Cr</strong> → actual profit drops to <strong>₹2.50 Cr</strong>."
          }
        ]
      },
      {
        "group": "★ New from RTP Jan'27",
        "rows": [
          {
            "adj": "Contract Segmentation",
            "q": "RTP Jan'27 Q. 11(i)",
            "pg": "",
            "noteHtml": "<strong>Contract segmentation:</strong> Separate proposals + separate values/timelines inside one single agreement = treat as <strong>3 separate contracts</strong>."
          }
        ]
      }
    ]
  },
  {
    "id": "ac-as13-cheatsheet",
    "subject": "accounts",
    "chapter": "AS-13",
    "label": "AS-13",
    "tone": "orange",
    "title": "AS 13 — Accounting for Investments (Orange Tier · 11 LDR Qs)",
    "subtitle": "CA Aakash Kandoi Ed. 4 LDR · Write: Q. 31, Q. 26 · WN-Only: Q. 15 · Audit: Q. 8, 14, 19, 21, 23, 27, 32, 34",
    "cheatSheet": [
      {
        "group": "A. Fixed Income Securities (Debentures & Govt. Bonds)",
        "rows": [
          {
            "adj": "Convertible Debentures + Accrued Interest",
            "q": "Q. 31",
            "pg": "pg 13.26–28",
            "noteHtml": "25% deb (FV ₹55k) converted 1 Dec → credit <strong>2m accrued interest (₹733)</strong> to Interest col; transfer Avg Cost <strong>₹59,767</strong> to Equity Shares A/c (value at lower of ₹59,767 &amp; MV ₹75k). Closing Deb: FV ₹1,65,000, Cost <strong>₹1,79,300</strong>, Accrued Int ₹3,300."
          },
          {
            "adj": "FIFO + 1% Brokerage on Ex-Int Price",
            "q": "Q. 15",
            "pg": "pg 13.7–9",
            "noteHtml": "Brokerage is always % of <strong>ex-interest (clean) price</strong> — add on buy, deduct on sell. FIFO closing 950 deb = 800 op + 100 (Jul) + 50 (Jan) = <strong>₹93,514</strong> (&lt; MV ₹94,050); P&amp;L Interest = <strong>₹9,233</strong>."
          },
          {
            "adj": "FIFO + Cum/Ex-Int Mix + Op/Cl Accrued Int",
            "q": "Q. 19, 32",
            "pg": "pg 13.12, 13.28",
            "noteHtml": "Q.19: Track opening accrued int (3m = ₹2,250) in Interest Dr col &amp; closing accrued int (₹1,800) in Interest Cr col; cum-int quote includes accrued int (deduct to get Cost). Q.32: Dual ledgers (8% Bonds bought cum-int 5m = ₹15k + Equity Shares)."
          }
        ]
      },
      {
        "group": "B. Equity Shares (Bonus, Rights & Pre-Acquisition Dividend)",
        "rows": [
          {
            "adj": "2-Year Equity A/c + Pre-Acq Div + Rights",
            "q": "Q. 21, 26",
            "pg": "pg 13.14, 13.21",
            "noteHtml": "Dividend pertaining to pre-purchase FY on newly acquired shares → <strong>credit Cost col</strong> (Q.26: ₹3,000; Q.21: ₹10,000); on opening shares → P&amp;L; NIL on bonus shares. Sale of rights entitlement → <strong>direct to P&amp;L</strong> (not Investment A/c). Q.26 Closing: 3,100 sh = <strong>₹36,812.50</strong>."
          },
          {
            "adj": "Sale Before Bonus + 2-Instalment Rights",
            "q": "Q. 27, 23",
            "pg": "pg 13.22, 13.17",
            "noteHtml": "Q.27: Deduct May sale (8k) before computing bonus (1:4 on 32k) &amp; rights (1:5 on 32k); debit Cost col separately on each instalment date (75p Jul + 75p Sep); interim div excludes bonus/rights. Q.23: Add 2% brokerage + 0.5% stamp duty on buy; deduct 2% on bonus sale."
          },
          {
            "adj": "Cum-Right Purchase Exception (Para 13)",
            "q": "Q. 34",
            "pg": "pg 13.29–30",
            "noteHtml": "<span class=\"cs-trap\">Classic Trap:</span> Shares acquired <strong>cum-right</strong> &amp; ex-right MV drops below cost (drop ₹3,400). Apply rights sale proceeds (₹4,000) first to <strong>reduce Investment Cost (₹3,400)</strong> in Cost col; credit only balance <strong>₹600</strong> to P&amp;L."
          }
        ]
      },
      {
        "group": "C. Reclassification & Long-Term Valuation",
        "rows": [
          {
            "adj": "Reclassification & Strategic Premium",
            "q": "Q. 8, 14",
            "pg": "pg 13.4, 13.6",
            "noteHtml": "<strong>LT → Current:</strong> Lower of Cost &amp; Carrying Amt (<span class=\"cs-trap\">ignore Fair Value!</span>). <strong>Current → LT:</strong> Lower of Cost &amp; FV on <em>transfer date</em> (not BS date). Q.14: Strategic premium is part of cost (never separate); diminution other than temporary hits P&amp;L immediately (cannot defer over 5 yrs)."
          }
        ]
      },
      {
        "group": "★ New from RTP Sep'26",
        "rows": [
          {
            "adj": "Investment Property (Cost Model)",
            "q": "RTP Sep'26 Q. 3 (MCQ)",
            "pg": "",
            "noteHtml": "<strong>Investment property</strong> (freehold building let out) is accounted under <strong>AS 13 at cost model</strong> — do <span class=\"cs-trap\">not</span> revalue to market value (<code class=\"cs-mono\">₹17.50L</code>)."
          }
        ]
      }
    ]
  },
  {
    "id": "ac-as28-cheatsheet",
    "subject": "accounts",
    "chapter": "AS-28",
    "label": "AS-28",
    "tone": "orange",
    "title": "AS 28 — Impairment of Assets (Orange · 45m)",
    "subtitle": "CA Aakash Kandoi Ed. 4 LDR · Exam-trap matrix",
    "cheatSheet": [
      {
        "group": "AS 28 — Impairment of Assets (Orange · 45m)",
        "rows": [
          {
            "adj": "VIU + Discounted RV + Revised Depn",
            "q": "Q. 1",
            "pg": "pg 27.1",
            "noteHtml": "Include <span class=\"cs-trap\">PV of Residual Value</span> (1,000×0.497 = 497) in VIU (<strong>₹19,025L</strong>). RA = higher(19,025, 20,000) = <strong>₹20,000L</strong>; Imp = <strong>₹5,375L</strong>; New depn = (20k−1k)/5 = <strong>₹3,800L</strong>."
          },
          {
            "adj": "Revalued Asset + Enhanced Depn Knock-Off",
            "q": "Q. 3",
            "pg": "pg 27.2",
            "noteHtml": "<span class=\"cs-trap\">3× PYQ!</span> Deduct 2 yrs enhanced depn (<strong>₹1.40 Cr</strong>) from Rev Res (2.10 Cr → <strong>₹0.70 Cr</strong>) first. Imp Loss <strong>₹0.91 Cr</strong> = Dr Rev Res <strong>₹0.70 Cr</strong> + Dr P&amp;L <strong>₹0.21 Cr</strong>."
          },
          {
            "adj": "Zero VIU & Negative NSP",
            "q": "Q. 9",
            "pg": "pg 27.5",
            "noteHtml": "Declining NSP (24L) &amp; VIU (24.5L) → Imp <strong>₹35.5L</strong>. If VIU = 0 &amp; disposal cost = 2L (NSP = −2L), RA = higher(0, −2) = <span class=\"cs-trap\">NIL</span> (never negative!) → write off full <strong>₹60L</strong>."
          },
          {
            "adj": "CGU + Goodwill (Bottom-Up vs Top-Down)",
            "q": "Q. 10",
            "pg": "pg 27.6",
            "noteHtml": "Allocable GW: bottom-up on A → <strong>₹10L</strong> (100% to GW). Unallocable GW: bottom-up on A (<strong>0</strong>) + top-down on Z whole → <strong>₹20L</strong> (100% to GW)."
          },
          {
            "adj": "Corporate Assets (Weighted Allocation)",
            "q": "Q. 11",
            "pg": "pg 27.8",
            "noteHtml": "Weight CA by <span class=\"cs-trap\">remaining useful life</span> (1:2:2 → 100:300:400) to allocate HQ Bldg (18.75/56.25/75). Bottom-up Imp: B <strong>42</strong> (12 HQ, 30 B) + C <strong>4</strong> (1 HQ, 3 C) = <strong>₹46L</strong>; Top-down = 0."
          },
          {
            "adj": "Impairment + Reversal Ceiling",
            "q": "Q. 13",
            "pg": "pg 27.10",
            "noteHtml": "2018 Imp <strong>₹613L</strong>: wipe GW first (<strong>400</strong>), then ID (<strong>213</strong> → 2,720). 2020 Reversal capped at <span class=\"cs-trap\">Depreciated Historical Cost</span> (<strong>₹2,400L</strong>) − CA (<strong>₹2,225L</strong>) = <strong>₹175L</strong>. Zero GW reversal (AS 14 5-yr amort)."
          }
        ]
      }
    ]
  },
  {
    "id": "ac-as10-cheatsheet",
    "subject": "accounts",
    "chapter": "AS-10",
    "label": "AS-10",
    "tone": "orange",
    "title": "AS 10 — Property, Plant & Equipment",
    "subtitle": "CA Aakash Kandoi Ed. 4 · LDR Exam-Trap Matrix",
    "cheatSheet": [
      {
        "group": "AS 10 — Property, Plant & Equipment",
        "rows": [
          {
            "adj": "Exchange Lacking Comm. Substance",
            "q": "Q.7",
            "pg": "pg 10.3",
            "noteHtml": "No gain/loss! Measure new Car Y at <strong>BV given up − Cash received</strong> (₹13L − ₹15k = <strong>₹12,85,000</strong>). (With commercial substance → use FV)."
          },
          {
            "adj": "Land + Demolition Net of GST",
            "q": "Q.11",
            "pg": "pg 10.5",
            "noteHtml": "Include stamp duty (7%), legal, title insurance + net demolition. <span class=\"cs-trap\">Trap:</span> Strip 5% GST from ₹63L salvage (<code class=\"cs-mono\">63 × 100/105 = ₹60L</code>) → net demo ₹50L. Total = <strong>₹3,269.25L</strong>."
          },
          {
            "adj": "IGST Credit & Internal Profit",
            "q": "Q.12",
            "pg": "pg 10.5",
            "noteHtml": "Strip recoverable 12% IGST (<code class=\"cs-mono\">× 100/112</code>) and <strong>eliminate 10% internal department profit</strong> on technician salary (₹45k × 3, not ₹49.5k). Total = <strong>₹1,45,00,140</strong>."
          },
          {
            "adj": "Revaluation Surplus on Disposal",
            "q": "Q.17",
            "pg": "pg 10.7",
            "noteHtml": "<span class=\"cs-trap\">Trap:</span> Book disposal loss in P&amp;L (₹75L / ₹145L), and transfer entire <strong>₹1 Cr Revaluation Surplus directly to Retained Earnings</strong>—never offset against P&amp;L loss."
          },
          {
            "adj": "Component + Replace + Revalue + Sell",
            "q": "Q.18",
            "pg": "pg 10.8",
            "noteHtml": "Capitalize PV dismantling (₹30k); exclude deferred interest &amp; pre-op loss. Split Motors (1/6) vs. Plant (5/6). On replacement, derecognize old Motors BV (₹1,87,778). Revalue Plant excl. new Motors (₹25L − ₹6L). On Yr 8 sale, allocate proceeds by BV ratio."
          },
          {
            "adj": "Unknown Old Component Cost",
            "q": "Q.24",
            "pg": "pg 10.13",
            "noteHtml": "Discount replacement cost (₹450L) back 6 yrs @ 8% = ₹283.58L → deduct 60% depn → derecognize BV <strong>₹113.43L</strong>. Revised CA = <strong>₹736.57L</strong>."
          },
          {
            "adj": "WDV + Wrong Goods Entry + Exchange",
            "q": "Q.25",
            "pg": "pg 10.13",
            "noteHtml": "Reclassify ₹21.12L from Goods (10m depn). Charge 3m depn (₹24k) on sold machine before exchange → Loss <strong>₹1,11,000</strong>. Total Depn <strong>₹7,84,375</strong>; Closing BV <strong>₹75,86,625</strong>."
          },
          {
            "adj": "Self-Built + AS 16 + Ready Date",
            "q": "Q.37",
            "pg": "pg 10.19",
            "noteHtml": "Exclude worker relocation &amp; inauguration. Net BC (8m @ 9% − ₹50k temp income) = ₹2.86L. <span class=\"cs-trap\">Trap:</span> Depn starts <strong>1 Jan (ready date)</strong>, not 1 Feb (prod. date): 3m split Building 75%/40y + Roof 25%/20y = <strong>₹43,888</strong>. CA = <strong>₹1,04,89,112</strong>."
          }
        ]
      },
      {
        "group": "★ New from RTP Jan'27",
        "rows": [
          {
            "adj": "Upward Revaluation After Prior Deficit",
            "q": "RTP Jan'27 Q. 2 (MCQ)",
            "pg": "",
            "noteHtml": "Upward reval (<code class=\"cs-mono\">₹5L</code>) after prior downward reval (<code class=\"cs-mono\">₹2L</code> to P&amp;L): credit <strong>₹2L to P&amp;L first</strong>, only excess <strong>₹3L</strong> to Revaluation Reserve."
          }
        ]
      }
    ]
  },
  {
    "id": "ac-as4-cheatsheet",
    "subject": "accounts",
    "chapter": "AS-4",
    "label": "AS-4",
    "tone": "lime",
    "title": "AS 4 — Contingencies & Events After Balance Sheet Date (Green/Blue — 5 LDR Qs)",
    "subtitle": "CA Aakash Kandoi Ed. 4 LDR · Jan 2027 Sprint",
    "cheatSheet": [
      {
        "group": "A. Adjusting vs. Non-Adjusting Cut-Off & Going Concern",
        "rows": [
          {
            "adj": "Post-BS Catastrophe & Going Concern Check",
            "q": "Q.2 (6.1), Q.17",
            "pg": "pg 6.8",
            "noteHtml": "Earthquake/fire after <code class=\"cs-mono\">31/3</code> before approval = <strong>Non-Adjusting</strong> &rarr; disclose in <strong>Board's Report</strong> (Report of Approving Authority), NOT Notes. <span class=\"cs-trap\">Exception (Q.17):</span> If Going Concern is destroyed &rarr; <strong>Adjusting</strong> (liquidation basis)!"
          },
          {
            "adj": "Cut-Off Window, Finalized Deal vs. Negotiations",
            "q": "Q.10",
            "pg": "pg 6.4",
            "noteHtml": "Terms finalized before <code class=\"cs-mono\">31/3</code> (funding in Apr) = <strong>Adjusting</strong>; mere negotiations in Mar = Non-adjusting. Fraud/event detected <strong>AFTER</strong> Board approval = <strong>Outside AS 4</strong> (handle under AS 5 next FY)."
          },
          {
            "adj": "NRV Fall, Conveyance Delay & Grant Refund Notice",
            "q": "Q.11",
            "pg": "pg 6.4–6.5",
            "noteHtml": "Apr price fall confirming Mar demand slump = <strong>Adjusting</strong> (write down all 50 units). Sale agreement <code class=\"cs-mono\">30/3</code> but possession in May = Non-adjusting. Grant refund notice in Jun for FY19-20 breach = <strong>Adjusting</strong>."
          }
        ]
      },
      {
        "group": "B. Specific Exam Traps (Dividend, Insolvency, Court Decree & Cheques)",
        "rows": [
          {
            "adj": "Proposed Dividend, Debtor Insolvency & Court Decree",
            "q": "Q.12 (6.5), Q.13",
            "pg": "pg 6.6",
            "noteHtml": "<strong>Proposed Dividend</strong> (post-31/3) = Non-adjusting, NO provision (disclose in Notes). Debtor hit by Mar earthquake bankrupt in May = <strong>Adjusting</strong> (100% prov.). Court decree before approval = <strong>Adjusting</strong> (top up prov.)."
          },
          {
            "adj": "Cheques in Hand Split (Marketing Staff vs. Courier)",
            "q": "Q.19",
            "pg": "pg 6.9–6.10",
            "noteHtml": "<span class=\"cs-trap\">RTP Jan'26 Trap:</span> Cheques dated &le;<code class=\"cs-mono\">31/3</code> collected by <strong>company's staff</strong> on/before <code class=\"cs-mono\">31/3</code> = <strong>Adjusting</strong> (Cheques in Hand). Sent by <strong>courier</strong> &amp; received in Apr = <strong>Non-adjusting</strong> (book in Apr, no disclosure)."
          }
        ]
      }
    ]
  },
  {
    "id": "ac-as26-cheatsheet",
    "subject": "accounts",
    "chapter": "AS-26",
    "label": "AS-26",
    "tone": "lime",
    "title": "AS 26 — Intangible Assets (Green · Rapid)",
    "subtitle": "CA Aakash Kandoi Ed. 4 LDR · Exam-trap matrix",
    "cheatSheet": [
      {
        "group": "AS 26 — Intangible Assets (Green · Rapid)",
        "rows": [
          {
            "adj": "Patent Renewal (Prospective CF Ratio)",
            "q": "Q. 9",
            "pg": "pg 25.3",
            "noteHtml": "Remaining CA (<strong>₹60L</strong> after 2 yrs) amortized prospectively over 5 new yrs in CF ratio (36:46:44:40:34 = 200L) → <strong>10.8 / 13.8 / 13.2 / 12.0 / 10.2L</strong>."
          },
          {
            "adj": "Software Feasibility Cut-Off",
            "q": "Q. 11",
            "pg": "pg 25.4",
            "noteHtml": "Phases 1–2 (pre-feasibility) = Expense <strong>₹90k</strong>; Phases 3–5 (post) = Capitalize <strong>₹1,00,500</strong>; Phase 6 Packing = <span class=\"cs-trap\">Expense ₹16.5k</span> (selling/inventory cost)."
          },
          {
            "adj": "Imported Software + Cumulative Duty",
            "q": "Q. 20",
            "pg": "pg 25.9",
            "noteHtml": "Less 2.5% trade disc → ₹1,46,25,000 + 10% Import Duty + <span class=\"cs-trap\">5% Addl Duty on cumulative</span> (₹1,60,87,500) + Inst + Customs fee = <strong>₹1,70,91,875</strong>. Exclude recoverable entry tax."
          },
          {
            "adj": "Mid-Year Recognition + Impairment",
            "q": "Q. 21",
            "pg": "pg 25.9",
            "noteHtml": "FY19: ₹42L pre-1 Nov expensed; <strong>₹38L</strong> capitalized. FY20: +₹90L = ₹128L vs RA ₹82L → Impairment <strong>₹46L</strong> to P&amp;L, Cl. CA <strong>₹82L</strong>."
          },
          {
            "adj": "BS Extract (Full-Year Amort Policy)",
            "q": "Q. 22",
            "pg": "pg 25.10",
            "noteHtml": "GW 6.25L (5y → <strong>5.00L</strong>) + Patent 6L (8y → <strong>5.25L</strong>) + Franchise 4.5L (6y → <strong>3.75L</strong>) = <strong>₹14,00,000</strong>. Ignore 10% revenue fee (P&amp;L expense)."
          }
        ]
      }
    ]
  },
  {
    "id": "ac-as15-cheatsheet",
    "subject": "accounts",
    "chapter": "AS-15",
    "label": "AS-15",
    "tone": "lime",
    "title": "AS 15 — Employee Benefits (Green/Blue · 7 LDR Qs)",
    "subtitle": "CA Aakash Kandoi Ed. 4 LDR · WN-Only: Q. 1 (5m) · Audit: Q. 3, 4, 6, 15–17",
    "cheatSheet": [
      {
        "group": "A. Defined Benefit Obligation (PUC) & Plan Assets",
        "rows": [
          {
            "adj": "PUC Method (CSC & Interest Cost)",
            "q": "Q. 1",
            "pg": "pg 14.1",
            "noteHtml": "Grow salary for <strong>5 increments</strong> (<code class=\"cs-mono\">₹14,90,210 × 1.10⁵ = ₹24L</code>) → DBO = 25%×5×24L = ₹30L → ₹6L/yr. Discount Yr 1 by 4 yrs (0.735 → ₹4,41,000) ... Yr 5 by 0 yrs (1 → ₹6,00,000). Interest Cost = Opening Bal × 8% (Yr 5 adjusted for rounding = ₹1,77,859)."
          },
          {
            "adj": "Expected vs. Actual Return on Plan Assets",
            "q": "Q. 3, 4",
            "pg": "pg 14.2–3",
            "noteHtml": "<span class=\"cs-trap\">Q.3 Trap:</span> 10.25% p.a. compounded semi-annually = <strong>5% for 6m</strong> (not 5.125%) on net inflow ₹30k (₹49k−₹19k) → Exp ₹11,750. Q.4: Different dates (30 Sep contrib 6m, 30 Nov ben 4m) → simple pro-rata @ 10.5% → Exp ₹57,750. <strong>Actual = Closing − Opening − Contrib + Benefits Paid</strong>."
          }
        ]
      },
      {
        "group": "B. Curtailment, Asset Ceiling, Actuarial Frequency & Leave",
        "rows": [
          {
            "adj": "Curtailment Without Settlement",
            "q": "Q. 6",
            "pg": "pg 14.4",
            "noteHtml": "10% cut in DBO (₹600) − 10% prop. unamortised PSC (₹18) = <strong>Gain ₹582</strong>. Post-curtailment BS Liability = Reduced DBO ₹5,400 − FVPA ₹5,100 − 90% Unamortised PSC ₹162 = <strong>₹138</strong>."
          },
          {
            "adj": "Asset Ceiling, 3-Yr Actuarial Rule & Leave",
            "q": "Q. 15, 16, 17",
            "pg": "pg 14.8–10",
            "noteHtml": "<strong>Q.16 Asset Ceiling:</strong> Net DB Asset = Lower of calc asset (₹10L) &amp; PV of future refunds (<strong>₹6L</strong>). <strong>Q.15 (Para 58):</strong> Actuarial valuation max every <strong>3 yrs</strong>; manual update allowed if no material rate/asset change. <strong>Q.17:</strong> 3 unused accumulating days c/f → Yr 1 Prov ₹30k (Exp ₹30.30L); Yr 2 reverse Prov (Exp ₹29.70L)."
          }
        ]
      }
    ]
  },
  {
    "id": "ac-as18-cheatsheet",
    "subject": "accounts",
    "chapter": "AS-18",
    "label": "AS-18",
    "tone": "green",
    "title": "AS 18 — Related Party Disclosures (Green/Blue · 8 LDR Qs)",
    "subtitle": "CA Aakash Kandoi Ed. 4 LDR · Audit Only: Q. 4, 9, 10, 17, 20, 23, 25, 26",
    "cheatSheet": [
      {
        "group": "AS 18 — Related Party Disclosures (Green/Blue · 8 LDR Qs)",
        "rows": [
          {
            "adj": "Group Trees & 20% Indirect Interest Math",
            "q": "Q. 4, 20, 25",
            "pg": "pg 17.2, 17.10–13",
            "noteHtml": "Holdings, subs, fellow subs &amp; associates are RP; <em>associate of associate</em> &amp; <em>co-associates</em> are NOT. <span class=\"cs-trap\">Q.20 Trap:</span> R holds 10% direct + (60% of 15% = 9% via S) = <strong>19% &lt; 20% → NOT RP</strong>! Q.25: AX→70% BX→30% CX → AX has indirect significant influence over CX."
          },
          {
            "adj": "Period Limit, Arm's Length & Non-RP Exclusions",
            "q": "Q. 9, 10, 17, 23, 26",
            "pg": "pg 17.5–13",
            "noteHtml": "<strong>Q.9:</strong> Disclose <em>only</em> transactions during relationship period (₹5L up to 30 Jun, not ₹15L after). <strong>Q.10:</strong> Normal/arm's length price still disclosed. <strong>NO RP / NO Disclosure:</strong> hotel manager w/o policy power (Q.17), common directors in individual capacity or 100% single customer (Q.23), KMP expense reimbursement ≠ remuneration (Q.26)."
          }
        ]
      },
      {
        "group": "★ New from RTP Sep'26",
        "rows": [
          {
            "adj": "Zero-Charge RP Services",
            "q": "RTP Sep'26 Q. 16",
            "pg": "",
            "noteHtml": "RP services at <strong>zero charge</strong> still require disclosure."
          }
        ]
      }
    ]
  },
  {
    "id": "ac-as9-cheatsheet",
    "subject": "accounts",
    "chapter": "AS-9",
    "label": "AS-9",
    "tone": "green",
    "title": "AS 9 — Revenue Recognition",
    "subtitle": "CA Aakash Kandoi Ed. 4 · LDR Exam-Trap Matrix",
    "cheatSheet": [
      {
        "group": "AS 9 — Revenue Recognition",
        "rows": [
          {
            "adj": "Simple vs. Complex Installation",
            "q": "Q.6",
            "pg": "pg 9.2",
            "noteHtml": "Both accepted 31 Mar: recognize Machine 1 (₹3.2L) &amp; Machine 2 (₹3L) on 31 Mar; <strong>defer separate ₹10k installation fee</strong> on Machine 2 until complex installation finishes (5 Apr)."
          },
          {
            "adj": "4-Case Mix (Hold/Consign/Appr/TD)",
            "q": "Q.10 (9.4) · [≈ Q.14]",
            "pg": "",
            "noteHtml": "Bill &amp; Hold = <strong>100%</strong> (Q.14: full ₹30L even with advance); Consignment = <strong>80%</strong> (exclude 20% unsold); Approval = <strong>100%</strong> (75% approved + 25% window expired 1 Mar); deduct 5% <strong>Trade Discount</strong> (₹7.41L)."
          },
          {
            "adj": "Magazine Advertisement Revenue",
            "q": "Q.12",
            "pg": "pg 9.5",
            "noteHtml": "Recognize full <strong>₹3,00,000</strong> when ad appears before public (15 Mar), not on cash receipt (₹30k received 10 Apr = Receivable)."
          },
          {
            "adj": "Sale & Repurchase Agreement",
            "q": "Q.23",
            "pg": "pg 9.11",
            "noteHtml": "<span class=\"cs-trap\">Trap:</span> Concurrent repurchase at fixed price = <strong>Financing</strong>, NOT sale. Credit Advance ₹9.60L; debit Financing Charges <strong>₹0.40L</strong> to P&amp;L."
          }
        ]
      }
    ]
  },
  {
    "id": "ac-as23-cheatsheet",
    "subject": "accounts",
    "chapter": "AS-23",
    "label": "AS-23",
    "tone": "green",
    "title": "AS 23 — Investments in Associates (Blue · Rapid)",
    "subtitle": "CA Aakash Kandoi Ed. 4 LDR · Exam-trap matrix",
    "cheatSheet": [
      {
        "group": "AS 23 — Investments in Associates (Blue · Rapid)",
        "rows": [
          {
            "adj": "SFS vs CFS + Pre-Acq Div + 10m Profit",
            "q": "Q. 3",
            "pg": "pg 22.2",
            "noteHtml": "Pre-acq div (₹15k) reduces cost in BOTH SFS (<strong>₹1.85L</strong>) &amp; CFS. Time-apportion profit (10/12 × 3L × 30% = ₹75k) → CFS <strong>₹2.60L</strong> (31.3) → less post-acq div ₹18k = <strong>₹2.42L</strong> (30.6)."
          },
          {
            "adj": "Goodwill with Pre-Acq Dividend",
            "q": "Q. 4",
            "pg": "pg 22.2",
            "noteHtml": "<span class=\"cs-trap\">Deduct pre-acq div from BOTH</span> Cost (3 − 0.5 = <strong>2.5L</strong>) &amp; Associate NA (10 − 2 = 8L × 25% = <strong>2.0L</strong>) → GW = <strong>₹0.50L</strong>. CFS CA = <strong>₹4.25L</strong>. Ignore post-BS div (30.4)."
          },
          {
            "adj": "Continuous Losses Capped at NIL",
            "q": "Q. 5",
            "pg": "pg 22.4",
            "noteHtml": "CA: 10L → 6L → 1L → Y3 share of loss ₹2L <span class=\"cs-trap\">restricted to ₹1L</span> → Closing CA = <strong>NIL</strong> (never negative under Equity Method)."
          }
        ]
      },
      {
        "group": "★ New from RTP Jan'27",
        "rows": [
          {
            "adj": "Significant Influence & Resale Exemption",
            "q": "RTP Jan'27 Q. 1 (MCQ)",
            "pg": "",
            "noteHtml": "<strong>18% + board seat</strong> where decisions need <strong>3/4th majority</strong> &amp; no active participation = <span class=\"cs-trap\">NO significant influence</span>. <strong>25% held for resale within 6 months</strong> = <strong>exempt</strong> from Equity Method."
          }
        ]
      }
    ]
  },
  {
    "id": "ac-as25-cheatsheet",
    "subject": "accounts",
    "chapter": "AS-25",
    "label": "AS-25",
    "tone": "green",
    "title": "AS 25 — Interim Financial Reporting (Blue · Rapid)",
    "subtitle": "CA Aakash Kandoi Ed. 4 LDR · Exam-trap matrix",
    "cheatSheet": [
      {
        "group": "AS 25 — Interim Financial Reporting (Blue · Rapid)",
        "rows": [
          {
            "adj": "Q3 6-Item PBT Adjustment",
            "q": "Q. 5",
            "pg": "pg 24.3",
            "noteHtml": "No deferring occasional income/promo (+3L div, +1L EO gain, −12L promo, −5L Q1 inv gain). Depn method change = <span class=\"cs-trap\">prospective (no adj)</span>; Inventory policy change = <span class=\"cs-trap\">retrospective (+1L)</span>. Adj PBT = <strong>₹(8)L</strong>."
          },
          {
            "adj": "Segment Loss + Calendar Property Tax",
            "q": "Q. 6",
            "pg": "pg 24.4",
            "noteHtml": "Segment disposal loss = full <strong>₹2L</strong> in H1. ₹60k property tax (Jan–Dec) on 30 Sep: <strong>₹30k</strong> H1 expense, ₹15k prior-yr o/s settled, ₹15k prepaid."
          },
          {
            "adj": "Weighted Tax Rate + B/f Loss",
            "q": "Q. 8",
            "pg": "pg 24.5",
            "noteHtml": "H2 net ₹400L with Q3 loss ₹50L ⇒ <span class=\"cs-trap\">Q4 = +₹450L</span>! Tax = (900 − 315)×33% = 193.05L → Rate <strong>21.45%</strong>. Q3 gets negative tax credit <strong>(10.725L)</strong>."
          },
          {
            "adj": "Separate Tax Rate for Capital Gains",
            "q": "Q. 9",
            "pg": "pg 24.5",
            "noteHtml": "<span class=\"cs-trap\">Exclude ₹8L CG</span> from weighted avg rate: 9.5L/25L = <strong>38%</strong> on regular income; tax CG @ <strong>12%</strong> strictly in Q3 (₹0.96L). Total = <strong>₹10.46L</strong>."
          }
        ]
      }
    ]
  },
  {
    "id": "ac-as12-cheatsheet",
    "subject": "accounts",
    "chapter": "AS-12",
    "label": "AS-12",
    "tone": "green",
    "title": "AS 12 — Government Grants",
    "subtitle": "CA Aakash Kandoi Ed. 4 · LDR Exam-Trap Matrix",
    "cheatSheet": [
      {
        "group": "AS 12 — Government Grants",
        "rows": [
          {
            "adj": "Refund of Asset Grant (Both Methods)",
            "q": "Q.9 (12.5) · Q.10 (12.6)",
            "pg": "",
            "noteHtml": "<strong>Cost-reduction:</strong> Add refund to BV &amp; depreciate <strong>prospectively</strong> (Q.9 mid-yr WDV: 2m ₹2.916L + 10m on ₹232.044L = <strong>₹22.253L</strong>; never retrospective!). <strong>Deferred (Q.10):</strong> Exhaust unamortized Deferred Grant first (₹8L), balance to P&amp;L (₹8L); asset BV &amp; depn unchanged."
          },
          {
            "adj": "Later-Year Grant > Remaining WDV",
            "q": "Q.14",
            "pg": "pg 12.8",
            "noteHtml": "WDV ₹8L vs. Grant ₹16L → Credit <strong>₹8L to Asset</strong> (BV becomes Nil, zero future depn) + excess <strong>₹8L to P&amp;L</strong> (recovery of past depn)."
          },
          {
            "adj": "5-Type Classification & 4-Case Depn",
            "q": "Q.17 (12.10) · Q.18 (12.11)",
            "pg": "",
            "noteHtml": "Promoter's contribution / backward area subsidy → <strong>Capital Reserve</strong> (never reduces asset; Q.18 depn stays ₹5L). Revenue grant → Other Income or deduct from expense. Specific asset → Deduct or Defer."
          },
          {
            "adj": "Sanction After Approval + Forex Refund",
            "q": "Q.19 (12.12) · Q.21 (12.13)",
            "pg": "",
            "noteHtml": "<strong>Q.19:</strong> Application ≠ reasonable assurance; sanctioned after Board approval = <strong>NOT Prior Period</strong> (account in FY 24-25). <strong>Q.21 (AS 10+11+12):</strong> Cost ₹3,307L − Grant ₹500L = ₹2,807L; 3y depn ₹1,684.2L → BV ₹1,123L + Refund ₹500L = <strong>₹1,623L</strong>."
          }
        ]
      }
    ]
  },
  {
    "id": "ac-introduction-cheatsheet",
    "subject": "accounts",
    "chapter": "Introduction",
    "label": "Introduction",
    "tone": "blue",
    "title": "Intro to AS, Applicability & Framework (Green/Blue — Rapid Skim)",
    "subtitle": "CA Aakash Kandoi Ed. 4 LDR · Jan 2027 Sprint",
    "cheatSheet": [
      {
        "group": "A. Introduction to Accounting Standards",
        "rows": [
          {
            "adj": "Ind AS Issuance, Carve-Outs/Ins & IASB Cut-Off",
            "q": "Intro Q.2,4,6",
            "pg": "pg 1.1–1.2",
            "noteHtml": "Ind AS: ASB (ICAI) &rarr; NFRA recommends &rarr; MCA notifies. <strong>Carve-out</strong> = deviation from IFRS for Indian conditions; <strong>Carve-in</strong> = extra guidance. IASC issued IAS till <code class=\"cs-mono\">31.03.2001</code>; IASB issues IFRS from <code class=\"cs-mono\">01.04.2001</code>."
          }
        ]
      },
      {
        "group": "B. Applicability of Accounting Standards (ICAI Aug 2024 MSME & SMC)",
        "rows": [
          {
            "adj": "ICAI Aug 2024 Non-Co. MSME & Co. SMC Limits",
            "q": "App Q.2,6,8",
            "pg": "pg 2.1–2.4",
            "noteHtml": "<strong>Only 2 Non-Co. tiers now:</strong> MSME vs Large (same 5 rules as SMC): Unlisted, non-Bank/FI/Ins., Turnover &le; <strong>₹250 Cr</strong> (prev. FY), Borrowings &le; <strong>₹50 Cr</strong> (any time prev. FY), not H/S of non-MSME/SMC. <strong>2-consecutive-year</strong> wait to avail exemptions! Charitable trust with even tiny business activity &rarr; <strong>AS applies to ALL activities</strong>."
          }
        ]
      },
      {
        "group": "C. Framework for Preparation & Presentation of Financial Statements",
        "rows": [
          {
            "adj": "Non-Going Concern, Capital Maint. & Scrapped Machine",
            "q": "Frm Q.1,12,16,22",
            "pg": "pg 3.1–3.14",
            "noteHtml": "<strong>Non-GC:</strong> PPE/Stock @ NRV, 100% write-off of deferred exp, book payable discount &amp; loan penalty. <strong>Capital Maint.:</strong> Hist. Cost vs CPP (<code class=\"cs-mono\">&times; Cl/Op Index</code>) vs Physical (<code class=\"cs-mono\">units &times; Cl. Repl. Price</code>). <strong>Scrapped machine binding contract (Q.16):</strong> Expense + Liability immediately. <strong>Sch. V Eff. Cap (Q.12):</strong> Excl. Reval. Reserve; less Investments &amp; P&amp;L (Dr)."
          }
        ]
      },
      {
        "group": "★ New from RTP Jan'27",
        "rows": [
          {
            "adj": "AS vs Statute / Law Conflict",
            "q": "RTP Jan'27 Q. 5",
            "pg": "",
            "noteHtml": "Conflict between AS and a <strong>statute/law</strong>: <span class=\"cs-trap\">statute overrides AS</span>; follow statute and disclose the deviation + financial impact."
          }
        ]
      }
    ]
  },
  {
    "id": "ac-as1-cheatsheet",
    "subject": "accounts",
    "chapter": "AS-1",
    "label": "AS-1",
    "tone": "blue",
    "title": "AS 1 — Disclosure of Accounting Policies (Green/Blue — 5 LDR Qs)",
    "subtitle": "CA Aakash Kandoi Ed. 4 LDR · Jan 2027 Sprint",
    "cheatSheet": [
      {
        "group": "AS 1 — Disclosure of Accounting Policies (Green/Blue — 5 LDR Qs)",
        "rows": [
          {
            "adj": "Fundamental Assumptions (GCA) & Single-Place Rule",
            "q": "Q.6",
            "pg": "pg 4.3",
            "noteHtml": "Going Concern, Consistency, Accrual are assumed &rarr; disclose <strong>only if NOT followed</strong>. Disclose all significant policies at <strong>one place</strong> as part of FS. If change impact unascertainable, state that fact."
          },
          {
            "adj": "Policy Change vs. Estimate Change + Materiality",
            "q": "Q.8 (4.4), Q.14",
            "pg": "pg 4.7",
            "noteHtml": "Non-moving stock provision basis &amp; SLM&rarr;WDV = <strong>Estimate Change</strong> (AS 10/1 still requires disclosure if qualitatively material). FIFO&rarr;Weighted Avg &amp; stopping warranty prov. = <strong>Policy Change</strong>. Disclose Govt. Grant policy!"
          },
          {
            "adj": "Disclosure ≠ Remedy + Substance Over Form + Directors' Report",
            "q": "Q.12 (4.6), Q.13",
            "pg": "pg 4.6",
            "noteHtml": "Disclosure <strong>never cures</strong> wrong accounting (AS 2 breach / capitalizing repairs). Buyer paid &amp; took possession (title pending) &rarr; book sale (Substance). Directors' Report &ne; FS. 25% suit loss probability &rarr; No provision."
          }
        ]
      }
    ]
  },
  {
    "id": "ac-as11-cheatsheet",
    "subject": "accounts",
    "chapter": "AS-11",
    "label": "AS-11",
    "tone": "blue",
    "title": "AS 11 — Foreign Exchange Rates",
    "subtitle": "CA Aakash Kandoi Ed. 4 · LDR Exam-Trap Matrix",
    "cheatSheet": [
      {
        "group": "AS 11 — Foreign Exchange Rates",
        "rows": [
          {
            "adj": "Monetary vs. Non-Monetary + Early Pay",
            "q": "Q.4 (11.2) · Q.7 (11.4)",
            "pg": "",
            "noteHtml": "Restate <strong>monetary</strong> items (Loans/Debtors/Creditors) at closing rate → P&amp;L. <strong>Non-monetary</strong> (PPE paid at import, Q.7) stays at historical rate (Nil gain/loss). Settled before BS date → gain/loss on settlement rate (Q.4)."
          },
          {
            "adj": "Cash Discount vs. 6m Forex Credit",
            "q": "Q.8",
            "pg": "pg 11.5",
            "noteHtml": "Immediate (1% CD + 15% INR loan for 6m) = ₹51,61,612 vs. 6m credit (5% int. @ ₹99) = <strong>₹50,73,750</strong> → Choose 6m credit (saves <strong>₹87,862</strong>)."
          },
          {
            "adj": "Para 46A Option (3 Cases + Paid Inst.)",
            "q": "Q.10 (11.6) · Q.12 (11.8)",
            "pg": "",
            "noteHtml": "Not availed → P&amp;L; Depreciable asset → <strong>Capitalize to PPE</strong>; Operations → <strong>FCMITDA</strong> (amortize over loan life). <span class=\"cs-trap\">Q.12 Trap:</span> Capitalize loss on <strong>both paid instalment (₹20L) &amp; closing loan (₹80L)</strong> = ₹100L to PPE (Depn 20% on ₹3,100L = <strong>₹620L</strong>)."
          },
          {
            "adj": "Forward Contract: Hedge vs. Speculate",
            "q": "Q.13 (11.9) · Q.14 (11.9)",
            "pg": "",
            "noteHtml": "<strong>Hedging (Q.13):</strong> Amortize premium/discount (<code class=\"cs-mono\">₹0.30 × $1L = ₹30k</code>) over life → ₹20k (2m) + ₹10k (1m). <strong>Speculation (Q.14):</strong> Ignore premium; MTM directly to P&amp;L (₹8,000 gain)."
          }
        ]
      },
      {
        "group": "★ New from RTP Jan'27",
        "rows": [
          {
            "adj": "Para 46A Option is Irrevocable",
            "q": "RTP Jan'27 Q. 13",
            "pg": "",
            "noteHtml": "<strong>Para 46A is irrevocable:</strong> If you charged exchange differences to P&amp;L earlier, you <span class=\"cs-trap\">cannot selectively opt in</span> to capitalise a later forex gain to PPE."
          }
        ]
      }
    ]
  },
  {
    "id": "ac-as17-cheatsheet",
    "subject": "accounts",
    "chapter": "AS-17",
    "label": "AS-17",
    "tone": "blue",
    "title": "AS 17 — Segment Reporting (Green/Blue · 5 LDR Qs)",
    "subtitle": "CA Aakash Kandoi Ed. 4 LDR · Audit Only: Q. 1, 5, 8, 10, 17",
    "cheatSheet": [
      {
        "group": "AS 17 — Segment Reporting (Green/Blue · 5 LDR Qs)",
        "rows": [
          {
            "adj": "3 × 10% Thresholds + 75% External Rule",
            "q": "Q. 1, 5",
            "pg": "pg 16.1, 16.3",
            "noteHtml": "Reportable if ≥10% of: (1) Total Rev (Ext + Int), (2) <strong>Higher of |ΣProfits| vs |ΣLosses|</strong> (Q.1: higher of 100 vs 200 → threshold ₹20L), or (3) Total Assets. Then check reportable <strong>External Revenue ≥ 75%</strong> of total external rev (Q.5)."
          },
          {
            "adj": "DTA Exclusion & Segmental Report Format",
            "q": "Q. 8, 10, 17",
            "pg": "pg 16.5–10",
            "noteHtml": "<span class=\"cs-trap\">Q.10 Trap:</span> Segment assets <strong>exclude Deferred Tax Assets</strong> (deduct DTA from both segment &amp; total assets before 10% test). Q.8: Show Inter-Segment Eliminations column &amp; Unallocated HO Exp/Assets/Liab separately. Q.17: Allocate enterprise rev/exp in 5:4:2 + include inter-segment transactions."
          }
        ]
      },
      {
        "group": "★ New from RTP Sep'26",
        "rows": [
          {
            "adj": "Unit-Mismatch Trap",
            "q": "RTP Sep'26 Q. 15",
            "pg": "",
            "noteHtml": "Watch <span class=\"cs-trap\">unit-mismatch trap</span> (<code class=\"cs-mono\">₹66,000</code> inter-segment profit inside a <code class=\"cs-mono\">₹ lakhs</code> table = <strong>₹0.66L</strong>)."
          }
        ]
      }
    ]
  },
  {
    "id": "ac-as5-cheatsheet",
    "subject": "accounts",
    "chapter": "AS-5",
    "label": "AS-5",
    "tone": "blue",
    "title": "AS 5 — Net Profit/Loss, Prior Period & Accounting Policies",
    "subtitle": "CA Aakash Kandoi Ed. 4 · LDR Exam-Trap Matrix",
    "cheatSheet": [
      {
        "group": "AS 5 — Net Profit/Loss, Prior Period & Accounting Policies",
        "rows": [
          {
            "adj": "Policy vs. Estimate vs. New Event",
            "q": "Q.10",
            "pg": "pg 7.4",
            "noteHtml": "Inventory cost formula = <strong>Policy</strong>; BDD % / useful life / depn method (SLM→WDV) = <strong>Estimate</strong>; formal gratuity replacing ad-hoc or first-time pension = <strong>neither</strong> (differs in substance / new event)."
          },
          {
            "adj": "10-Item Classification Traps",
            "q": "Q.13 (7.6) · Q.17 (7.8)",
            "pg": "",
            "noteHtml": "Errors (wrong depn %, op. lease as finance, WC interest capitalized, omitted prior salary) = <strong>Prior Period</strong>. Refundable govt grant &amp; property attachment = <strong>Extraordinary</strong>. <span class=\"cs-trap\">Trap:</span> Retro legislation &amp; litigation settlement = <strong>Ordinary</strong> (separate disclosure)."
          }
        ]
      }
    ]
  },
  {
    "id": "ac-as24-cheatsheet",
    "subject": "accounts",
    "chapter": "AS-24",
    "label": "AS-24",
    "tone": "blue",
    "title": "AS 24 — Discontinuing Operations (Blue · Pure Theory/Case)",
    "subtitle": "CA Aakash Kandoi Ed. 4 LDR · Exam-trap matrix",
    "cheatSheet": [
      {
        "group": "AS 24 — Discontinuing Operations (Blue · Pure Theory/Case)",
        "rows": [
          {
            "adj": "Gradual Phase-Out vs Time-Bound Plan",
            "q": "Q. 1, 2",
            "pg": "pg 23.1",
            "noteHtml": "Gradual 20%/yr phase-out or shifting product line (dish → clothes bar) = <span class=\"cs-trap\">NOT AS 24</span>. Board-approved <span class=\"cs-trap\">time-bound closure plan</span> = YES. IDE = earlier of binding sale OR board approval + announcement."
          },
          {
            "adj": "Face of P&L vs Notes + Separate Line",
            "q": "Q. 3, 7",
            "pg": "pg 23.2",
            "noteHtml": "8 disclosures in Notes; <span class=\"cs-trap\">2 on Face of P&amp;L</span> (pre-tax P/L + tax of DO; pre-tax gain/loss on disposal). Closing restaurant division (35% rev, piecemeal) = <strong>YES, AS 24</strong>."
          }
        ]
      }
    ]
  },
  {
    "id": "ac-as27-cheatsheet",
    "subject": "accounts",
    "chapter": "AS-27",
    "label": "AS-27",
    "tone": "blue",
    "title": "AS 27 — Interests in Joint Ventures (Blue · Rapid)",
    "subtitle": "CA Aakash Kandoi Ed. 4 LDR · Exam-trap matrix",
    "cheatSheet": [
      {
        "group": "AS 27 — Interests in Joint Ventures (Blue · Rapid)",
        "rows": [
          {
            "adj": "Jointly Controlled Assets (Pipeline)",
            "q": "Q. 2",
            "pg": "pg 26.2",
            "noteHtml": "Each venturer (1/3rd) records share of PPE (<strong>₹23.80L</strong> net; Cons <strong>₹71.40L</strong>), Depn (<strong>₹4.20L</strong>), and Maintenance (<strong>₹2.00L</strong>)."
          },
          {
            "adj": "Mixed Contractual Ratios",
            "q": "Q. 3",
            "pg": "pg 26.4",
            "noteHtml": "Apply <span class=\"cs-trap\">line-specific ratios</span>: Sales/Purch/Exp <strong>5:4</strong>, Profit/Assets/Liab <strong>1:1</strong>, Capital <strong>49:51</strong> (A ₹1,96,490 / B ₹2,04,510). Profit = ₹99,500 each."
          },
          {
            "adj": "Proportionate Consolidation (JCE)",
            "q": "Q. 4",
            "pg": "pg 26.6",
            "noteHtml": "Eliminate Investment in JV (₹2.5L) vs 50% of C's Share Capital (₹2.5L); add 50% of all other lines of C. BS Totals: A <strong>₹42.50L</strong>, B <strong>₹37.50L</strong>. <em>(Book Pg 26.7 mislabels B as A in Notes.)</em>"
          }
        ]
      }
    ],
    "pdfs": [
      {
        "title": "AS 27 — Handwritten Notes (Joint Ventures)",
        "meta": "14 pages · 6.6 MB · PDF",
        "url": "./public/assets/aistudio/27._AS_27_9037347f.pdf",
        "filename": "AS_27_Handwritten_Notes.pdf"
      }
    ]
  },
  {
    "id": "ac-rtp-new-traps",
    "subject": "accounts",
    "chapter": "RTP New",
    "label": "RTP Jan'27 & Sep'26",
    "tone": "orange",
    "title": "RTP Jan'27 & Sep'26 — New Traps (8 Items)",
    "subtitle": "Only what's new across both RTPs (not in AK Ed. 4 LDRs)",
    "cheatSheet": [
      {
        "group": "RTP Jan'27 — New Traps (5 Items)",
        "rows": [
          {
            "adj": "AS 21/23",
            "q": "RTP Jan'27 Q. 1 (MCQ)",
            "pg": "",
            "noteHtml": "<strong>18% + board seat</strong> where decisions need <strong>3/4th majority</strong> &amp; no active participation = <span class=\"cs-trap\">NO significant influence</span>. <strong>25% held for resale within 6 months</strong> = <strong>exempt</strong> from Equity Method."
          },
          {
            "adj": "AS 10",
            "q": "RTP Jan'27 Q. 2 (MCQ)",
            "pg": "",
            "noteHtml": "Upward reval (<code class=\"cs-mono\">₹5L</code>) after prior downward reval (<code class=\"cs-mono\">₹2L</code> to P&amp;L): credit <strong>₹2L to P&amp;L first</strong>, only excess <strong>₹3L</strong> to Revaluation Reserve."
          },
          {
            "adj": "Applicability",
            "q": "RTP Jan'27 Q. 5",
            "pg": "",
            "noteHtml": "Conflict between AS and a <strong>statute/law</strong>: <span class=\"cs-trap\">statute overrides AS</span>; follow statute and disclose the deviation + financial impact."
          },
          {
            "adj": "AS 7",
            "q": "RTP Jan'27 Q. 11(i)",
            "pg": "",
            "noteHtml": "<strong>Contract segmentation:</strong> Separate proposals + separate values/timelines inside one single agreement = treat as <strong>3 separate contracts</strong>."
          },
          {
            "adj": "AS 11",
            "q": "RTP Jan'27 Q. 13",
            "pg": "",
            "noteHtml": "<strong>Para 46A is irrevocable:</strong> If you charged exchange differences to P&amp;L earlier, you <span class=\"cs-trap\">cannot selectively opt in</span> to capitalise a later forex gain to PPE."
          }
        ]
      },
      {
        "group": "RTP Sep'26 — New Traps (3 Rows)",
        "rows": [
          {
            "adj": "AS 13",
            "q": "RTP Sep'26 Q. 3 (MCQ)",
            "pg": "",
            "noteHtml": "<strong>Investment property</strong> (freehold building let out) is accounted under <strong>AS 13 at cost model</strong> — do <span class=\"cs-trap\">not</span> revalue to market value (<code class=\"cs-mono\">₹17.50L</code>)."
          },
          {
            "adj": "AS 2",
            "q": "RTP Sep'26 Q. 8",
            "pg": "",
            "noteHtml": "Custom inventory for a winding-up customer: <strong>AS 2 covers WIP + FG (<code class=\"cs-mono\">₹140L</code>) only</strong> — <span class=\"cs-trap\">exclude Sundry Debtors (<code class=\"cs-mono\">₹65L</code>)</span> (assess debtors for doubtful debts separately)."
          },
          {
            "adj": "AS 18 / 20 / 17",
            "q": "RTP Sep'26 Q. 16, 18, 15",
            "pg": "",
            "noteHtml": "<strong>AS 18 (Q. 16):</strong> RP services at <strong>zero charge</strong> still require disclosure. <strong>AS 20 (Q. 18):</strong> <strong>Vested, unexercised ESOPs</strong> stay out of Basic EPS (Diluted only). <strong>AS 17 (Q. 15):</strong> Watch <span class=\"cs-trap\">unit-mismatch trap</span> (<code class=\"cs-mono\">₹66,000</code> inter-segment profit inside a <code class=\"cs-mono\">₹ lakhs</code> table = <strong>₹0.66L</strong>)."
          }
        ]
      }
    ]
  }
];
