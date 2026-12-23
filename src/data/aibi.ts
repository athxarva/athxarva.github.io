// Shared content for the AiBi case study (and its design explorations in /lab).
// Section headings are first drafts; we review each one as its section is built.
export const aibiSections = [
  { id: 'overview', label: 'Overview', short: 'Overview' },
  { id: 'problem', label: 'The problem', short: 'Problem', h: 'Audit leads spent days chasing their own team for one answer.' },
  { id: 'before', label: 'How it worked', short: 'Before', h: 'One job was spread across six tools.' },
  { id: 'bet', label: 'The bet', short: 'Bet', h: 'Put the asking, tracking and chasing in one place.' },
  { id: 'first', label: 'First design', short: 'First', h: 'I cut the first prototype down to one question.' },
  { id: 'tries', label: 'Versions 1 and 2', short: 'V1, V2', h: 'The first two versions showed everything, so nothing stood out.' },
  { id: 'skipped', label: 'What we dropped', short: 'Dropped', h: 'The ideas we tried and dropped, and why.' },
  { id: 'flow', label: 'The flow', short: 'Flow', h: 'From the first request to the letter, in seven steps.' },
  { id: 'principles', label: 'Principles', short: 'Rules', h: 'Three rules that shaped every screen.' },
  { id: 'results', label: 'Results', short: 'Results', h: 'An estimated 75% fewer manual follow-ups.' },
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
  fit: ['Product designer', 'B2B SaaS, 0 → 1', 'Research → shipped UI'],
  lead:
    'Before an audit starts, everyone on the team has to confirm they have no ties to the client. At AiBi, a stealth audit startup, leads were collecting those answers by hand, across email, calls and spreadsheets. It could take days.',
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
  leads: [
    'Auditors have to be independent of the company they audit. No shares, no side jobs there, no close family on the payroll. So before any audit starts, every person on the team signs a declaration saying so.',
    'The form takes a minute. Getting a yes from every person on the team, logging each answer, and knowing when everyone is clear does not. That job landed on one senior auditor, on top of their real work.',
  ],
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
  quote: 'Auditors told me this part was frustrating: slow, tiring, and done by hand all over again for every new client.',
  quoteBy: 'Paraphrased from talking to auditors',
  painsTitle: 'Three things made it worse',
  pains: [
    ['Chasing was the job.', 'Every reminder was a personal email, a ping or a call, one person at a time.'],
    ['Nobody had the full picture.', 'Who had answered lived across an inbox, a spreadsheet and the lead’s memory.'],
    ['Every answer had to be on record.', 'A quick “yes, I’m fine” on a call still had to be written down for the audit file.'],
  ],
};

// 02 · How it worked. The steps and tools come from the workflow mapping and
// artifact review in the original case study; the "where it broke" notes are
// first drafts to confirm.
export const aibiBefore = {
  leads: [
    'To see where the days went, I sat with two audit leads and walked through a real engagement, step by step. I also collected what they actually used: the emails, the tracker sheets, the declaration documents and the final letters to the audit committee.',
    'None of the steps were hard. They were just scattered.',
  ],
  steps: [
    { step: 'Send the form', tools: ['Email', 'Word doc'], broke: 'The same email, rewritten for every audit.' },
    { step: 'Collect answers', tools: ['Email'], broke: 'Answers buried between out-of-office replies and questions.' },
    { step: 'Chase', tools: ['Chat', 'Phone'], broke: 'Nothing recorded who had been nudged, or how often.' },
    { step: 'Track', tools: ['Spreadsheet'], broke: 'Updated by hand, and out of date as soon as it was saved.' },
    { step: 'Handle conflicts', tools: ['Email', 'Shared drive'], broke: 'A conflict started its own thread, outside the tracker.' },
    { step: 'Write the letter', tools: ['Word doc'], broke: 'Names and dates copied from the sheet, one by one.' },
  ],
  reframe: ['Collecting the answers wasn’t the hard part.', 'Coordinating everyone around them was.'],
};

// 03 · The bet. HMW and the bet follow the original case study; the
// heard → did pairs are paraphrased from research (not quotes) and need a check.
export const aibiBet = {
  hmw: 'How might we get a whole audit team cleared without anyone chasing by hand?',
  lead: 'The bet was simple. Give the lead one place to ask, track, nudge, handle conflicts and see when the team is clear. If the tool did the chasing, the lead could get back to the audit.',
  merged: ['Request', 'Track', 'Remind', 'Conflicts', 'Letter'],
  heardTitle: 'What we heard, and what we did about it',
  heard: [
    ['They never knew who was left.', 'A live list that puts the people who still need action at the top.'],
    ['Chasing their own team felt awkward.', 'Reminders that go out on their own, on a schedule the lead sets.'],
    ['One conflict threw everything off.', 'Conflicts show up in the same list, with their own next step.'],
    ['The letter was just copy and paste.', 'The letter to the audit committee fills itself in from the answers.'],
  ],
  heardNote: 'Paraphrased from interviews with two audit leads.',
};

// 04 · First design. Facts confirmed by Atharva, 23 Dec 2026.
export const aibiFirst = {
  leads: [
    'My PM sent the first prototype: a declaration form, with extra tabs for the firm’s org chart and its client companies. I pushed back on both tabs. AiBi works on one client at a time, and an org chart doesn’t tell you if someone is independent.',
    'With those gone, it came down to one question sent by email. It ran in the product, and we tested it with a group of auditors and senior partners at the audit firm.',
  ],
  turn: ['The log ran by time, not by person.', 'The next version had to show who was still missing.'],
};

// 05 · First tries. Structure follows the original (solved / didn't solve per
// version); the lines are rewritten and need a check.
export const aibiTries = {
  lead: 'With the bet holding up, I designed it for real. It took two rounds to get the focus right.',
  versions: [
    {
      tag: 'V1',
      title: 'Give the answers a home',
      alt: 'First version: a table of team members with their independence status and a progress panel.',
      // Shown as a walkthrough (AibiTries). Both notes are from the original case study.
      v: 1 as const,
      notes: [
        { text: 'Good start, but still a list you would have had to read.', label: 'Team list' },
        { text: 'The progress card showed the big picture, but felt disconnected from the people causing it.', label: 'Progress card' },
      ],
      solved: ['Every answer in one list, not an inbox', 'A status next to every name'],
      missed: ['The lead still scanned every row to find who was late', 'Reminders were still sent by hand'],
      heard: 'Leads liked it better than their spreadsheet, but still had to hunt for the next thing to do.',
    },
    {
      tag: 'V2',
      title: 'More visibility, less guessing',
      alt: 'Second version: the team table, an activity panel and a full preview of the letter on one page.',
      // Shown as a walkthrough (AibiTries). Both notes are from the original case study.
      v: 2 as const,
      notes: [
        { text: 'I brought the next step onto the page, but showing the entire letter this early was overkill.', label: 'Letter preview' },
        { text: 'Progress alone told me where we stood. Activity helped explain how we got there.', label: 'Activity panel' },
      ],
      solved: ['A running log of who did what, and when', 'The letter on the same page as the answers'],
      missed: ['Everything had the same weight, so the next action got lost', 'Too much to read before you could act'],
      heard: 'Leads could see everything, but nothing told them where to start.',
    },
  ],
  turn: 'So the final version starts from one question: what needs me right now?',
};

// 06 · What we dropped. The three components rejected in the original case study.
// `mock` picks the rebuilt component shown for each (DroppedMock).
export const aibiDropped = [
  { mock: 'progress', h: 'Progress tracker', t: 'It made the next step clear, but split progress from the people behind it. The lead still had to look elsewhere to see who was holding things up.' },
  { mock: 'summary', h: 'Summary bar', t: 'A quick count of who was cleared, waiting or flagged. It answered “what’s happening?” but not “what do I do about it?”' },
  { mock: 'activity', h: 'Activity panel', t: 'A running history of every request and reply. Useful context, but not worth the space next to pending answers and conflicts.' },
] as const;

// 08 · Principles (headlines from the original case study).
export const aibiPrinciples = [
  ['Don’t make the lead count rows.', 'The tracker sorts by what needs action and does the counting, so the lead never tallies anything by hand.'],
  ['See it. Fix it. Keep moving.', 'Every problem shows up next to the button that fixes it, like a late reply next to its reminder.'],
  ['The system can nudge. The auditor still decides.', 'Reminders run on their own, but conflicts and the final letter always wait for a person.'],
];

// 09 · Results. ~75% is Atharva's estimate, not a measurement (confirmed 23 Dec 2026).
export const aibiResults = {
  stats: [
    ['~75%', 'fewer manual follow-ups (my estimate)'],
    ['6 → 1', 'tools, now one workflow'],
    ['3 clicks', 'from request to letter'],
  ],
  note: 'The 75% is my own estimate. I didn’t measure it.',
  learned: [
    ['Map the work, not the screens.', 'The real problem only showed up once we followed one engagement from start to finish.'],
    ['Test the flow before the pixels.', 'The first design we tested was one email and one short page. That was enough to try the idea before I drew a dashboard.'],
  ],
};
