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
  { id: 'flow', label: 'The final design', h: 'No longer a tool, but a platform.' },
  { id: 'decision', label: 'From data to a decision', h: 'What one question could look like, start to finish.' },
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
  lead: 'I sat with the people who would use it and watched them work. Three kinds of users came up again and again, and they all hit the same walls.',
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
  method: 'From watching three kinds of users work. The clock is an illustration, not a recording.',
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

// Walkthroughs replay the Figma prototypes. Positions are fractions of each screen.
export const sorceaV1 = {
  lead: 'We took the filters people asked for most and turned them into a five-step flow. Clean, structured, hard to get lost in. Here’s the prototype we tested.',
  // These screens are rebuilt in HTML (src/components/case/SkynV1.astro), so their typing, picks and
  // toasts live in the screen itself; `fx` stays empty. Positions are fractions of each screen.
  steps: [
    {
      title: 'Name it', img: 'v1-1', icon: 'pen', zoom: 1.5,
      text: 'Every analysis started as a project with a name.',
      alt: 'Version 1, step one: a create new project form.',
      fx: [],
      play: [
        // One click, and autofill fills every field at once.
        ['move', 0.42, 0.404], ['click'], ['on', 'fill1'], ['on', 'fill2'], ['on', 'fill3'], ['on', 'fill4'],
        ['wait', 900], ['move', 0.5, 0.741, 800], ['click'], ['on', 'ok'], ['wait', 1100],
      ],
    },
    {
      title: 'Filter', img: 'v1-2', icon: 'filter', zoom: 1.5,
      text: 'Preset filters only: city, age, gender, rating.',
      alt: 'Version 1, step two: four preset filter dropdowns.',
      fx: [],
      play: [
        ['move', 0.56, 0.454], ['click'], ['on', 'city'], ['wait', 350],
        ['move', 0.56, 0.546, 600], ['click'], ['on', 'age'], ['wait', 350],
        ['move', 0.56, 0.638, 600], ['click'], ['on', 'gender'], ['wait', 350],
        ['move', 0.614, 0.821, 700], ['click'], ['on', 'ok'], ['wait', 1100],
      ],
    },
    {
      title: 'Preview', img: 'v1-3', icon: 'eye', zoom: 1.4,
      text: 'A small preview, to check the filters did what you meant.',
      alt: 'Version 1, step three: a preview of the filtered data.',
      fx: [],
      play: [['move', 0.5, 0.31], ['wait', 500], ['move', 0.44, 0.461], ['wait', 600], ['move', 0.822, 0.743], ['click'], ['wait', 700]],
    },
    {
      title: 'Dataset', img: 'v1-4', icon: 'table', zoom: 1.4,
      text: 'The data itself only showed up at step four.',
      alt: 'Version 1, step four: the full dataset table.',
      fx: [],
      // Scrolls the full table inside the frame, then moves on.
      play: [['move', 0.45, 0.5], ['wait', 400], ['on', 'scroll'], ['wait', 2900], ['move', 0.804, 0.916], ['click'], ['on', 'ok'], ['wait', 1100]],
    },
  ],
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
  // Rebuilt in HTML (src/components/case/SkynV2.astro): menus, the age filter and the view switch
  // live in the screen itself, so `fx` stays empty. Positions are fractions of each screen.
  steps: [
    {
      title: 'Filters', img: 'v2-1', icon: 'filter', zoom: 1.45,
      text: 'Filters and presets lived in one menu.',
      alt: 'Version 2 with the filters and presets menu open, filtering to ages 20 to 30.',
      fx: [],
      play: [['move', 0.084, 0.187], ['click'], ['on', 'menu'], ['wait', 450], ['move', 0.084, 0.285, 600], ['click'], ['on', 'agesub'], ['wait', 400], ['move', 0.193, 0.318, 600], ['click'], ['on', 'age'], ['on', 'ok'], ['wait', 900], ['zoom', 0], ['move', 0.5, 0.6, 900], ['wait', 1200]],
    },
    {
      title: 'Views', img: 'v2-2', icon: 'eye', zoom: 1.45,
      text: 'Views showed one slice at a time, like demographics.',
      alt: 'Version 2 going from the full table to the demographics view.',
      fx: [],
      play: [['zoom', 0], ['move', 0.55, 0.6, 1000], ['wait', 1600], ['zoom', 1], ['move', 0.244, 0.187], ['click'], ['on', 'vmenu'], ['wait', 450], ['move', 0.241, 0.277, 600], ['click'], ['on', 'demo'], ['on', 'ok'], ['wait', 700], ['zoom', 0], ['move', 0.2, 0.55, 900], ['wait', 1400]],
    },
    {
      title: 'Products', img: 'v2-3', icon: 'tag', zoom: 1.4,
      text: 'Reviews and ratings for each product, by number.',
      alt: 'Version 2 going from the full table to the products view, with reviews and ratings.',
      fx: [],
      play: [['zoom', 0], ['move', 0.55, 0.6, 1000], ['wait', 1600], ['zoom', 1], ['move', 0.244, 0.187], ['click'], ['on', 'vmenu'], ['wait', 450], ['move', 0.241, 0.318, 600], ['click'], ['on', 'prod'], ['on', 'ok'], ['wait', 700], ['zoom', 0], ['move', 0.45, 0.55, 900], ['wait', 1400]],
    },
  ],
};

export const sorceaV2Feedback = {
  // The original page gave percentages with no number of people, so these stay in words.
  stats: [
    ['Hidden filters', 'Most testers missed key filters buried in dropdowns'],
    ['Numbered products', 'Most expected product names, not internal numbers'],
    ['Newer users', 'Most wanted major changes before they could use it'],
  ],
  notes: [
    // r = the spot, crop = the close-up around it; both as % of the screen [left, top, width, height].
    { text: 'Filters were the most-used part, but they hid inside a dropdown.', label: 'Filters/Preset', r: [2.3, 15.8, 17.2, 34], crop: [0, 11, 38, 44] },
    { text: 'Developers couldn’t tell views from filters. They did almost the same thing.', label: 'Default view', r: [21.3, 16, 13.2, 4.2], crop: [12, 10, 40, 16] },
    { text: 'Products were numbered, not named, so product-level analysis was hard.', label: 'Product 2', r: [2.8, 52, 6, 2.6], crop: [0, 46, 36, 16] },
  ],
  font: 'Data entries also moved from Plus Jakarta Sans to Roboto, which reads numbers more evenly.',
  pivot: ['More control didn’t mean better insights.', 'We had to change the structure, not add features.'],
};

export const sorceaData = {
  lead: 'More features wouldn’t fix it. Customers wanted to know what sells, where and to whom. Looking back, our data had no sales field. It could only get close: what people rate, where they live and which skin it suits.',
  questions: [
    { q: 'Which products do people rate highest?', uses: ['product'] },
    { q: 'Where do the reviewers live?', uses: ['city', 'product'] },
    { q: 'Which skin does each product suit?', uses: ['gender', 'age', 'tone', 'type', 'goals', 'product'] },
  ],
  fields: [['gender', 'Gender'], ['age', 'Age'], ['city', 'City'], ['tone', 'Skin tone'], ['type', 'Skin type'], ['goals', 'Skin goals']],
  product: ['Product # URL', 'Product # Rating', 'Product # Experience'],
  needs: 'Every question ran through one field, and it was the weakest one we had.',
  productNote: 'Products were stored by number, not name. Renaming them was the change everything else depended on.',
  rename: [['Product 2', 'ILIA · Super Serum Skin Tint'], ['Product 7', 'The Ordinary · Niacinamide 10%'], ['Product 12', 'Revlon · ColorStay Foundation']],
};

// The final design as a screen recording. Positions are fractions of each screenshot.
// Rebuilt from the Figma SVG exports (src/components/case/SkynFinal.astro): picks, filters, menus and the
// chart drawing in live in the screens, so `fx` stays empty. Positions are fractions of the 1512 × 982 frame.
export const sorceaFlow = [
  {
    title: 'Meet Skyn',
    text: 'The site says what Skyn does in one line, then shows how the data comes together.',
    img: 'land', zoom: 1.5,
    alt: 'Skyn’s landing page: the headline, how the data is collected, and why it matters.',
    fx: [],
    play: [['zoom', 0], ['move', 0.6, 0.55, 900], ['wait', 600], ['on', 'down'], ['move', 0.55, 0.7, 1800], ['wait', 2600], ['on', 'up'], ['wait', 1500], ['zoom', 1], ['move', 0.907, 0.046], ['click'], ['wait', 700]],
  },
  {
    title: 'Sign in',
    text: 'One clean sign-in, with the promise kept in view beside it.',
    img: 'signin', zoom: 1.5,
    alt: 'Skyn sign-in: email and password on the right, the product pitch on the left.',
    fx: [],
    play: [['move', 0.66, 0.439], ['click'], ['type', 'email', 'priya@brand.com'], ['move', 0.66, 0.513, 500], ['click'], ['type', 'pw', '••••••••••'], ['move', 0.707, 0.583, 600], ['click'], ['on', 'ok'], ['wait', 1200]],
  },
  {
    title: 'Start from data',
    text: 'Datasets and saved dashboards sit on the home screen, ready to open.',
    img: 'home', zoom: 1.5,
    alt: 'Skyn home: featured data sources and dashboards, with recent files below.',
    fx: [],
    play: [['zoom', 0], ['move', 0.55, 0.6, 900], ['wait', 1000], ['zoom', 1], ['move', 0.265, 0.262], ['on', 'hover'], ['wait', 300], ['click'], ['on', 'ok'], ['wait', 1300]],
  },
  {
    title: 'Pick a dataset',
    text: 'A preview shows what’s inside before you commit to it.',
    img: 'dataset', zoom: 1.5,
    alt: 'Select source dataset dialog with a preview of the data.',
    fx: [],
    play: [['move', 0.2, 0.421], ['click'], ['on', 'pick'], ['wait', 700], ['zoom', 0], ['move', 0.6, 0.5, 900], ['wait', 1300], ['zoom', 1], ['move', 0.845, 0.824], ['click'], ['on', 'ok'], ['wait', 1200]],
  },
  {
    title: 'Filter it',
    text: 'Filters stay open in the sidebar. KPIs, sorting and grouping sit above the table.',
    img: 'table', zoom: 1.6,
    alt: 'Data table with the filter sidebar, KPI cards, and sort and group controls.',
    fx: [],
    play: [['move', 0.031, 0.339], ['click'], ['on', 'female'], ['wait', 900], ['move', 0.493, 0.293], ['click'], ['on', 'gmenu'], ['wait', 450], ['move', 0.486, 0.376, 600], ['click'], ['on', 'grp'], ['on', 'ok'], ['wait', 700], ['zoom', 0], ['move', 0.6, 0.6, 900], ['wait', 1400]],
  },
  {
    title: 'See the trends',
    text: 'Insights maps where reviewers are and charts how reviews change over time.',
    img: 'insights', zoom: 1.5,
    alt: 'Insights view with KPI cards, two maps and a trend chart.',
    fx: [],
    play: [['move', 0.066, 0.151], ['click'], ['zoom', 0], ['on', 'draw'], ['move', 0.6, 0.78, 1200], ['wait', 1400], ['zoom', 1], ['move', 0.961, 0.029], ['click'], ['on', 'ok'], ['wait', 1300]],
  },
];


export const sorceaResults = {
  stats: [
    ['5–7 → 1', 'tools for one analysis, if brands bring their questions to Skyn', 'Design target'],
    ['Always open', 'Filters moved out of a dropdown and into a fixed sidebar'],
    ['Real names', 'Products went from “Product 2” to a name you can recognise'],
  ],
  note: 'Skyn is a vision. The 3,000+ monthly users are the scanner app’s, not Skyn’s. I tested Versions 1 and 2. I have no test, usage or sales numbers for the final design.',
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
