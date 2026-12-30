// One entry per strategy. subject: accounts | law | it | gst
// {id, subject, chapter?, title, subtitle?, plan?, resources?, examDay?, roadmap?, resourceOverview?, principle?}
window.STRATEGIES = [
  {
    id: 'it-dt-revision-roadmap-jan27',
    subject: 'it',
    title: 'Direct Tax – Revision Roadmap',
    subtitle: 'CA Intermediate · January 2027 · Chapter-wise revision sequence and resource allocation',
    roadmap: [
      {
        chapter: '1. Basics of Income Tax',
        steps: [
          'Audio notes',
          'Main notebook',
          'Examples and solved question answers',
          "Sir's concise textbook",
          'Solve a few important questions'
        ]
      },
      {
        chapter: '2. Residential Status',
        steps: [
          'Audio notes',
          'Concise'
        ]
      },
      {
        chapter: '3. Agricultural Income',
        steps: [
          'Audio notes',
          'Concise, particularly computation'
        ]
      },
      {
        chapter: '4. Income from House Property',
        steps: [
          'Audio notes alongside concise',
          'Previously solved questions',
          'Solve a few important questions'
        ]
      },
      {
        chapter: '5. Income from Salary',
        steps: [
          'Concise – allowances and retirement compensation',
          'Chart book and handwritten chart – perquisites',
          'Basic MRP questions related to perquisites'
        ]
      },
      {
        chapter: '6. Income from Other Sources',
        steps: [
          'Audio notes – available portion, including gifts',
          'Quick chart revision lecture – remaining portion',
          'Concise wherever required'
        ]
      },
      {
        chapter: '7. Capital Gains',
        steps: [
          'Audio notes – available portion',
          'Concise – remaining portion',
          'Previously marked important solved questions',
          'Solve selected questions if necessary'
        ]
      },
      {
        chapter: '8. PGBP',
        steps: [
          'Audio notes – available portions, including depreciation',
          'Concise – remaining portions',
          'Concise – presumptive income, tax audit and 40-series provisions',
          'Gemini-generated quizzes – 40-series and related provisions'
        ]
      },
      {
        chapter: '9. Clubbing of Income',
        steps: [
          'Concise',
          'Gemini-generated quiz'
        ]
      },
      {
        chapter: '10. Set-off and Carry Forward of Losses',
        steps: [
          'Main notebook – self-developed explanation of rules',
          'Previously solved questions and mistakes',
          'Additional selected MRP questions'
        ]
      },
      {
        chapter: '11. Deductions',
        steps: [
          'Gemini-generated 20-minute lecture',
          'Concise alongside the lecture',
          'Selected important questions from concise'
        ]
      },
      {
        chapter: '12. Exemptions',
        steps: [
          'Chart book',
          'Chart revision lecture'
        ]
      },
      {
        chapter: '13. TDS / TCS',
        steps: [
          'Claude-generated HTML artifacts',
          'Concise alongside the artifacts',
          'Selected MRP questions'
        ]
      },
      {
        chapter: '14. Alternate Minimum Tax (AMT)',
        steps: [
          'Quick revision from chart'
        ]
      },
      {
        chapter: '15. Advance Tax',
        steps: [
          'Chart book',
          'Chart revision lecture',
          'Selected MRP questions'
        ]
      },
      {
        chapter: '16. Return of Income',
        steps: [
          'Concise',
          'Main notebook',
          'Special revision page near the end of notebook'
        ],
        note: 'No lecture required.'
      },
      {
        chapter: '17. Computation of Total Income',
        steps: [
          'Solve selected comprehensive questions'
        ]
      }
    ],
    resourceOverview: [
      {
        name: 'Audio Notes',
        detail: 'Basics, Residential Status, Agricultural Income, House Property, Other Sources, Capital Gains and PGBP.'
      },
      {
        name: 'Main Notebook',
        detail: 'Basics, Set-off and Carry Forward, Return of Income.'
      },
      {
        name: "Sir's Concise",
        detail: 'Primary reference material across most chapters.'
      },
      {
        name: 'Chart Book / Handwritten Charts',
        detail: 'Salary, Exemptions, AMT and Advance Tax.'
      },
      {
        name: 'Gemini Lectures',
        detail: 'Deductions, Other Sources, Advance Tax and Exemptions.'
      },
      {
        name: 'Gemini Quizzes',
        detail: 'PGBP and Clubbing of Income.'
      },
      {
        name: 'Claude HTML Artifacts',
        detail: 'TDS / TCS.'
      },
      {
        name: 'MRP Questions',
        detail: 'Basics, House Property, Salary, Set-off, Deductions, TDS/TCS and Advance Tax.'
      },
      {
        name: 'Previously Solved Questions',
        detail: 'House Property, Capital Gains and Set-off.'
      },
      {
        name: 'Comprehensive Questions',
        detail: 'Computation of Total Income.'
      }
    ],
    principle: 'Follow the predefined resource sequence for each chapter. Avoid unnecessary resource switching or repeatedly revising already-covered material. The objective is execution, retention and question-solving.'
  },
  {
    id: 'gst-revision-roadmap-jan27',
    subject: 'gst',
    title: 'GST – Revision Roadmap',
    subtitle: 'CA Intermediate · January 2027 · Chapter-wise revision sequence and resource allocation',
    roadmap: [
      {
        chapter: '1. GST in India / Introduction',
        steps: [
          'Gemini-generated 12-minute revision lecture'
        ],
        note: 'Replacing the previously considered 45-minute revision lecture of Yashwant Sir.'
      },
      {
        chapter: '2. Revision of GST',
        steps: [
          'Personal voice recording',
          'Chart book alongside the recording'
        ]
      },
      {
        chapter: '3. Time of Supply',
        steps: [
          'Concept book'
        ],
        note: 'No voice lecture available.'
      },
      {
        chapter: '4. Value of Supply',
        steps: [
          'Concept book'
        ],
        note: 'No voice lecture available.'
      },
      {
        chapter: '5. Input Tax Credit (ITC)',
        steps: [
          'Personal voice recording – Section 16',
          'Chart book – remaining portions',
          'Concept book alongside chart book for selected concepts'
        ]
      },
      {
        chapter: '6. Composition Scheme, RCM & E-commerce Operator (ECO)',
        steps: [
          'Gemini-generated short revision lecture',
          'Chart book – primary revision'
        ]
      },
      {
        chapter: '7. Place of Supply',
        steps: [
          'Chart book'
        ],
        note: 'Chart book considered sufficient.'
      },
      {
        chapter: '8. Exemptions',
        steps: [
          "Vishal Sir's 2-hour chart revision lecture",
          'Detailed revision and consolidation'
        ],
        note: 'Major focus area – requires particularly thorough preparation.'
      },
      {
        chapter: '9. Registration',
        steps: [
          'Personal voice recording – entire chapter',
          'Concept book alongside recording'
        ]
      },
      {
        chapter: '10. TDS / TCS',
        steps: [
          'Gemini-generated short revision lecture',
          'Chart book – primary revision',
          'Concept book wherever important'
        ]
      },
      {
        chapter: '11. Payment of Tax and Interest',
        steps: [
          'Gemini-generated short revision lecture',
          'Chart book'
        ]
      },
      {
        chapter: '12. Tax Invoice',
        steps: [
          'Gemini-generated short revision lecture',
          'Concept book – primary revision'
        ]
      },
      {
        chapter: '13. Accounts and Records',
        steps: [
          'Gemini-generated short revision lecture',
          'Chart book alongside revision'
        ]
      },
      {
        chapter: '14. Returns',
        steps: [
          'Gemini-generated short revision lecture',
          'Chart book alongside concept book'
        ]
      },
      {
        chapter: '15. E-way Bill',
        steps: [
          'Gemini-generated short revision lecture',
          'Concept book'
        ]
      },
      {
        chapter: '16. Computation of GST',
        steps: [
          'Solve a maximum of 2 selected questions'
        ],
        note: 'Objective: regain the trigger-recognition and question-solving flow.'
      }
    ],
    resourceOverview: [
      {
        name: 'Personal Voice Recordings',
        detail: 'GST revision, ITC Section 16 and complete Registration chapter.'
      },
      {
        name: 'Concept Book',
        detail: 'Time of Supply, Value of Supply, ITC, Registration, Tax Invoice and E-way Bill. Also used alongside other relevant revisions.'
      },
      {
        name: 'Chart Book',
        detail: 'GST revision, ITC, Composition Scheme, RCM, ECO, Place of Supply, TDS/TCS, Payment of Tax, Returns and Accounts & Records.'
      },
      {
        name: 'Gemini Revision Lectures',
        detail: 'Introduction, Composition Scheme, RCM, ECO, TDS/TCS, Payment of Tax and Interest, Tax Invoice, Returns, E-way Bill and Accounts & Records.'
      },
      {
        name: "Vishal Sir's Lecture",
        detail: 'Two-hour chart revision lecture for Exemptions.'
      },
      {
        name: 'Question Practice',
        detail: 'Relevant chapter-wise questions and maximum two GST computation questions.'
      }
    ],
    principleTitle: 'Primary focus: Exemptions',
    principle: 'Exemptions require particularly thorough revision. Give this chapter the attention needed to consolidate the provisions properly.'
  },
  {
    id: 'it-total-income-traps-layout',
    subject: 'it',
    chapter: 'Total Income',
    title: 'Conceptual Traps & Exam-Hall Layout',
    subtitle: 'CA Intermediate · AY 2026-27 · Computation of Total Income & Tax Liability',
    sections: [
      {
        heading: 'Conceptual & Adjustment Traps',
        tone: 'indigo',
        items: [
          {
            title: 'Scan the P&L debit side for double effects first',
            body: 'Add back every capital expenditure (e.g., purchase of car u/s 37(1)) and non-business expense (e.g., House Property municipal tax) to PGBP before claiming depreciation u/s 32 or House Property deductions.'
          },
          {
            title: 'Run a Section 10 filter before moving credits to IFOS',
            body: 'Do not mechanically shift removed P&L credits into IFOS—check exemptions first (e.g., interest on Gold Monetisation Scheme, 2015 deposit certificates is exempt u/s 10(15)).'
          },
          {
            title: 'Honorarium is always IFOS',
            body: 'Deduct honorarium for valuation of answer papers or lectures from PGBP Net Profit and tax it under Income from Other Sources.'
          },
          {
            title: "Don't over-disallow business expenses",
            body: 'Allow travelling and foreign professional tour expenses u/s 37(1) unless personal use or an RBI breach is explicitly stated.'
          },
          {
            title: 'Watch adjacent disallowance sections',
            body: 'Cash payment exceeding ₹10,000 in a day is disallowed u/s 40A(3) (not 40A(2), which covers excessive payments to relatives).'
          },
          {
            title: 'Sec. 80D preventive health check-up cap',
            body: 'Strictly restricted to ₹5,000 in aggregate (even if paid in cash) across self/family and parents, within the overall 80D limits.'
          },
          {
            title: 'Lock the two slab anchors (AY 2026-27, non-senior)',
            body: 'Avoid inventing mid-way shortcuts (like ₹15L or ₹20L) under time pressure.',
            subItems: [
              'Default Regime (115BAC): 0–4L Nil | 4–8L 5% | 8–12L 10% | 12–16L 15% | 16–20L 20% | 20–24L 25% → Up to ₹24,00,000 = ₹3,00,000, balance @ 30%.',
              'Old Regime (Regular): 0–2.5L Nil | 2.5–5L 5% | 5–10L 20% → Up to ₹10,00,000 = ₹1,12,500, balance @ 30%.'
            ]
          },
          {
            title: 'Validated tax & rounding sequence',
            body: 'Round off Total Income u/s 288A first → compute Tax on Total Income → Add: 4% HEC → Total Tax Liability → Less: Advance Tax & TDS → Net Tax Payable → round off u/s 288B at the very last line.'
          }
        ]
      },
      {
        heading: 'Presentation & Exam-Hall Layout',
        tone: 'teal',
        items: [
          {
            title: 'Keep both regimes upfront, all Working Notes together at the end',
            body: 'Never split Working Notes between the two regimes.',
            subItems: [
              'Page 1: Default Regime (115BAC) Total Income + Tax Liability.',
              'Page 2: Old Regime Total Income + Tax Liability + 1-Line Recommendation.',
              'Pages 3–4: All Working Notes (WN 1 to WN 4) together.'
            ]
          },
          {
            title: 'Use the GTI Reconciliation Bridge for the Old Regime',
            body: 'Never recompute all heads from scratch; start from GTI as per Default Regime, adjust only regime-specific differences (if any), and deduct Chapter VI-A.'
          },
          {
            title: 'Keep PGBP vertical (Add / Less)',
            body: 'Avoid the two-column side-by-side layout; use a clean vertical Add / Less working note with a short section/reason next to each line.'
          },
          {
            title: 'Create a clear visual break between Income and Tax',
            body: 'Double-underline rounded Total Income, leave two blank lines, write a centered Computation of Tax Liability heading, and put Tax on Total Income of ₹XX,XX,XXX: inside the Particulars column—never place Total Income inside the ₹ tax column.'
          }
        ]
      }
    ]
  },
  {
    id: 'ac-as21-adjustments-cheatsheet',
    subject: 'accounts',
    chapter: 'AS 21',
    title: 'AS 21 — All Unique Adjustments Cheat Sheet',
    subtitle: 'CA Aakash Kandoi (Ed. 4) · 15 unique Qs only (routine duplicates excluded)',
    cheatSheet: [
      {
        group: '1. PPE Revaluation & Depreciation',
        rows: [
          {
            adj: 'Upward & Downward Revaluation',
            q: 'Q. 5',
            pg: 'pg 20.8',
            noteHtml: 'Gain/Loss → <strong>Capital Profit</strong>. Upward = short dep (<strong>deduct</strong> from Post-Acq P&amp;L); Downward = excess dep (<strong>add back</strong> to Post-Acq P&amp;L &amp; asset).'
          },
          {
            adj: 'Mid-Year Upward Revaluation',
            q: 'Q. 8',
            pg: 'pg 20.16',
            noteHtml: 'Deduct pre-acq dep first to get <strong>acquisition-date WDV</strong> (<code class="cs-mono">1.5L − 7.5k = 1.425L</code>) before computing gain (<code class="cs-mono">37.5k</code>). Charge addl. dep only for post-acq months (<code class="cs-mono">1.5k</code>).'
          },
          {
            adj: 'Mid-Year Downward Revaluation',
            q: 'Q. 24',
            pg: 'pg 20.47',
            noteHtml: 'Same WDV rule (<code class="cs-mono">2.5L − 12.5k = 2.375L → 2.2L</code> = <code class="cs-mono">17.5k</code> Capital Loss); 6m dep savings (<code class="cs-mono">+1.5k</code>) added to Post-Acq P&amp;L.'
          },
          {
            adj: 'Missing Depreciation Rate',
            q: 'Q. 11',
            pg: 'pg 20.27',
            noteHtml: 'Compare opening vs. closing PPE (<code class="cs-mono">4,000 − 3,600 = 400 → 10%</code>) to extract the hidden rate before computing addl. dep on revaluation.'
          }
        ]
      },
      {
        group: '2. Bonus Shares, Dividends & Share Capital',
        rows: [
          {
            adj: 'Bonus from Pre-Acq GR',
            q: 'Q. 10',
            pg: 'pg 20.23',
            noteHtml: 'Reverse-work pre-bonus capital (<code class="cs-mono">4,800 ÷ 8/5 = 3,000</code>). Holding %, Goodwill/CR, MI &amp; Cons. P&amp;L stay unchanged; never deduct CY GR transfer (<code class="cs-mono">180</code>) from Pre-Acq P&amp;L.'
          },
          {
            adj: 'Bonus from Post-Acq GR',
            q: 'Q. 15',
            pg: 'pg 20.37',
            noteHtml: '<strong>MI stays unchanged</strong>, but H\'s bonus share (<code class="cs-mono">5.25L</code>) shifts Goodwill → Capital Reserve AND drops Cons. P&amp;L by the exact same amount. Pre-incorp profits = Capital Profit.'
          },
          {
            adj: 'Pre-Acq Dividend Rectification',
            q: 'Q. 8, 10',
            pg: 'pg 20.16, 23',
            noteHtml: '<strong>100% dividend</strong> (<code class="cs-mono">600L</code>) reduces S\'s Opening P&amp;L; <strong>only H\'s share %</strong> (<code class="cs-mono">360L</code>) reduces H\'s P&amp;L &amp; Cost of Investment. Compute on pre-bonus capital. <em>Proposed only (AS 4) = ignore.</em>'
          },
          {
            adj: 'Outside Preference Shares',
            q: 'Q. 11',
            pg: 'pg 20.27',
            noteHtml: '100% outside Preference Share Capital (<code class="cs-mono">1,000L</code>) goes straight into <strong>Minority Interest</strong>.'
          },
          {
            adj: 'Opening Loss in Subsidiary',
            q: 'Q. 13',
            pg: 'pg 20.33',
            noteHtml: '<strong>Sign trap:</strong> <code class="cs-mono">CY Profit = Closing Profit + Opening Loss</code> (<code class="cs-mono">90k + 10k = 1L</code>). Split 1L pre/post, then net <code class="cs-mono">−10k</code> inside Pre-Acq P&amp;L.'
          }
        ]
      },
      {
        group: '3. Unrealized Profit (URP) & Inter-Company Eliminations',
        rows: [
          {
            adj: 'Downstream URP (H → S)',
            q: 'Q. 10, 27',
            pg: 'pg 20.23, 58',
            noteHtml: 'Deduct <strong>100% from H\'s P&amp;L</strong> &amp; Consolidated Inventory (MI untouched; never in Cost of Control). Check <strong>on cost</strong> (<code class="cs-mono">r/100+r</code>) vs. <strong>on SP</strong> (<code class="cs-mono">r/100</code>, Q. 27).'
          },
          {
            adj: 'Post-Acq Upstream URP (S → H)',
            q: 'Q. 5, 24.1',
            pg: 'pg 20.8, 51',
            noteHtml: 'Deduct from <strong>S\'s Revenue Profit</strong> (auto-splits H% : MI%) &amp; 100% from Consolidated Inventory.'
          },
          {
            adj: 'Pre-Acq Upstream URP (S → H)',
            q: 'Q. 30',
            pg: 'pg 20.63',
            noteHtml: 'Sale happened <em>before</em> acquisition → deduct from <strong>S\'s Capital Profit</strong> (reduces Capital Reserve H% &amp; MI%) &amp; Current Assets.'
          },
          {
            adj: 'Endorsed Bills Payable',
            q: 'Q. 10',
            pg: 'pg 20.23',
            noteHtml: 'Eliminate <strong>only bills still held in hand</strong> (<code class="cs-mono">45L</code>); endorsed/discounted bills are owed to outsiders—never knock off.'
          },
          {
            adj: 'Cash in Transit',
            q: 'Q. 13',
            pg: 'pg 20.33',
            noteHtml: 'Cancel matched mutual owing (<code class="cs-mono">30k</code>); show the difference (<code class="cs-mono">36k − 30k = 6k</code>) as <strong>Cash in Transit</strong> under Cash &amp; Cash Equivalents.'
          },
          {
            adj: 'Inter-Company Debentures',
            q: 'Q. 24.1',
            pg: 'pg 20.51',
            noteHtml: 'Knock off subsidiary debentures held by H (<code class="cs-mono">280L</code>) against <strong>Long-Term Borrowings</strong> &amp; Non-Current Investments (Jan\'26 PYQ).'
          }
        ]
      },
      {
        group: '4. Special AS 21 Paragraphs (High-ROI Standalone)',
        rows: [
          {
            adj: 'Excess MI Losses (Para 26)',
            q: 'Q. 22',
            pg: 'pg 20.43',
            noteHtml: '<strong>7× tested:</strong> Once MI hits NIL, H absorbs excess losses (<code class="cs-mono">21k + 36k = 57k</code>) &amp; takes 100% of future MI profits until fully recouped. <strong>Goodwill stays constant.</strong>'
          },
          {
            adj: 'Uniform Policy Restatement',
            q: 'Q. 23, 24',
            pg: 'pg 20.45, 47',
            noteHtml: '<strong>Para 20–21:</strong> Adjust closing inv only (ignore opening); gross up debtors (<code class="cs-mono">÷ 99%</code>, not <code class="cs-mono">+1%</code>); write off deferred advt. Mid-year reversal splits pre/post (Q. 24).'
          },
          {
            adj: 'Step Acquisition + Yield PC',
            q: 'Q. 21',
            pg: 'pg 20.42',
            noteHtml: 'Goodwill = <code class="cs-mono">(Old 46% cost + New 54% gross PC) − Net Assets</code> after PPE write-down. TDS &amp; deferred loan only explain discharge—never reduce PC.'
          },
          {
            adj: 'AS 21 + AS 23 Combo & 2/12m',
            q: 'Q. 30',
            pg: 'pg 20.63',
            noteHtml: '1 Feb acq → add only <strong>2/12m</strong> of S\'s Revenue &amp; RM (Para 15/22). Associate (25%) = <strong>Goodwill only</strong> (no line-by-line). Securities Premium = Capital Profit.'
          }
        ]
      },
      {
        group: '5. Consolidated Statement of Profit & Loss',
        rows: [
          {
            adj: 'Sch. III P&L Eliminations',
            q: 'Q. 27',
            pg: 'pg 20.58',
            noteHtml: 'Knock off inter-co Sales, Consultancy, Royalty &amp; Brokerage from Revenue &amp; matching Expense. Net Loss on Investments &amp; Inter-co Dividend inside <strong>Other Income</strong>.'
          },
          {
            adj: 'Dividend Appropriation',
            q: 'Q. 26',
            pg: 'pg 20.56',
            noteHtml: 'Deduct H\'s % share of S\'s dividend (<code class="cs-mono">240L</code>) from combined dividends paid so only H\'s dividend + MI\'s dividend leave the group.'
          },
          {
            adj: 'Subsidiary Net Loss + Pref. Div',
            q: 'Q. 28',
            pg: 'pg 20.60',
            noteHtml: 'Both MI\'s share of loss (<code class="cs-mono">+1,800</code>) and 3m Pre-Acq Loss (<code class="cs-mono">+1,800</code>) are <strong>added back</strong> in Cons. P&amp;L. Transfer 3m Pre-Acq Pref. Dividend (<code class="cs-mono">3,500</code>) to Investment A/c.'
          }
        ]
      }
    ],
    footnote: 'Quick Notes-to-Accounts rule: Skip separate notes for straight 2-number additions with no sub-heads/adjustments—show (H + S) in brackets on the BS face.'
  }
];
