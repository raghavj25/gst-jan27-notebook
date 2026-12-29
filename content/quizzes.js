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
  }
];
