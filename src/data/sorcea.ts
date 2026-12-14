// Sorcea Labs · Skyn case study. A vision project: noindex, local only for now.
// Copy follows the original case study; numbers are the ones from that page.

export const sorceaSections = [
  { id: 'overview', label: 'Overview' },
  { id: 'research', label: 'Research', h: 'First: who would use it, and what got in their way?' },
  { id: 'v1', label: 'Version 1', h: 'Our first instinct: simplify it with a guided wizard.' },
  { id: 'v1-feedback', label: 'What testing showed', h: 'Testing showed simplicity had become a constraint.' },
  { id: 'v2', label: 'Version 2', h: 'V2 worked, but it still wasn’t ready to ship.' },
  { id: 'v2-feedback', label: 'Feedback and changes', h: 'Feedback and changes.' },
  { id: 'data', label: 'Deep dive', h: 'Before designing again, I went back to the data.' },
  { id: 'flow', label: 'The final design', h: 'No longer a tool, but a platform.' },
  { id: 'results', label: 'Results', h: 'From 12 tabs to one tool.' },
];

export const sorceaOverview = {
  eyebrow: 'Sorcea Labs · Skyn · 2025',
  h1: 'Turning skincare data into a product brands decide with',
  lead: 'Sorcea’s skin-scanning app collected data that investors cared about more than the app. I designed Skyn, the platform that lets beauty brands use it.',
  meta: [
    ['Role', 'Product designer'],
    ['Timeline', '1.5 months'],
    ['Team', 'Product, engineering, stakeholders'],
    ['Status', 'Vision'],
  ],
};

// Opening story: four steps on one pinned stage.
export const sorceaStory = [
  { label: 'The app', setup: 'Sorcea built a skin-scanning app for shoppers.', lead: 'Investors asked about', hl: 'the data.', detail: 'A skin scan, then real product reviews' },
  { label: 'The opportunity', setup: 'Customers kept asking about it too.', lead: 'The data could be', hl: 'the product.', detail: 'Skin type · tone · goals · ratings · reviews' },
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
    ['40%', 'of that time spent switching'],
    ['2–3 h', 'to answer one question by hand'],
  ],
  trust: 32,
  pains: [
    { icon: 'check', t: 'Hard to tell if a trend was real' },
    { icon: 'layers', t: 'So much data that decisions stalled' },
    { icon: 'steps', t: 'Too many steps from question to answer' },
  ],
  them: 'Spate, Trendalytics, NIQ, Circana, Launchmetrics',
  rows: [
    ['Data sources', 'Spread across sources', 'One dataset Sorcea collects itself'],
    ['Type of data', 'Search trends, SKUs, social and media', 'All of that, plus genuine reviews and ratings'],
    ['Workflow', 'Several tools per job', 'One tool'],
    ['Charts', 'Pretty, but you can’t act on them', 'Charts you can click into'],
    ['Built for', 'Data analysts', 'Anyone on the team'],
  ],
  takeaway: ['The tools they had were built for data people, and polished in ways that didn’t help anyone decide.', 'So the MVP had one job: one place, one source, and a short path from question to answer.'],
};

// Walkthroughs replay the Figma prototypes. Positions are fractions of each screen.
export const sorceaV1 = {
  lead: 'We took the filters people asked for most and turned them into a five-step flow. Clean, structured, hard to get lost in. Here’s the prototype we tested.',
  steps: [
    {
      title: 'Name it', img: 'v1-1', icon: 'pen', zoom: 1.5,
      text: 'Every analysis started as a project with a name.',
      alt: 'Version 1, step one: a create new project form.',
      fx: [{ key: 'name', kind: 'type', style: 'left:36.4%;top:39.6%;width:27.4%;height:3.6%;--fs:1.05cqw' }, { key: 'ok', kind: 'toast', text: 'Project created' }],
      play: [['move', 0.42, 0.413], ['click'], ['type', 'name', 'Night out serum study'], ['wait', 300], ['move', 0.5, 0.79], ['click'], ['on', 'ok'], ['wait', 1000]],
    },
    {
      title: 'Filter', img: 'v1-2', icon: 'filter', zoom: 1.5,
      text: 'Preset filters only: city, age, gender, rating.',
      alt: 'Version 1, step two: four preset filter dropdowns.',
      fx: [{ key: 'ok', kind: 'toast', text: '3 filters applied' }],
      play: [['move', 0.5, 0.42], ['click'], ['wait', 300], ['move', 0.5, 0.508], ['click'], ['wait', 300], ['move', 0.5, 0.604], ['click'], ['wait', 300], ['move', 0.613, 0.799], ['click'], ['on', 'ok'], ['wait', 1000]],
    },
    {
      title: 'Preview', img: 'v1-3', icon: 'eye', zoom: 1.4,
      text: 'A small preview, to check the filters did what you meant.',
      alt: 'Version 1, step three: a preview of the filtered data.',
      fx: [],
      play: [['move', 0.44, 0.31], ['wait', 500], ['move', 0.5, 0.55], ['wait', 600], ['move', 0.822, 0.73], ['click'], ['wait', 700]],
    },
    {
      title: 'Dataset', img: 'v1-4', icon: 'table', zoom: 1.4,
      text: 'The data itself only showed up at step four.',
      alt: 'Version 1, step four: the full dataset table.',
      fx: [{ key: 'ok', kind: 'toast', text: 'Dataset ready' }],
      play: [['move', 0.4, 0.4], ['wait', 500], ['move', 0.87, 0.26], ['wait', 500], ['move', 0.822, 0.933], ['click'], ['on', 'ok'], ['wait', 1100]],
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
  steps: [
    {
      title: 'Filters', img: 'v2-1', icon: 'filter', zoom: 1.45,
      text: 'Filters and presets lived in one menu.',
      alt: 'Version 2 with the filters and presets menu open.',
      fx: [{ key: 'ok', kind: 'toast', text: 'Filtered by age range' }],
      play: [['move', 0.085, 0.18], ['click'], ['wait', 300], ['move', 0.1, 0.285], ['wait', 400], ['move', 0.1, 0.34], ['click'], ['on', 'ok'], ['wait', 1000]],
    },
    {
      title: 'Views', img: 'v2-2', icon: 'eye', zoom: 1.45,
      text: 'Views showed one slice at a time, like demographics.',
      alt: 'Version 2 in the demographics view.',
      fx: [{ key: 'ok', kind: 'toast', text: 'Demographics view' }],
      play: [['move', 0.25, 0.18], ['click'], ['on', 'ok'], ['wait', 500], ['move', 0.2, 0.5], ['wait', 900]],
    },
    {
      title: 'Products', img: 'v2-3', icon: 'tag', zoom: 1.4,
      text: 'Reviews and ratings for each product, by number.',
      alt: 'Version 2 in the products view, with reviews and ratings.',
      fx: [{ key: 'ok', kind: 'toast', text: 'Products view' }],
      play: [['move', 0.235, 0.18], ['click'], ['on', 'ok'], ['wait', 400], ['move', 0.04, 0.33], ['wait', 600], ['move', 0.5, 0.42], ['wait', 900]],
    },
  ],
};

export const sorceaV2Feedback = {
  stats: [
    ['60%', 'missed key filters buried in dropdowns'],
    ['80%', 'expected product names, not internal numbers'],
    ['2 of 3', 'newer users wanted major changes'],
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
  lead: 'More features wouldn’t fix it. I needed to know which questions our customers were trying to answer, and whether our data could answer them.',
  questions: [
    { q: 'Which products are selling?', uses: ['product'] },
    { q: 'Where are they selling?', uses: ['city', 'product'] },
    { q: 'Who is buying them?', uses: ['gender', 'age', 'tone', 'type', 'goals', 'product'] },
  ],
  fields: [['gender', 'Gender'], ['age', 'Age'], ['city', 'City'], ['tone', 'Skin tone'], ['type', 'Skin type'], ['goals', 'Skin goals']],
  product: ['Product # URL', 'Product # Rating', 'Product # Experience'],
  needs: 'Every question ran through one field, and it was the weakest one we had.',
  productNote: 'Products were stored by number, not name. Renaming them was the change everything else depended on.',
  rename: [['Product 2', 'ILIA · Super Serum Skin Tint'], ['Product 7', 'The Ordinary · Niacinamide 10%'], ['Product 12', 'Revlon · ColorStay Foundation']],
};

// The final design as a screen recording. Positions are fractions of each screenshot.
export const sorceaFlow = [
  {
    title: 'Start from data',
    text: 'Datasets and saved dashboards sit on the home screen, ready to open.',
    img: 'home', zoom: 1.5,
    alt: 'Skyn home: featured data sources and dashboards, with recent files below.',
    fx: [{ key: 'open', kind: 'toast', text: 'Opening ILIA_GLOBAL_DATASET' }],
    play: [['move', 0.26, 0.255], ['click'], ['on', 'open'], ['wait', 1200]],
  },
  {
    title: 'Pick a dataset',
    text: 'A preview shows what’s inside before you commit to it.',
    img: 'dataset', zoom: 1.5,
    alt: 'Select source dataset dialog with a preview of the data.',
    fx: [{ key: 'ok', kind: 'toast', text: 'Dataset loaded' }],
    play: [['move', 0.2, 0.415], ['click'], ['wait', 500], ['move', 0.845, 0.824], ['click'], ['on', 'ok'], ['wait', 1200]],
  },
  {
    title: 'Filter it',
    text: 'Filters stay open in the sidebar. KPIs, sorting and grouping sit above the table.',
    img: 'table', zoom: 1.6,
    alt: 'Data table with the filter sidebar, KPI cards, and sort and group controls.',
    fx: [{ key: 'grp', kind: 'toast', text: 'Grouped by product and gender' }],
    play: [['move', 0.031, 0.335], ['click'], ['wait', 400], ['move', 0.5, 0.29], ['click'], ['on', 'grp'], ['wait', 1200]],
  },
  {
    title: 'See the trends',
    text: 'Insights maps where products sell and charts how that changes over time.',
    img: 'insights', zoom: 1.5,
    alt: 'Insights view with KPI cards, two maps and a trend chart.',
    fx: [{ key: 'save', kind: 'toast', text: 'Saved to My dashboard' }],
    play: [['move', 0.05, 0.15], ['click'], ['wait', 300], ['move', 0.3, 0.44], ['wait', 700], ['move', 0.958, 0.03], ['click'], ['on', 'save'], ['wait', 1300]],
  },
];

export const sorceaResults = {
  stats: [
    ['12 → 1', 'From 12 tabs across apps to a single tool'],
    ['50%', 'Increase in efficiency'],
    ['21%', 'Increase in funnel trust, from genuine reviews and ratings'],
  ],
};

export const sorceaNext = [
  { title: 'AiBi', kind: 'B2B SaaS', href: '/projects/aibi' },
  { title: 'ASU Navigator', kind: 'AI, B2C', href: '/projects/careercatalyst' },
  { title: 'AZ Water Chatbot', kind: 'UX research, Redesign', href: '/projects/azwaterchatbot' },
];
