// Sorcea Labs · Skyn case study. A vision project, noindex. Figures without a sample size or a
// method on record were taken out or put into words. Don't bring them back without a source.

export const sorceaSections = [
  { id: 'overview', label: 'Overview' },
  { id: 'research', label: 'Research', h: 'One question took five to seven tools.' },
  { id: 'v1', label: 'Version 1', h: 'A guided wizard was easy to follow, and too rigid.' },
  { id: 'v2', label: 'Version 2', h: 'Opening it up worked, but only for experts.' },
  { id: 'data', label: 'Deep dive', h: 'Before designing again, I went back to the data.' },
  { id: 'flow', label: 'The final design', h: 'From a question to a decision, in one place.' },
  { id: 'results', label: 'Results', h: 'What I can’t claim yet, and how I’d find out.' },
];

export const sorceaOverview = {
  eyebrow: 'Sorcea Labs · Skyn · B2B data platform · 2025',
  h1: 'What if beauty brands could answer their data questions in one tool?',
  // Five-second read: [figure, label, kind of metric].
  glance: [
    ['5–7 → 1', 'tools for one analysis', 'Design target'],
    ['3', 'versions, each a reaction to the last'],
    ['1.5 months', 'from brief to prototype'],
  ],
  lead: 'I shipped Sorcea’s skin-scanning app, which grew to 3,000+ monthly users. Investors cared more about its data. Skyn is my prototype of a way for beauty brands to use it.',
  meta: [
    ['Role', 'Product designer'],
    ['Timeline', '1.5 months'],
    ['Team', 'Product, engineering, stakeholders'],
    ['Status', 'Skyn is a vision'],
  ],
};

// Opening story: two steps on one pinned stage.
export const sorceaStory = [
  { label: 'The opportunity', lead: 'The data could be', hl: 'the product.' },
  { label: 'The ask', lead: 'Give brands', hl: 'the real data.' },
]

export const sorceaResearch = {
  lead: 'Three kinds of users came up again and again, all stuck between a question and an answer.',
  users: [
    { who: 'Brand managers', want: 'Is this trend real, or just noise?', tag: 'Decide' },
    { who: 'Analysts', want: 'Let me get to the raw data and slice it.', tag: 'Dig in' },
    { who: 'Product stakeholders', want: 'Just tell me what to make next.', tag: 'Act' },
  ],
  tabs: ['Spate', 'Trendalytics', 'NIQ', 'Circana', 'Launchmetrics', 'Sheets'],
  stats: [
    ['5–7', 'tools open for one analysis'],
    ['2–3 h', 'to answer one question by hand'],
  ],
  method: 'Estimates from my own research, not from timing people at work. The clock is an illustration.',
  them: 'Spate, Trendalytics, NIQ, Circana, Launchmetrics',
  rows: [
    ['Data sources', 'Spread across sources', 'One dataset Sorcea collects itself'],
    ['Type of data', 'Search trends, SKUs, social and media', 'Skin profiles, reviews and ratings'],
    ['Workflow', 'Several tools per job', 'One tool'],
    ['Charts', 'Pretty, but you can’t act on them', 'Charts you can click into'],
    ['Built for', 'Data analysts', 'Anyone on the team'],
  ],
};

// The prototypes themselves, with their steps and captions, live in components/case/SkynRedraw.astro and SkynFinalRedraw.astro.
export const sorceaV1 = {
  lead: 'The most-requested filters, one step at a time. A tree test and early feedback showed analysts wanted to see the data first and move around in it.',
};

export const sorceaV1Feedback = {
  expected: ['Open Skyn', 'Create project', 'Apply preset filters', 'Analyze trends', 'Insights'],
  actual: {
    start: ['Open Skyn', 'Choose dataset', 'Explore the dataset'],
    branch: ['Choose filters', 'Quick look at views', 'Explore products'],
    end: ['Analyze trends', 'Insights'],
  },
};

export const sorceaV2 = {
  lead: 'You land on the data, with filters and views one click away. It worked for power users. Newer ones wanted major changes, so I changed the structure instead of adding features.',
};

export const sorceaV2Feedback = {
  // 15–20 people every other week (confirmed by Atharva, 23 Dec 2026). The original page's percentages had no method, so they stay out.
  testers: { n: '15–20 people every other week', note: 'Analysts, data scientists and others from the brands we were pitching to.' },
  // Each control that failed, and what replaced it (drawn in components/case/SkynFixes.astro).
  notes: [
    { text: 'Most testers missed the filters inside a dropdown.', fix: 'Always open in a sidebar.' },
    { text: 'Developers couldn’t tell views from filters.', fix: 'Each table control says what it does.' },
    { text: 'Nobody knew what “Product 2” was.', fix: 'Real names, plus a quiet ID.' },
  ],
};

export const sorceaData = {
  lead: 'Brands asked about sales. The spreadsheet had none, but it knew what people rated, where they lived and what skin they had.',
  // What brands asked, and the nearest question the columns could answer.
  pairs: [
    { asked: 'What sells best?', missing: 'Units sold', held: 'What do people rate highest?', uses: ['product', 'rating'] },
    { asked: 'Where does it sell?', missing: 'Store', held: 'Where do reviewers live?', uses: ['city'] },
    { asked: 'Who buys it?', missing: 'Buyer', held: 'What skin do reviewers have?', uses: ['tone', 'type', 'goals'] },
  ],
  columns: [['gender', 'Gender'], ['age', 'Age'], ['city', 'City'], ['tone', 'Skin tone'], ['type', 'Skin type'], ['goals', 'Skin goals'], ['product', 'Product'], ['rating', 'Rating']],
  // Sample rows.
  rows: [
    ['Female', '34', 'Chicago', 'Fair', 'Dry', 'Hydration', 'Product 2', '4.5'],
    ['Male', '29', 'San Francisco', 'Medium', 'Combination', 'Smooth texture', 'Product 12', '4.0'],
    ['Female', '27', 'Austin', 'Chestnut', 'Mature', 'Even tone', 'Product 7', '4.0'],
    ['Male', '31', 'Seattle', 'Olive', 'Oily', 'Refined pores', 'Product 2', '5.0'],
  ],
};

// Confirmed by Atharva, 23 Dec 2026.
export const sorceaPushback = {
  title: 'Engineering pushed back on my charts.',
  steps: [
    ['What I designed', 'Rich chart interactions and animations, right on the dashboard.'],
    ['What engineering warned', 'On lower-end machines, all that motion would slow the dashboard down.'],
    ['Stayed on the dashboard', 'The light ones: tooltips and highlights.'],
    ['Moved to a detail view', 'Richer exploration, for when someone wants to dig in.'],
  ],
  ask: 'So we asked: which interactions actually help someone decide?',
};

export const sorceaResults = {
  next: [
    ['Time to an answer', 'Time the same question with today’s tools, then with Skyn.', 'Half the time'],
    ['Trust in the answer', 'Ask how sure they are, 1 to 7. Then check if they were right.', 'Sure, and right'],
  ] as [string, string, string][],
  note: 'I tested versions 1 and 2. The final design is a vision, with no test, usage or sales numbers. This is the plan I’d run.',
};

export const sorceaBrief = {
  problem: 'Beauty teams used 5–7 tools to answer one question. Sorcea had its own skin and review data, but no way for brands to use it.',
  role: 'Product designer, working with product and engineering. Research, three versions, testing and the final design.',
  outcome: 'A prototype and a clear direction. I tested the first two versions. I have no results for the final one.',
  tradeoff: 'V2 gave analysts control and lost newer users. More control didn’t mean better insights, so I changed the structure instead of adding features.',
  decisions: [
    ['Drop the wizard', 'It was easy to follow but too rigid. Analysts wanted to see the data first, so V2 opened on it.'],
    ['Keep the filters in view', 'They were the most-used part, and most testers missed them in a dropdown. I moved them to a fixed sidebar.'],
    ['Fix the product names first', 'Every question ran through a product number nobody recognised. Real names came before new features.'],
  ] as [string, string][],
};

export const sorceaNext = [
  { title: 'ASU Navigator', kind: 'AI, B2C', href: '/projects/careercatalyst' },
  { title: 'AiBi', kind: 'B2B SaaS', href: '/projects/aibi' },
  { title: 'Arizona Water Chatbot', kind: 'Research, redesign', href: '/projects/azwaterchatbot' },
];
