// Shared content for the AiBi case study (and its design explorations in /lab).
// Section headings are first drafts; we review each one as its section is built.
export const aibiSections = [
  { id: 'overview', label: 'Overview', short: 'Overview' },
  { id: 'problem', label: 'The problem', short: 'Problem', h: 'Audit leads spent days chasing their own team for one answer.' },
  { id: 'before', label: 'How it worked', short: 'Before', h: 'One job was spread across six tools.' },
  { id: 'bet', label: 'The bet', short: 'Bet', h: 'I put asking, tracking and chasing in one place.' },
  { id: 'first', label: 'First design', short: 'First', h: 'I cut the first prototype down to one question.' },
  { id: 'tries', label: 'Versions 1 and 2', short: 'V1, V2', h: 'The first two versions showed everything, so nothing stood out.' },
  { id: 'skipped', label: 'What we dropped', short: 'Dropped', h: 'We tried three ideas and dropped them.' },
  { id: 'flow', label: 'The flow', short: 'Flow', h: 'It takes seven steps to get from the first request to the letter.' },
  { id: 'principles', label: 'Principles', short: 'Rules', h: 'I followed three rules on every screen.' },
  { id: 'system', label: 'Design system', short: 'System', h: 'I built the design system from scratch.' },
  { id: 'results', label: 'Results', short: 'Results', h: 'I estimate 75% fewer manual follow-ups.' },
];

export const aibiOverview = {
  eyebrow: 'AiBi · Audit software · B2B SaaS · Shipped',
  h1: 'Audit teams now get cleared in a few clicks, not days of chasing.',
  // Five-second read: impact numbers, then fit and value in one line.
  glance: [
    ['~75%', 'fewer follow-ups (my estimate)'],
    ['6 → 1', 'tools, one workflow'],
    ['3 clicks', 'from request to letter'],
  ],
  lead:
    'Before an audit, everyone on the team confirms they have no ties to the client. Leads collected those answers by hand, over days. I designed the tool that does it for them.',
  meta: [
    ['Role', 'Product designer'],
    ['Team', 'PM, engineers, audit leads'],
    ['Timeline', '1.5 months, 2026'],
    ['Status', 'Shipped'],
  ],
  did: 'I ran the research, mapped the workflow, reworked and tested the first prototype, and designed every screen through to launch.',
  nda: 'Client names in the screenshots are changed for the NDA.',
};

export const aibiNext = [
  { title: 'Sorcea Labs', kind: 'B2B, Dashboards', href: '/projects/sorcea' },
  { title: 'ASU Navigator', kind: 'AI, B2C', href: '/projects/careercatalyst' },
  { title: 'Arizona Water Chatbot', kind: 'Research, redesign', href: '/projects/azwaterchatbot' },
];

// 01 · The problem. The loop and roster are an illustration, not real data.
export const aibiProblem = {
  lead: 'Everyone signs a form saying they have no ties to the client. One lead collects every answer.',
  // The loop runs through the tools the lead actually used, one step each.
  stations: [
    { id: 'ask', tool: 'Email', step: 'Ask' },
    { id: 'wait', tool: 'Inbox', step: 'Wait' },
    { id: 'chase', tool: 'Chat and phone', step: 'Chase' },
    { id: 'log', tool: 'Spreadsheet', step: 'Log' },
  ],
  // What else lands in the inbox each day, besides the answers.
  noise: [
    ['Ben H.', 'Automatic reply: Out of office until Monday'],
    ['Omar R.', 'Which client is this for again?'],
    ['Sara T.', 'Will do it tonight, promise'],
    ['Ben H.', 'Can you resend the link? Can’t find it'],
    ['', ''],
  ],
  team: [
    ['Priya S.', 'Senior', 1],
    ['Marcus L.', 'Associate', 1],
    ['Dana K.', 'Associate', 1],
    ['Omar R.', 'IT audit', 2],
    ['Jen W.', 'Tax', 2],
    ['Leo M.', 'Associate', 3],
    ['Sara T.', 'Manager', 4],
    ['Ben H.', 'Partner', 5],
  ] as [string, string, number][], // name, role, day they finally answer
  // Paraphrased, so no quote marks (confirmed by Atharva, 23 Dec 2026).
  quote: 'Auditors told me it was slow, tiring, and done by hand all over again for every new client.',
  quoteBy: 'Paraphrased from talking to auditors',
  painsTitle: 'Three things made it worse',
  pains: [
    ['Chasing was the job.', 'One email, ping or call at a time.'],
    ['Nobody had the full picture.', 'It lived in an inbox, a spreadsheet and the lead’s memory.'],
    ['Every answer had to be on record.', 'Even a quick “yes” on a call had to be written down.'],
  ],
};

// The old workflow. Steps and tools come from the workflow mapping in the original case study.
export const aibiBefore = {
  lead: 'I walked through a real audit with two leads. No step was hard. They were just scattered.',
  steps: [
    { step: 'Send the form', tools: ['Email', 'Word doc'], broke: 'Rewritten for every audit.' },
    { step: 'Collect answers', tools: ['Email'], broke: 'Buried between out-of-office replies.' },
    { step: 'Chase', tools: ['Chat', 'Phone'], broke: 'No record of who had been nudged.' },
    { step: 'Track', tools: ['Spreadsheet'], broke: 'Out of date as soon as it was saved.' },
    { step: 'Handle conflicts', tools: ['Email', 'Shared drive'], broke: 'A separate thread, outside the tracker.' },
    { step: 'Write the letter', tools: ['Word doc'], broke: 'Names and dates copied one by one.' },
  ],
  reframe: ['Collecting the answers wasn’t the hard part.', 'Coordinating everyone around them was.'],
};

// 03 · The bet. HMW and the bet follow the original case study; the
// heard → did pairs are paraphrased from research (not quotes) and need a check.
export const aibiBet = {
  lead: 'How might we get a whole audit team cleared without anyone chasing by hand?',
  merged: ['Request', 'Track', 'Remind', 'Conflicts', 'Letter'],
  // The new flow. `was` is what two audit leads told him, paraphrased.
  flowTitle: 'The new user flow',
  flowNote: '“Before” lines are paraphrased from two audit leads.',
  flow: {
    ask: { who: 'Lead', h: 'Ask the team', t: 'One button, everyone at once.' },
    answer: { who: 'Team', h: 'Answer one question', t: 'From a link in the email.' },
    list: { who: 'Lead', h: 'Watch the live list', t: 'Whoever needs action is on top.', was: 'No idea who was left' },
    remind: { who: 'AiBi', h: 'Send a reminder', t: 'It stops once they answer.', was: 'Awkward chasing' },
    resolve: { who: 'Lead', h: 'Review the conflict', t: 'In the same list. The lead decides.', was: 'It threw everything off' },
    letter: { who: 'AiBi', h: 'Fill in the letter', t: 'From the answers, ready to review.', was: 'Copy and paste' },
  },
};

// 04 · First design. Facts confirmed by Atharva, 23 Dec 2026.
export const aibiFirst = {
  lead: 'I cut the org chart and client tabs from my PM’s prototype. Then we tested one emailed question with auditors and senior partners.',
  turn: ['The log ran by time, not by person.', 'The next version had to show who was still missing.'],
};

// 05 · First tries. Structure follows the original (solved / didn't solve per
// version); the lines are rewritten and need a check.
export const aibiTries = {
  lead: 'It took two rounds to get the focus right.',
  versions: [
    {
      tag: 'V1',
      title: 'Give the answers a home',
      v: 1 as const,
      solved: ['Every answer in one list', 'A status next to every name'],
      missed: ['You still scanned rows to find who was late', 'Reminders were still sent by hand'],
      heard: 'Leads liked it better than their spreadsheet, but still had to hunt for the next thing to do.',
    },
    {
      tag: 'V2',
      title: 'More visibility, less guessing',
      v: 2 as const,
      solved: ['A log of who did what, and when', 'The letter next to the answers'],
      missed: ['The next action got lost', 'Too much to read before you could act'],
      heard: 'Leads could see everything, but nothing told them where to start.',
    },
  ],
  turn: 'It starts from one question: what needs me right now?',
};

// 06 · What we dropped. The three components rejected in the original case study.
// `mock` picks the rebuilt component shown for each (DroppedMock).
export const aibiDropped = [
  { mock: 'progress', h: 'Progress tracker', t: 'It split progress from the people behind it.' },
  { mock: 'summary', h: 'Summary bar', t: 'It said what was happening, not what to do about it.' },
  { mock: 'activity', h: 'Activity panel', t: 'Useful, but not worth the space next to pending answers.' },
] as const;

// 08 · Principles (headlines from the original case study).
export const aibiPrinciples = [
  ['Don’t make the lead count rows.', 'The tracker sorts by what needs action and does the counting.'],
  ['See it. Fix it. Keep moving.', 'Every problem sits next to the button that fixes it.'],
  ['The system can nudge. The auditor still decides.', 'Conflicts and the final letter always wait for a person.'],
];

// 09 · Design system. The component count is from his résumé; the board follows his style guide.
export const aibiSystem = {
  lead: 'I built over 70 reusable components for AiBi. These are the basics.',
  colors: [
    ['4B0082', 'Primary dark'],
    ['6A0DAD', 'Primary'],
    ['8A2BE2', 'Buttons'],
    ['E6E6FA', 'Background'],
    ['F3F4F6', 'Grid'],
  ],
  // name, size, weight, colour, where it is used
  type: [
    ['X-Large', 24, 'Bold', '333333', 'Metric number'],
    ['Medium', 18, 'Bold', '333333', 'Page header'],
    ['Small', 16, 'Bold', '333333', 'Section header'],
    ['Column header', 14, 'Semi bold', '4F4F4F', 'Grid header'],
    ['Tab bar text', 14, 'Semi bold', '4F4F4F', 'Primary tab bar'],
    ['Label', 12, 'Semi bold', '4F4F4F', 'Secondary tab bar and label'],
    ['Page tab', 12, 'Medium', '4F4F4F', 'Page-level tab bar'],
  ] as [string, number, string, string, string][],
};

// 10 · Results. ~75% is Atharva's estimate, not a measurement (confirmed 23 Dec 2026).
export const aibiResults = {
  note: 'The 75% is my own estimate. I didn’t measure it.',
  learned: [
    ['Map the work, not the screens.', 'The real problem only showed once we followed one audit from start to finish.'],
    ['Test the flow before the pixels.', 'One email and one short page were enough to try the idea.'],
  ],
};
