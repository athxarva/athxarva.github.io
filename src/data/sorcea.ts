// Sorcea Labs · Skyn case study. A vision project, noindex. Figures without a sample size or a
// method on record were taken out or put into words. Don't bring them back without a source.

export const sorceaSections = [
  { id: 'overview', label: 'Overview' },
  { id: 'research', label: 'Research', h: 'First: who would use it, and what got in their way?' },
  { id: 'v1', label: 'Version 1', h: 'Our first instinct: simplify it with a guided wizard.' },
  { id: 'v1-feedback', label: 'What testing showed', h: 'Testing showed simplicity had become a constraint.' },
  { id: 'v2', label: 'Version 2', h: 'V2 worked, but it still wasn’t ready to ship.' },
  { id: 'v2-feedback', label: 'Feedback and changes', h: 'Feedback and changes.' },
  { id: 'data', label: 'Deep dive', h: 'Before designing again, I went back to the data.' },
  { id: 'flow', label: 'The final design', h: 'From a question to a decision, in one place.' },
  { id: 'results', label: 'Results', h: 'What changed, and what I can’t claim yet.' },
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
  lead: 'I shipped Sorcea’s skin-scanning app, which grew to 3,000+ monthly users. Investors cared about its data more than the app. This page is about Skyn, my prototype of a platform that would let beauty brands use that data.',
  meta: [
    ['Role', 'Product designer'],
    ['Timeline', '1.5 months'],
    ['Team', 'Product, engineering, stakeholders'],
    ['Status', 'Skyn is a vision'],
  ],
};

// Opening story: two steps on one pinned stage.
export const sorceaStory = [
  { label: 'The opportunity', setup: 'Investors and customers kept asking about the app’s data.', lead: 'The data could be', hl: 'the product.', detail: 'Skin type · tone · goals · ratings · reviews' },
  { label: 'The ask', setup: 'So the founders came to me with a brief.', lead: 'Give brands', hl: 'the real data.', detail: 'A working prototype · 1.5 months' },
]

export const sorceaResearch = {
  lead: 'I started with my own research into how beauty teams work with data. Three kinds of users came up again and again, and they all hit the same walls.',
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
  pains: [
    { icon: 'check', t: 'Hard to tell if a trend was real' },
    { icon: 'layers', t: 'So much data that decisions stalled' },
    { icon: 'steps', t: 'Too many steps from question to answer' },
  ],
  them: 'Spate, Trendalytics, NIQ, Circana, Launchmetrics',
  rows: [
    ['Data sources', 'Spread across sources', 'One dataset Sorcea collects itself'],
    ['Type of data', 'Search trends, SKUs, social and media', 'Skin profiles, reviews and ratings'],
    ['Workflow', 'Several tools per job', 'One tool'],
    ['Charts', 'Pretty, but you can’t act on them', 'Charts you can click into'],
    ['Built for', 'Data analysts', 'Anyone on the team'],
  ],
  takeaway: ['The tools they had were built for data people, and polished in ways that didn’t help anyone decide.', 'So the MVP had one job: one place, one source, and a short path from question to answer.'],
};

// The prototypes themselves, with their steps and captions, live in components/case/SkynRedraw.astro and SkynFinalRedraw.astro.
export const sorceaV1 = {
  lead: 'We took the filters people asked for most and turned them into a step-by-step flow. Clean, structured, hard to get lost in. Here’s the prototype we tested, redrawn.',
};

export const sorceaV1Feedback = {
  leads: [
    'The MVP was easy to follow, but too rigid for how analysts actually worked. A tree test and early customer feedback showed they needed to move between demographics, combine filters, and get to raw data when they needed it.',
    'For V2, we opened the flow up for flexibility and control, without bringing back the complexity we’d just removed.',
  ],
  expected: ['Open Skyn', 'Create project', 'Apply preset filters', 'Analyze trends', 'Insights'],
  actual: {
    start: ['Open Skyn', 'Choose dataset', 'Explore the dataset'],
    branch: ['Choose filters', 'Quick look at views', 'Explore products'],
    end: ['Analyze trends', 'Insights'],
  },
};

export const sorceaV2 = {
  lead: 'V2 dropped the steps. You land on the data, with filters, views and table controls one click away.',
  after: 'Users liked the extra control, and stakeholders were happy to move to launch. But deeper testing showed it worked for power users, not yet for everyone else.',
  turn: 'The question changed from “Does this work?” to “Can this work beyond experts?”',
};

export const sorceaV2Feedback = {
  // 15–20 people every other week (confirmed by Atharva, 23 Dec 2026). The original page's percentages had no method, so these stay in words.
  stats: [
    ['Hidden filters', 'Most testers missed key filters buried in dropdowns'],
    ['Numbered products', 'Most expected product names, not internal numbers'],
    ['Newer users', 'Most wanted major changes before they could use it'],
  ],
  testers: { n: '15–20 people every other week', note: 'Analysts, data scientists and other stakeholders from the beauty brands we were pitching to.' },
  // Each control that failed, and what replaced it (drawn in components/case/SkynFixes.astro).
  notes: [
    { text: 'Filters were the most-used part, but they hid inside a dropdown.', fix: 'Always open in a sidebar.' },
    { text: 'Developers couldn’t tell views from filters. They did almost the same thing.', fix: 'Each table control says what it does.' },
    { text: 'Products were numbered, not named, so product-level analysis was hard.', fix: 'Real names, plus a quiet ID.' },
  ],
  font: 'Data entries also moved from Plus Jakarta Sans to Roboto, which reads numbers more evenly.',
  pivot: ['More control didn’t mean better insights.', 'We had to change the structure, not add features.'],
};

export const sorceaData = {
  lead: 'Skyn had started from a real spreadsheet, so I reread its columns. Brands wanted to know about sales. The spreadsheet had none, but it knew what people rated, where they lived and what skin they had.',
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
  names: [
    ['2', 'ILIA', 'Super Serum Skin Tint', '4.6'],
    ['7', 'The Ordinary', 'Niacinamide 10%', '4.2'],
    ['12', 'Revlon', 'ColorStay Foundation', '3.9'],
  ],
  namesTitle: 'One column still got in the way: products were numbers.',
  namesText: 'A brand can’t act on “Product 2”, so naming products came before any new feature.',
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
  stats: [
    ['5–7 → 1', 'tools for one analysis, if brands bring their questions to Skyn', 'Design target'],
    ['Always open', 'Filters moved out of a dropdown and into a fixed sidebar'],
    ['Real names', 'Products went from “Product 2” to a name you can recognise'],
  ],
  next: [
    ['Time to an answer', 'Give people the same question twice, once with the tools they use today and once with Skyn, and time both.', 'Half the time'],
    ['Trust in the answer', 'After each answer, ask how sure they are on a scale of 1 to 7. Then check whether the answer was right.', 'Sure, and right'],
  ] as [string, string, string][],
  note: 'Skyn is a vision. The 3,000+ monthly users are the scanner app’s, not Skyn’s. Versions 1 and 2 were tested with 15–20 people every other week. I have no test, usage or sales numbers for the final design.',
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
