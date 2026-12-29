// One entry per quiz. subject: accounts | law | it | gst
// {id, subject, chapter, title, questions:[
//   {q, options:[..], answer:0, explain, tag?, trap?},   // multiple choice (answer = position, from 0)
//   {q, a, explain, tag?, trap?}                         // descriptive: tap to reveal
// ]}
window.QUIZZES = [
  {
    id: 'it-clubbing-sec60-65',
    subject: 'it',
    chapter: 'Clubbing of Income',
    title: 'Clubbing of Income (Sec 60–65) — 7 Trap Questions',
    questions: [
      {
        tag: 'Sec 61 / 62 · Revocable Transfer',
        q: 'On 1 April 2025, Amit transfers a shop (net annual rent ₹4,00,000) to his friend Rohan with a clause in the deed: “Cannot be revoked for 5 years.” In whose hands will the ₹4,00,000 rent be taxed for PY 2025-26?',
        options: [
          'Rohan’s hands — because the transfer is irrevocable for 5 years',
          'Amit’s hands — clubbed u/s 61 from Day 1',
          'Split equally (₹2,00,000 each) between Amit and Rohan',
          'Rohan’s hands for 5 years, then Amit’s hands from Year 6'
        ],
        answer: 1,
        explain: 'Under Sec 63, any transfer with a take-back clause is a revocable transfer even if the right opens after 5 years. Sec 62 grants an exception only if the transfer is irrevocable for the entire lifetime of the transferee (or beneficiary, for a trust) with ₹0 benefit to the transferor. A fixed 5-year lock-in fails Sec 62, so ₹4,00,000 is clubbed in Amit’s hands from Day 1.',
        trap: 'ICAI Trap: Fixed-year lock-in (3/5/6 years) ≠ lifetime lock-in.'
      },
      {
        tag: 'Sec 64(1)(ii) · Spouse Salary & Relative',
        q: 'Priya’s father owns 100% of ABC Pvt Ltd. The company pays ₹6,00,000 salary to Priya’s husband Rahul (who has no technical or professional qualification). In whose hands is Rahul’s salary taxed?',
        options: [
          'Priya’s father’s hands (since he owns 100%)',
          'Rahul’s own hands (since Rahul is not related to Priya’s father)',
          'Priya’s hands (clubbed u/s 64(1)(ii))',
          'Exempt because it is a family-owned private company'
        ],
        answer: 2,
        explain: 'Under Sec 2(41), Priya’s father is Priya’s lineal ascendant — so Priya is deemed to hold ≥20% substantial interest in ABC Pvt Ltd (along with her relative). Rahul is Priya’s spouse without technical/professional qualifications, so his ₹6,00,000 salary is clubbed in Priya’s hands u/s 64(1)(ii) (never her father’s hands, because Sec 64(1)(ii) only clubs a spouse’s salary).',
        trap: 'ICAI Trap: In-laws are NOT your relative u/s 2(41), but your spouse’s parents ARE your spouse’s relatives!'
      },
      {
        tag: 'Sec 64(1)(iv) · Spouse Gift & Accretion',
        q: 'Husband gifts a ₹10,00,000 Fixed Deposit to his wife without consideration. She earns ₹80,000 interest, reinvests that ₹80,000 in a separate FD, and earns ₹6,400 further interest. How is each amount taxed?',
        options: [
          '₹86,400 clubbed in Husband’s hands; ₹0 in Wife’s hands',
          '₹80,000 clubbed in Husband’s hands; ₹6,400 taxed in Wife’s hands',
          '₹0 clubbed in Husband’s hands; ₹86,400 taxed in Wife’s hands',
          '₹6,400 clubbed in Husband’s hands; ₹80,000 taxed in Wife’s hands'
        ],
        answer: 1,
        explain: 'First-generation income on the gifted FD (₹80,000) is clubbed in the Husband’s hands u/s 64(1)(iv). Reinvested interest earning ₹6,400 is “income on income” (accretion) — for a spouse (or son’s wife), clubbing stops at the first generation, so ₹6,400 is taxed in the Wife’s own hands.',
        trap: 'Compare with Minor Child: For a minor, passive income on their own income IS clubbed (except Sec 80U).'
      },
      {
        tag: 'Expl. 3 to Sec 64 · Business Out of Gift',
        q: 'Wife starts a business on 1 April 2025 with ₹4,00,000 of her own capital. On 1 July 2025, her husband gifts ₹6,00,000, which she invests in the business. Total profit for PY 2025-26 is ₹5,00,000. How much profit is clubbed in the Husband’s hands for PY 2025-26?',
        options: [
          '₹3,00,000 (60% of ₹5,00,000)',
          '₹2,25,000 (time-weighted for 9 months)',
          '₹0',
          '₹5,00,000 (entire business profit)'
        ],
        answer: 2,
        explain: 'Under Explanation 3 to Sec 64(1), the formula uses Gifted Capital and Total Capital as on the 1st day of the previous year (1 April 2025). Since gifted capital in the business on 1 April 2025 was ₹0, the clubbed profit for PY 2025-26 is ₹0. Clubbing will begin from PY 2026-27 (60% ratio if no withdrawals).',
        trap: 'Always check capital balance on 1st April — mid-year gifts (even 2 April) give ₹0 clubbing in Year 1.'
      },
      {
        tag: 'Cross-Transfer · Same Rate',
        q: 'On 1 April 2025, Ramesh gifts ₹12,00,000 (10% debentures) to his brother Suresh’s wife, and Suresh gifts ₹8,00,000 (10% debentures) to Ramesh’s wife. How much interest is clubbed in Ramesh’s hands, and how much is taxed in Suresh’s wife’s hands?',
        options: [
          '₹1,20,000 in Ramesh’s hands; ₹0 in Suresh’s wife’s hands',
          '₹80,000 in Ramesh’s hands; ₹40,000 in Suresh’s wife’s hands',
          '₹80,000 in Ramesh’s hands; ₹0 in Suresh’s wife’s hands',
          '₹1,00,000 in Ramesh’s hands; ₹20,000 in Suresh’s wife’s hands'
        ],
        answer: 1,
        explain: 'Under CIT v. Keshavji Morarji, the intimately connected cross-transfer is matched up to the lower asset value (₹8,00,000). So Ramesh is taxed on 10% of ₹8,00,000 = ₹80,000 (as indirect gift to his own wife). Suresh is similarly taxed on ₹80,000, leaving the unmatched excess ₹4,00,000 interest (10% × ₹4,00,000 = ₹40,000) taxed in Suresh’s wife’s own hands.',
        trap: 'Never club the unmatched excess — only the reciprocal lower principal is caught.'
      },
      {
        tag: 'Sec 64(1A) · Minor Child (115BAC)',
        q: 'A minor son (age 14) earns ₹4,00,000 from a singing contest and deposits it into a Fixed Deposit earning ₹28,000 interest during PY 2025-26. His father (higher income) is under the default tax regime u/s 115BAC. How much is clubbed in the father’s hands?',
        options: [
          '₹0 (since the source money came from singing talent)',
          '₹26,500 (₹28,000 less ₹1,500 u/s 10(32))',
          '₹28,000',
          '₹4,28,000'
        ],
        answer: 2,
        explain: 'The ₹4,00,000 singing income is exempt from clubbing (skill/talent exception) and taxed in the minor’s hands. However, the ₹28,000 FD interest is passive income and IS clubbed in the father’s hands u/s 64(1A) (unlike a spouse). Because the father is under default regime u/s 115BAC, Sec 10(32) exemption of ₹1,500 is NOT allowed, so the full ₹28,000 is clubbed.',
        trap: 'Double Trap: (1) Minor’s FD interest on talent income IS clubbed. (2) Sec 10(32) = ₹0 under 115BAC.'
      },
      {
        tag: 'Cross-Transfer · Different Assets & Values (ICAI Illustration)',
        q: 'On 1 April 2025:\n• Mr. Vasudevan gifts ₹5,00,000 cash to Mrs. Rajesh (his brother Rajesh’s wife). She immediately invests it in a 12% p.a. Fixed Deposit.\n• On the same day, Mr. Rajesh gifts a let-out house property worth ₹4,00,000 to Mrs. Vasudevan (annual rent ₹60,000; municipal tax = ₹0).\n\nFind the income (with Head of Income) for Mr. Vasudevan, Mr. Rajesh, and Mrs. Rajesh.',
        options: [
          'Vasudevan: ₹60,000 (HP) · Rajesh: ₹48,000 (IFOS) · Mrs. Rajesh: ₹12,000 (IFOS)',
          'Vasudevan: ₹42,000 (HP) · Rajesh: ₹48,000 (IFOS) · Mrs. Rajesh: ₹12,000 (IFOS)',
          'Vasudevan: ₹48,000 (IFOS) · Rajesh: ₹42,000 (HP) · Mrs. Rajesh: ₹12,000 (IFOS)',
          'Vasudevan: ₹42,000 (HP) · Rajesh: ₹60,000 (IFOS) · Mrs. Rajesh: ₹0'
        ],
        answer: 1,
        explain: 'Step 1 — Match the lower principal: ₹5,00,000 vs ₹4,00,000 → matched asset value is ₹4,00,000.\nStep 2 — Club each wife’s actual return into HER OWN husband’s hands:\n• Mr. Vasudevan: Net HP income from Mrs. Vasudevan’s house = ₹60,000 − 30% u/s 24(a) = ₹42,000 (HP) (allowed in both Old & 115BAC regimes).\n• Mr. Rajesh: 12% × matched ₹4,00,000 = ₹48,000 (IFOS).\n• Mrs. Rajesh: 12% × unmatched excess ₹1,00,000 = ₹12,000 (IFOS).',
        trap: 'Remember: Compare principal (₹5L vs ₹4L), compute net income first (₹60k − 30%), and tax each wife’s return in her OWN husband’s hands.'
      }
    ]
  },
  {
    id: 'it-pgbp-master-39',
    subject: 'it',
    chapter: 'PGBP',
    title: 'PGBP — Final 1.5-Day Master Revision & Quiz',
    subtitle: '6 modular blocks · 39 fresh-number questions · Key-pointer cheat cards inside every block. Items marked ★ Trap come straight from your Mistake Log.',
    blocks: [
      {
        id: 'b1',
        pill: '1. 44AD/ADA/AE (7)',
        title: 'Block 1 — Presumptive Income (44AD, 44ADA, 44AE)',
        subtitle: 'Eligibility, cash limits, notional WDV, lock-in & 40(b) crossovers',
        pointers: [
          '44AD: Resident Ind / HUF / Firm (not LLP). Excludes commission, agency, profession, GTA. Limit ₹2 Cr (₹3 Cr if cash receipts ≤ 5%). Rates: 6% digital / 8% cash. No 40(b).',
          '44AD WDV: Dep is deemed allowed → reduce WDV every year (matters on exit or sale u/s 50).',
          '44AD(4) Lock-out: Opt-out AY + 5 subsequent AYs (6 AYs total out). Books + audit apply only if Total Income > BEL.',
          '44ADA: Resident Ind / Firm (not LLP), specified profession. Limit ₹50L (₹75L if cash receipts ≤ 5%). Rate: 50%. No 40(b). No 5-year lock-in.',
          '44AE: Any assessee (LLP eligible!) owning ≤ 10 goods carriages at any time. Heavy (>12 MT): ₹1,000 × exact ton × month (or part). Light: ₹7,500 × month (or part). 40(b) IS allowed. No BEL shield if lower declared.'
        ],
        questions: [
          {
            id: 'b1q1', num: '1.1', tag: '44AD Eligibility',
            q: 'Which of these is NOT eligible for Sec 44AD?',
            fields: [
              { key: 'b1q1', type: 'select', label: 'Select option', expect: 'llp', options: [
                { value: 'ind', label: 'Resident individual retail trader' },
                { value: 'firm', label: 'Resident partnership firm manufacturing furniture' },
                { value: 'llp', label: 'Resident LLP trading in electronics' },
                { value: 'huf', label: 'Resident HUF running a bakery' }
              ]}
            ],
            explain: 'LLP is excluded from Sec 44AD.'
          },
          {
            id: 'b1q2', num: '1.2', tag: '44AD ₹3 Cr & 6%/8%',
            q: 'An eligible firm has turnover of ₹2,40,00,000 with ₹10,00,000 received in cash and the rest via UPI/NEFT. Compute minimum presumptive income u/s 44AD.',
            fields: [
              { key: 'b1q2', type: 'number', label: 'Minimum 44AD income (₹)', placeholder: 'Enter amount (₹)', expect: 1460000 }
            ],
            explain: 'Cash = 4.17% (≤ 5%), so ₹3 Cr applies. (₹2.3 Cr × 6% = ₹13,80,000) + (₹10L × 8% = ₹80,000) = ₹14,60,000.'
          },
          {
            id: 'b1q3', num: '1.3', tag: '44AD Notional WDV',
            q: 'Machine bought on 1 Apr 2024 for ₹8,00,000 (15% block). Stayed in 44AD for FY 2024-25 & FY 2025-26. On 1 Jun 2026, exit 44AD and sell it (only asset in block) for ₹6,50,000.',
            fields: [
              { key: 'b1q3a', type: 'number', label: 'Opening WDV on 1 Apr 2026 (₹)', placeholder: 'Enter amount (₹)', expect: 578000 },
              { key: 'b1q3b', type: 'number', label: 'STCG u/s 50 (₹)', placeholder: 'Enter amount (₹)', expect: 72000 }
            ],
            explain: 'WDV = ₹8L × 0.85 × 0.85 = ₹5,78,000. STCG u/s 50 = ₹6,50,000 − ₹5,78,000 = ₹72,000.'
          },
          {
            id: 'b1q4', num: '1.4', tag: '44AD(4) Lock-out', trap: true,
            q: 'A firm opts into 44AD in AY 2025-26, then opts out in AY 2026-27. What is the earliest AY it can re-enter Sec 44AD (bare Act)?',
            fields: [
              { key: 'b1q4', type: 'select', label: 'Earliest re-entry AY', expect: '3233', options: [
                { value: '3031', label: 'AY 2030-31' },
                { value: '3132', label: 'AY 2031-32' },
                { value: '3233', label: 'AY 2032-33' }
              ]}
            ],
            explain: 'AY 2032-33 (opt-out AY 2026-27 + 5 subsequent AYs: 27-28, 28-29, 29-30, 30-31, 31-32).'
          },
          {
            id: 'b1q5', num: '1.5', tag: '44AD(5) BEL Check', trap: true,
            q: 'Mr. K (age 30, no other income) opts out of 44AD in FY 2025-26 and declares actual profit of ₹2,10,000. Are books (44AA) & tax audit (44AB) mandatory?',
            fields: [
              { key: 'b1q5', type: 'select', label: 'Mandatory?', expect: 'no', options: [
                { value: 'yes', label: 'Yes, both mandatory' },
                { value: 'no', label: 'No, neither mandatory' }
              ]}
            ],
            explain: 'No, neither. ₹2,10,000 does not exceed BEL.'
          },
          {
            id: 'b1q6', num: '1.6', tag: '44ADA — ₹75L, 40(b) & Lock-in',
            q: 'A CA partnership firm has gross receipts of ₹64,00,000 (cash ₹2,00,000) and opts for 44ADA.',
            fields: [
              { key: 'b1q6a', type: 'number', label: 'Min deemed profit (₹)', placeholder: 'Enter amount (₹)', expect: 3200000 },
              { key: 'b1q6b', type: 'select', label: 'Separate 40(b) allowed?', expect: 'no', options: [{ value: 'yes', label: 'Yes' }, { value: 'no', label: 'No' }] },
              { key: 'b1q6c', type: 'select', label: '5-yr lock-in if opts out?', expect: 'no', options: [{ value: 'yes', label: 'Yes' }, { value: 'no', label: 'No' }] }
            ],
            explain: '50% × ₹64L = ₹32,00,000; separate 40(b) = No; 5-yr lock-in = No.'
          },
          {
            id: 'b1q7', num: '1.7', tag: '44AE — Tonnage, Part-Month & 40(b)',
            q: 'A transport LLP owns 1 heavy goods vehicle (15.4 MT) for 8 months 5 days, and 2 light goods vehicles for 3 months 2 days. Deed-authorised working-partner salary paid = ₹1,00,000.',
            fields: [
              { key: 'b1q7a', type: 'number', label: 'Presumptive income before 40(b) (₹)', placeholder: 'Enter amount (₹)', expect: 198600 },
              { key: 'b1q7b', type: 'number', label: 'Net PGBP after 40(b) (₹)', placeholder: 'Enter amount (₹)', expect: 98600 }
            ],
            explain: 'Heavy (9 mo): 15.4 × ₹1,000 × 9 = ₹1,38,600. Light (4 mo): 2 × ₹7,500 × 4 = ₹60,000. Total = ₹1,98,600. Less 40(b) ₹1L = ₹98,600.'
          }
        ]
      },
      {
        id: 'b2',
        pill: '2. 44AA/44AB (6)',
        title: 'Block 2 — Accounts, Records & Tax Audit (44AA, 44AB, 271A/B/AAD)',
        subtitle: 'ALL 3 vs. ANY 1, Rule 6F, retention, 5% cash both-sides, 3CA/3CB & penalties',
        pointers: [
          '44AA Specified Profession (Rule 6F): Gross receipts > ₹1.5L in ALL 3 preceding PYs. Books: cash book, journal (mercantile), ledger, bills > ₹25, expense bills > ₹50 (+ doctors: Form 3C + drug stock). If Rule 6F drops off, ALWAYS run Step 2 (44AA(2))!',
          '44AA(2) General "such books": Triggered in ANY 1 of 3 preceding PYs → Ind/HUF: ₹2.5L income / ₹25L T/O; Others (Firm/LLP/Co): ₹1.2L income / ₹10L T/O.',
          'Retention: 6 years from end of relevant AY (not PY!). Penalties: 271A = ₹25,000; 271AAD = 100% of false/omitted entry.',
          '44AB(a) Business Audit: ₹1 Cr (jumps to ₹10 Cr only if both cash receipts ≤ 5% of total receipts AND cash payments ≤ 5% of total payments; loans/capital included in denominator; bearer cheque = cash).',
          'Forms / Dates / 271B: 3CA+3CD (already audited under Co/LLP Act); 3CB+3CD (no other-law audit). Due: 30 Sep (1 mo before 31 Oct ROI). Revision of 3CD till end of relevant AY. Penalty 271B = lower of 0.5% T/O or ₹1,50,000.'
        ],
        questions: [
          {
            id: 'b2q1', num: '2.1', tag: '44AA Drop-off Step 2', trap: true,
            q: 'A lawyer (individual) had gross receipts: PY-3 = ₹2.0L, PY-2 = ₹1.2L, PY-1 = ₹3.1L (PY-1 net income = ₹2.7L). Current PY requirement?',
            fields: [
              { key: 'b2q1', type: 'select', label: 'Books requirement', expect: 'such', options: [
                { value: 'rule6f', label: 'Rule 6F prescribed books' },
                { value: 'such', label: 'General "such books" (Sec 44AA(2))' },
                { value: 'none', label: 'No books required' }
              ]}
            ],
            explain: 'PY-2 is ₹1.2L (≤ ₹1.5L) so Rule 6F drops off. Step 2 catches PY-1 net income ₹2.7L (> ₹2.5L) → general "such books" u/s 44AA(2).'
          },
          {
            id: 'b2q2', num: '2.2', tag: 'Rule 6F Tiny Limits',
            q: 'Under Rule 6F (for a specified professional crossing ₹1.5L in all 3 PYs), enter the minimum ₹ thresholds for keeping:',
            fields: [
              { key: 'b2q2a', type: 'number', label: 'Carbon copies of bills issued above (₹)', placeholder: 'Enter amount (₹)', expect: 25 },
              { key: 'b2q2b', type: 'number', label: 'Original expense bills above (₹)', placeholder: 'Enter amount (₹)', expect: 50 }
            ],
            explain: 'Carbon copies issued > ₹25; original expense bills > ₹50.'
          },
          {
            id: 'b2q3', num: '2.3', tag: '44AA Retention Date', trap: true,
            q: 'For FY 2025-26 (AY 2026-27), books of account must be kept until what exact date?',
            fields: [
              { key: 'b2q3', type: 'date', label: 'Keep books till', placeholder: 'DD Mon YYYY', day: '31', months: ['mar', '03', '/3'], year: '2033' }
            ],
            explain: '31 Mar 2033 (6 yrs from end of AY 2026-27 = 31 Mar 2027).'
          },
          {
            id: 'b2q4', num: '2.4', tag: '44AB(a) 5% Both-Sides Test',
            q: 'Turnover = ₹7 Cr. Total receipts = ₹10 Cr (includes ₹3 Cr loan): cash ₹25L + non-A/c payee cheque ₹30L. Total payments = ₹8 Cr: cash ₹32L (rest NEFT).',
            fields: [
              { key: 'b2q4r', type: 'number', label: 'Cash receipts %', placeholder: 'Enter %', expect: 5.5, tol: 0.1 },
              { key: 'b2q4p', type: 'number', label: 'Cash payments %', placeholder: 'Enter %', expect: 4, tol: 0.1 },
              { key: 'b2q4a', type: 'select', label: 'Audit mandatory?', expect: 'yes', options: [{ value: 'yes', label: 'Yes' }, { value: 'no', label: 'No' }] }
            ],
            explain: 'Receipts = ₹55L / ₹10 Cr = 5.5% (FAIL); Payments = ₹32L / ₹8 Cr = 4%. Both must pass → limit stays ₹1 Cr → Yes.'
          },
          {
            id: 'b2q5', num: '2.5', tag: '3CA/3CB & Due Date', trap: true,
            q: 'A sole proprietor (no other-law audit) has turnover of ₹12 Cr in FY 2025-26 (non-TP).',
            fields: [
              { key: 'b2q5a', type: 'select', label: 'Forms to file', expect: '3cb', options: [{ value: '3ca', label: '3CA + 3CD' }, { value: '3cb', label: '3CB + 3CD' }] },
              { key: 'b2q5b', type: 'date', label: 'Filing due date', placeholder: 'DD Mon YYYY', day: '30', months: ['sep', '09', '/9'], year: '2026' }
            ],
            explain: '3CB + 3CD (no other-law audit), due 30 Sep 2026.'
          },
          {
            id: 'b2q6', num: '2.6', tag: 'Penalties — 271B & 271AAD', trap: true,
            q: '(a) Turnover ₹2.6 Cr, fails to file tax audit report (no reasonable cause).\n(b) Omits a ₹3,00,000 sales entry to evade tax.',
            fields: [
              { key: 'b2q6a', type: 'number', label: '(a) Sec 271B penalty (₹)', placeholder: 'Enter amount (₹)', expect: 130000 },
              { key: 'b2q6b', type: 'number', label: '(b) Sec 271AAD penalty (₹)', placeholder: 'Enter amount (₹)', expect: 300000 }
            ],
            explain: '271B = lower of 0.5% × ₹2.6 Cr (₹1,30,000) or ₹1,50,000 → ₹1,30,000. 271AAD = 100% = ₹3,00,000.'
          }
        ]
      },
      {
        id: 'b3',
        pill: '3. 40(a) & 40A (8)',
        title: 'Block 3 — Sec 40(a) & 40A Series (TDS & Anti-Abuse)',
        subtitle: '40(a)(i), (ia), (iii), (v), 201(1) proviso, 40A(2), 40A(3)/(3A), 6DD & 40A(7)',
        pointers: [
          '40(a)(i) Non-Resident: 100% disallowed if TDS not deducted/paid by 139(1). Timing (allowed when deposited).',
          '40(a)(ia) Resident: 30% disallowed if TDS not deducted/paid by 139(1). Timing. 201(1) Proviso (Form 26A): deemed paid on date payee furnishes ROI (compare vs payer\'s 139(1) due date!).',
          '40(a)(iii) Salary outside India / NR: 100% PERMANENT disallowance (no later claim back!).',
          '40(a)(v) Tax on non-monetary perq: Disallowed to employer (exempt to employee u/s 10(10CC)).',
          '40A(2): Specified person (≥20% substantial interest) → disallow excess over FMV only.',
          '40A(3) / (3A): Cash > ₹10,000 to 1 person in 1 day (₹35,000 goods carriage) → 100% disallowed. Prior-yr liability paid in cash → deemed PGBP u/s 40A(3A). Rule 6DD exempts farmers, bank holidays, govt, etc.',
          '40A(7) Gratuity: Only approved fund or actually due & payable allowed.'
        ],
        questions: [
          {
            id: 'b3q1', num: '3.1', tag: '40(a)(i) NR',
            q: 'Firm pays ₹3,00,000 taxable royalty to a non-resident without deducting TDS. How much is disallowed in FY 2025-26?',
            fields: [
              { key: 'b3q1', type: 'number', label: 'Disallowed (₹)', placeholder: 'Enter amount (₹)', expect: 300000 }
            ],
            explain: '₹3,00,000 (100%) disallowed u/s 40(a)(i).'
          },
          {
            id: 'b3q2', num: '3.2', tag: '40(a)(ia) Resident', trap: true,
            q: 'Firm pays ₹5,00,000 brokerage to a resident, deducts TDS on 31 Mar 2026, deposits TDS on 20 Nov 2026 (ROI due 31 Oct 2026). How much is disallowed in FY 2025-26?',
            fields: [
              { key: 'b3q2', type: 'number', label: 'Disallowed in FY 2025-26 (₹)', placeholder: 'Enter amount (₹)', expect: 150000 }
            ],
            explain: '₹1,50,000 (30%) disallowed in FY 2025-26 (allowed back when deposited).'
          },
          {
            id: 'b3q3', num: '3.3', tag: '40(a)(ia) + 201(1) Proviso', trap: true,
            q: 'Company (ROI due 31 Oct 2026) fails to deduct TDS on ₹2,00,000 resident fee. Payee files ROI, pays tax & gives Form 26A on 15 Jul 2026. Disallowed in FY 2025-26?',
            fields: [
              { key: 'b3q3', type: 'number', label: 'Disallowed in FY 2025-26 (₹)', placeholder: 'Enter amount (₹)', expect: 0 }
            ],
            explain: '₹0 disallowed. Deemed paid on 15 Jul 2026 (payee ROI date), which is ≤ payer\'s 31 Oct 2026 due date.'
          },
          {
            id: 'b3q4', num: '3.4', tag: '40(a)(iii) NR Salary', trap: true,
            q: 'Company pays ₹8,00,000 taxable salary to an NR outside India without TDS. It deposits the TDS next year. Can it claim ₹8L back next year?',
            fields: [
              { key: 'b3q4', type: 'select', label: 'Claimable next year?', expect: 'no', options: [
                { value: 'yes', label: 'Yes (timing disallowance)' },
                { value: 'no', label: 'No (permanent disallowance)' }
              ]}
            ],
            explain: 'No — permanent disallowance u/s 40(a)(iii).'
          },
          {
            id: 'b3q5', num: '3.5', tag: '40(a)(v) Non-Monetary Perq', trap: true,
            q: 'Employer pays ₹75,000 tax on employee\'s non-monetary perquisite (company car).',
            fields: [
              { key: 'b3q5a', type: 'select', label: 'Allowed to employer?', expect: 'no', options: [{ value: 'yes', label: 'Yes' }, { value: 'no', label: 'No (disallowed)' }] },
              { key: 'b3q5b', type: 'select', label: 'Taxable to employee?', expect: 'no', options: [{ value: 'yes', label: 'Yes' }, { value: 'no', label: 'No (exempt u/s 10(10CC))' }] }
            ],
            explain: 'Employer: No (40(a)(v)) · Employee: No (exempt u/s 10(10CC)).'
          },
          {
            id: 'b3q6', num: '3.6', tag: '40A(2) Specified Person',
            q: 'Company pays ₹6,50,000 to a director\'s brother for services whose FMV is ₹5,00,000. Disallowed u/s 40A(2)?',
            fields: [
              { key: 'b3q6', type: 'number', label: 'Disallowed (₹)', placeholder: 'Enter amount (₹)', expect: 150000 }
            ],
            explain: 'Only excess over FMV: ₹6,50,000 − ₹5,00,000 = ₹1,50,000.'
          },
          {
            id: 'b3q7', num: '3.7', tag: '40A(3), (3A) & Rule 6DD',
            q: '(a) Paid ₹7,000 + ₹4,500 cash on same day to Supplier Z (2 bills).\n(b) Paid ₹28,000 cash to a goods transporter for truck hire.',
            fields: [
              { key: 'b3q7a', type: 'number', label: '(a) Disallowed (₹)', placeholder: 'Enter amount (₹)', expect: 11500 },
              { key: 'b3q7b', type: 'number', label: '(b) Disallowed (₹)', placeholder: 'Enter amount (₹)', expect: 0 }
            ],
            explain: '(a) ₹11,500 (100% disallowed; aggregate > ₹10k). (b) ₹0 (₹35k transporter limit).'
          },
          {
            id: 'b3q8', num: '3.8', tag: '40A(7) Gratuity',
            q: 'Company sets aside ₹3,00,000 provision for an unapproved gratuity fund (not payable yet). Allowed u/s 40A(7)?',
            fields: [
              { key: 'b3q8', type: 'number', label: 'Allowed (₹)', placeholder: 'Enter amount (₹)', expect: 0 }
            ],
            explain: '₹0 allowed — unapproved & not yet due/payable.'
          }
        ]
      },
      {
        id: 'b4',
        pill: '4. 40(b) (8)',
        title: 'Block 4 — Sec 40(b) (Firms & LLPs)',
        subtitle: 'Deed rate, retro clauses, capacities, no-netting, Book Profit & Book Loss',
        pointers: [
          'Interest: Lower of deed rate or 12% p.a. simple interest (capital + loan). Post-deed period only (no retro!). Different capacity (Exp 1 & 2) → no 40(b) cap. Never net off interest on drawings (stays in Book Profit).',
          'Remuneration: Working partner only · deed-authorised · exact ₹ or formula (Circular 739) · post-deed only.',
          'Book Profit (Exp 3): PGBP only — subtract IFOS (FD interest), HP, CG! Replace book dep with CY + b/f unab dep u/s 32(2). Ignore b/f business loss. Add back full partner rem + excess interest.',
          'FA 2024 Slab: First ₹6L (or loss) → higher of ₹3L or 90%; Balance → 60%.',
          'Mirror: Only allowed part taxed to partner u/s 28(v). Once 40(b) applies, AO cannot invoke 40A(2).'
        ],
        questions: [
          {
            id: 'b4q1', num: '4.1', tag: 'Deed Rate vs. 12%',
            q: 'Capital = ₹12,00,000. Deed authorises 8% p.a., firm pays 12% (₹1,44,000).',
            fields: [
              { key: 'b4q1a', type: 'number', label: 'Allowed (₹)', placeholder: 'Enter amount (₹)', expect: 96000 },
              { key: 'b4q1b', type: 'number', label: 'Disallowed (₹)', placeholder: 'Enter amount (₹)', expect: 48000 }
            ],
            explain: '8% deed cap = ₹96,000 allowed; extra ₹48,000 disallowed.'
          },
          {
            id: 'b4q2', num: '4.2', tag: 'Retrospective Deed', trap: true,
            q: 'Deed silent till 31 Dec 2025. Amended on 1 Jan 2026 allowing 12% p.a. on ₹10L retrospectively from 1 Apr 2025. Firm credits ₹1,20,000.',
            fields: [
              { key: 'b4q2a', type: 'number', label: 'Allowed (₹)', placeholder: 'Enter amount (₹)', expect: 30000 },
              { key: 'b4q2b', type: 'number', label: 'Disallowed (₹)', placeholder: 'Enter amount (₹)', expect: 90000 }
            ],
            explain: 'Only Jan–Mar (3 mo): ₹10L × 12% × 3/12 = ₹30,000 allowed; ₹90,000 disallowed.'
          },
          {
            id: 'b4q3', num: '4.3', tag: 'Vague Deed Quantification', trap: true,
            q: 'Deed says "working partner salary as mutually agreed each year". Firm pays ₹4,00,000 (Book Profit = ₹10L). Allowed u/s 40(b)?',
            fields: [
              { key: 'b4q3', type: 'number', label: 'Allowed (₹)', placeholder: 'Enter amount (₹)', expect: 0 }
            ],
            explain: '₹0 allowed (Circular 739 — need exact ₹ or formula).'
          },
          {
            id: 'b4q4', num: '4.4', tag: 'Sleeping Partner',
            q: 'Deed-authorised payment to a non-working partner: interest ₹60,000 (at 10%) + salary ₹1,50,000.',
            fields: [
              { key: 'b4q4a', type: 'number', label: 'Allowed interest (₹)', placeholder: 'Enter amount (₹)', expect: 60000 },
              { key: 'b4q4b', type: 'number', label: 'Allowed salary (₹)', placeholder: 'Enter amount (₹)', expect: 0 }
            ],
            explain: 'Sleeping partner: interest ₹60,000 allowed; salary ₹0 allowed.'
          },
          {
            id: 'b4q5', num: '4.5', tag: 'Matching of Capacity',
            q: 'Mr. S is a partner in his representative capacity (for his HUF). He lends ₹10L from his personal account @ 16% p.a. Does Sec 40(b) 12% cap apply?',
            fields: [
              { key: 'b4q5', type: 'select', label: '40(b) cap applies?', expect: 'no', options: [{ value: 'yes', label: 'Yes' }, { value: 'no', label: 'No' }] }
            ],
            explain: 'No. Representative partner ≠ personal loan capacity.'
          },
          {
            id: 'b4q6', num: '4.6', tag: 'Interest on Drawings',
            q: 'Partner capital = ₹10L. Firm pays ₹1,40,000 interest (14%) and charges ₹25,000 interest on drawings.',
            fields: [
              { key: 'b4q6a', type: 'number', label: 'Interest disallowed u/s 40(b) (₹)', placeholder: 'Enter amount (₹)', expect: 20000 },
              { key: 'b4q6b', type: 'select', label: '₹25,000 in Book Profit?', expect: 'stays', options: [{ value: 'deduct', label: 'Deduct' }, { value: 'stays', label: 'Stays (PGBP income)' }] }
            ],
            explain: 'No netting: excess 2% = ₹20,000 disallowed; ₹25k stays in Book Profit.'
          },
          {
            id: 'b4q7', num: '4.7', tag: 'Book Profit & Slab Math', trap: true,
            q: 'Net Profit = ₹3,50,000 after debiting: book dep ₹60,000, working-partner rem ₹5,00,000, partner int @ 15% on ₹8L (₹1,20,000). Credited: FD interest ₹40,000. Tax dep u/s 32: CY ₹80,000 + b/f unab dep ₹50,000. B/f bus loss = ₹1,50,000.',
            fields: [
              { key: 'b4q7a', type: 'number', label: 'Book Profit (₹)', placeholder: 'Enter amount (₹)', expect: 764000 },
              { key: 'b4q7b', type: 'number', label: 'Max permissible rem (₹)', placeholder: 'Enter amount (₹)', expect: 638400 }
            ],
            explain: 'BP = 3.5L + 60k − 80k − 50k − 40k + 5L + 24k = ₹7,64,000. Max rem = ₹5,40,000 + 60% × ₹1,64,000 = ₹6,38,400.'
          },
          {
            id: 'b4q8', num: '4.8', tag: 'Book Loss Floor',
            q: 'Firm has Book Loss of ₹(2,20,000). Actual deed-authorised working-partner rem = ₹3,50,000.',
            fields: [
              { key: 'b4q8a', type: 'number', label: 'Allowed rem (₹)', placeholder: 'Enter amount (₹)', expect: 300000 },
              { key: 'b4q8b', type: 'number', label: 'Final PGBP loss (positive ₹)', placeholder: 'Enter amount (₹)', expect: 520000 }
            ],
            explain: 'Floor = ₹3,00,000 allowed. Final PGBP loss = ₹2,20,000 + ₹3,00,000 = ₹5,20,000.'
          }
        ]
      },
      {
        id: 'b5',
        pill: '5. 41 & 43 (5)',
        title: 'Block 5 — Sec 41, 43A, 43CB & 43CA',
        subtitle: 'Deemed PGBP clawbacks, forex actual-payment rule, service contracts & stock L&B',
        pointers: [
          '41(1): Earlier deduction recovered / waived = deemed PGBP even after closure. Successor IS taxed.',
          '41(3): Sci research asset sold directly = lower of (sale price, dedn claimed) as PGBP; excess above cost = CG.',
          '41(4): Bad debt recovered = Recovered − Earlier Disallowed. Successor NOT taxed.',
          '43A: Foreign currency asset loan → adjust block ONLY on actual payment (overrides AS-11 accrual).',
          '43CB: Service contract ≤ 90 days → Project Completion Method. Indeterminate acts → SLM.',
          '43CA: Stock-in-trade L&B: 110% tolerance; non-cash part payment locks agreement-date SDV.'
        ],
        questions: [
          {
            id: 'b5q1', num: '5.1', tag: '41(1) Remission', trap: true,
            q: 'Earlier deduction claimed for ₹6,00,000 creditor. After business is discontinued, creditor settles for ₹3,80,000. Taxable u/s 41(1)?',
            fields: [
              { key: 'b5q1', type: 'number', label: 'Taxable u/s 41(1) (₹)', placeholder: 'Enter amount (₹)', expect: 220000 }
            ],
            explain: '₹6,00,000 − ₹3,80,000 = ₹2,20,000 taxable even after closure.'
          },
          {
            id: 'b5q2', num: '5.2', tag: '41(3) Sci Research Asset',
            q: 'Machine bought for scientific research for ₹8,00,000 (100% deducted u/s 35) is sold directly for ₹9,50,000.',
            fields: [
              { key: 'b5q2a', type: 'number', label: 'PGBP u/s 41(3) (₹)', placeholder: 'Enter amount (₹)', expect: 800000 },
              { key: 'b5q2b', type: 'number', label: 'Capital Gain (₹)', placeholder: 'Enter amount (₹)', expect: 150000 }
            ],
            explain: 'PGBP u/s 41(3) = ₹8,00,000; Capital Gain = ₹1,50,000.'
          },
          {
            id: 'b5q3', num: '5.3', tag: '41(4) Bad Debt Recovery', trap: true,
            q: 'Wrote off ₹4,00,000 bad debt; AO allowed only ₹2,50,000. Next year firm recovers ₹3,20,000. Taxable u/s 41(4)?',
            fields: [
              { key: 'b5q3', type: 'number', label: 'Taxable u/s 41(4) (₹)', placeholder: 'Enter amount (₹)', expect: 170000 }
            ],
            explain: '₹3,20,000 recovered − ₹1,50,000 earlier disallowed = ₹1,70,000.'
          },
          {
            id: 'b5q4', num: '5.4', tag: '43A Forex Timing', trap: true,
            q: 'Imported machine on $20,000 supplier credit (₹82/$). On 31 Mar 2026: ₹85/$ (unpaid). Paid next FY at ₹84/$.',
            fields: [
              { key: 'b5q4a', type: 'number', label: 'Added to block FY 2025-26 (₹)', placeholder: 'Enter amount (₹)', expect: 0 },
              { key: 'b5q4b', type: 'number', label: 'Added to block FY 2026-27 (₹)', placeholder: 'Enter amount (₹)', expect: 40000 }
            ],
            explain: '₹0 in FY 2025-26 (unpaid); ₹40,000 in FY 2026-27 ($20k × ₹2).'
          },
          {
            id: 'b5q5', num: '5.5', tag: '43CB Service Contract', trap: true,
            q: 'A 75-day service contract spans year-end. Which method applies u/s 43CB?',
            fields: [
              { key: 'b5q5', type: 'select', label: 'Method', expect: 'pcm', options: [
                { value: 'poc', label: 'Percentage of Completion Method' },
                { value: 'pcm', label: 'Project Completion Method' },
                { value: 'slm', label: 'Straight Line Method (SLM)' }
              ]}
            ],
            explain: 'Project Completion Method (duration ≤ 90 days).'
          }
        ]
      },
      {
        id: 'b6',
        pill: '6. Sec 36 (5)',
        title: 'Block 6 — Sec 36 High-Yield Deductions',
        subtitle: 'Health ins., bonus, interest on borrowed capital, ZCB, NPS, EE PF/ESI & family planning',
        pointers: [
          '36(1)(ib): Employee health insurance → non-cash only. 36(1)(ii): Bonus/commission → allowed even above Bonus Act limit (u/s 43B).',
          '36(1)(iii): Loan to pay income tax → disallowed. Pre-put-to-use → capitalised. Own capital → disallowed for proprietor (allowed u/s 40(b) for firm/LLP).',
          '36(1)(iiia) ZCB: Amortise discount over calendar months (≥ 15 days = 1 month).',
          '36(1)(iva) ER NPS: Lower of actual or 14% of Basic + DA(R) (FA 2024; u/s 43B).',
          '36(1)(va) EE PF/ESI: Must deposit by respective Act due date (15th next month) — 43B does not rescue!',
          '36(1)(ix) Family Planning: Company only. Capital = 1/5th × 5 yrs (indefinite c/f like unab dep).'
        ],
        questions: [
          {
            id: 'b6q1', num: '6.1', tag: '36(1)(ib) & 36(1)(iii)',
            q: '(a) Paid ₹40,000 employee health insurance in cash.\n(b) Interest ₹25,000 on loan taken to pay income tax.',
            fields: [
              { key: 'b6q1a', type: 'select', label: '(a) Allowed?', expect: 'no', options: [{ value: 'yes', label: 'Yes' }, { value: 'no', label: 'No' }] },
              { key: 'b6q1b', type: 'select', label: '(b) Allowed?', expect: 'no', options: [{ value: 'yes', label: 'Yes' }, { value: 'no', label: 'No' }] }
            ],
            explain: 'Both No: health insurance must be non-cash; loan to pay income tax is disallowed.'
          },
          {
            id: 'b6q2', num: '6.2', tag: '36(1)(va) vs. 36(1)(iv)',
            q: 'Employer deposits ₹50,000 employee PF contribution on 22nd of next month (statute due date = 15th; ROI due date = 31 Oct). Allowed?',
            fields: [
              { key: 'b6q2', type: 'select', label: 'Allowed u/s 36(1)(va)?', expect: 'no', options: [
                { value: 'yes', label: 'Yes (saved by 43B)' },
                { value: 'no', label: 'No (permanently disallowed)' }
              ]}
            ],
            explain: 'No — permanently disallowed (43B does not rescue employee PF/ESI u/s 36(1)(va)).'
          },
          {
            id: 'b6q3', num: '6.3', tag: '36(1)(iiia) ZCB Discount',
            q: 'A Zero Coupon Bond has total discount ₹1,20,000 and life of 23 months 20 days. Enter allowable discount per month.',
            fields: [
              { key: 'b6q3', type: 'number', label: 'Monthly amortisation (₹)', placeholder: 'Enter amount (₹)', expect: 5000 }
            ],
            explain: '23 mo 20 days = 24 months (≥ 15 days rounds up). ₹1,20,000 ÷ 24 = ₹5,000/month.'
          },
          {
            id: 'b6q4', num: '6.4', tag: '36(1)(iva) ER NPS (FA 2024)',
            q: 'Employee Basic = ₹10,00,000, DA (forming part of retirement) = ₹2,00,000. Employer contributes ₹2,00,000 to NPS.',
            fields: [
              { key: 'b6q4a', type: 'number', label: 'Allowed u/s 36(1)(iva) (₹)', placeholder: 'Enter amount (₹)', expect: 168000 },
              { key: 'b6q4b', type: 'number', label: 'Disallowed (₹)', placeholder: 'Enter amount (₹)', expect: 32000 }
            ],
            explain: '14% × ₹12,00,000 = ₹1,68,000 allowed; ₹32,000 disallowed.'
          },
          {
            id: 'b6q5', num: '6.5', tag: '36(1)(ix) Family Planning',
            q: 'A company incurs ₹5,00,000 capital expenditure on promoting employee family planning. Deduction allowed in Year 1?',
            fields: [
              { key: 'b6q5', type: 'number', label: 'Year 1 deduction (₹)', placeholder: 'Enter amount (₹)', expect: 100000 }
            ],
            explain: '1/5 × ₹5,00,000 = ₹1,00,000 per year for 5 years.'
          }
        ]
      }
    ]
  }
];
