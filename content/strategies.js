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
  }
];
