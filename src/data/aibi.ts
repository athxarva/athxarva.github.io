// Shared content for the AiBi case study (and its design explorations in /lab).
// Section headings are first drafts; we review each one as its section is built.
export const aibiSections = [
  { id: 'overview', label: 'Overview', short: 'Overview' },
  { id: 'problem', label: 'The problem', short: 'Problem', h: 'Audit leads spent days chasing their own team for one answer.' },
  { id: 'before', label: 'How it worked', short: 'Before', h: 'One job was spread across six tools.' },
  { id: 'bet', label: 'The bet', short: 'Bet', h: 'Put the asking, tracking and chasing in one place.' },
  { id: 'tries', label: 'First tries', short: 'Tries', h: 'The first two versions showed everything, so nothing stood out.' },
  { id: 'skipped', label: 'What we dropped', short: 'Dropped', h: 'The ideas we tried and dropped, and why.' },
  { id: 'flow', label: 'The flow', short: 'Flow', h: 'From first request to signed letter in five steps.' },
  { id: 'principles', label: 'Principles', short: 'Rules', h: 'Three rules that shaped every screen.' },
  { id: 'results', label: 'Results', short: 'Results', h: 'About 75% fewer manual follow-ups.' },
];

export const aibiOverview = {
  eyebrow: 'AiBi · Audit software · B2B SaaS · Shipped',
  h1: 'Audit teams now get cleared in a few clicks, not days of chasing.',
  // Five-second read: impact numbers, then fit and value in one line.
  glance: [
    ['~75%', 'fewer manual follow-ups'],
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
  did: 'I ran the research, mapped the workflow, tested a rough AI prototype, and designed every screen through to launch.',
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
    'To see where the days went, I sat with audit leads and walked through a real engagement, step by step. I also collected what they actually used: the emails, the tracker sheets, the declaration documents and the final letters to the audit committee.',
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
    ['“I never know who’s left.”', 'A live list that puts the people who still need action at the top.'],
    ['“Chasing my own team feels awkward.”', 'Reminders that go out on their own, on a schedule the lead sets.'],
    ['“One conflict throws everything off.”', 'Conflicts show up in the same list, with their own next step.'],
    ['“The letter is just copy and paste.”', 'The letter to the audit committee fills itself in from the answers.'],
  ],
  heardNote: 'Paraphrased from interviews with audit leads.',
  proto: 'Before drawing any screens, I built a rough working prototype with an AI tool and put it in front of audit leads. It was ugly, but it showed the flow made sense, and where it didn’t.',
};

// 04 · First tries. Structure follows the original (solved / didn't solve per
// version); the lines are rewritten and need a check.
export const aibiTries = {
  lead: 'With the bet holding up, I designed it for real. It took two rounds to get the focus right.',
  versions: [
    {
      tag: 'V1',
      title: 'Give the answers a home',
      alt: 'First version: a table of team members with their independence status and a progress panel.',
      // V1 is rebuilt in HTML (ScreenV1). Each note selects the element marked
      // data-spot={target}, tagged with `label`. Both notes are from the original case study.
      screen: 'v1',
      notes: [
        { text: 'Good start, but still a list you would have had to read.', target: 'list', label: 'Team list' },
        { text: 'The progress card showed the big picture, but felt disconnected from the people causing it.', target: 'progress', label: 'Progress card' },
      ],
      solved: ['Every answer in one list, not an inbox', 'A status next to every name'],
      missed: ['The lead still scanned every row to find who was late', 'Reminders were still sent by hand'],
      heard: 'Leads liked it better than their spreadsheet, but still had to hunt for the next thing to do.',
    },
    {
      tag: 'V2',
      title: 'More visibility, less guessing',
      alt: 'Second version: the team table, an activity panel and a full preview of the letter on one page.',
      // Rebuilt in HTML (ScreenV2). Both notes are from the original case study.
      screen: 'v2',
      notes: [
        { text: 'I brought the next step onto the page, but showing the entire letter this early was overkill.', target: 'letter', label: 'Letter preview' },
        { text: 'Progress alone told me where we stood. Activity helped explain how we got there.', target: 'activity', label: 'Activity panel' },
      ],
      solved: ['A running log of who did what, and when', 'The letter on the same page as the answers'],
      missed: ['Everything had the same weight, so the next action got lost', 'Too much to read before you could act'],
      heard: 'Leads could see everything, but nothing told them where to start.',
    },
  ],
  turn: 'So the final version starts from one question: what needs me right now?',
};

// 05 · What we dropped. The three components rejected in the original case study.
// `mock` picks the rebuilt component shown for each (DroppedMock).
export const aibiDropped = [
  { mock: 'progress', h: 'Progress tracker', t: 'It made the next step clear, but split progress from the people behind it. The lead still had to look elsewhere to see who was holding things up.' },
  { mock: 'summary', h: 'Summary bar', t: 'A quick count of who was cleared, waiting or flagged. It answered “what’s happening?” but not “what do I do about it?”' },
  { mock: 'activity', h: 'Activity panel', t: 'A running history of every request and reply. Useful context, but not worth the space next to pending answers and conflicts.' },
] as const;

// 06 · The flow (dark), played like a screen recording. A cursor walks through each screen.
// All positions are fractions (0–1) of the screenshot, so they hold at any size.
// `fx` are layers drawn over the screenshot: `type` fills a field letter by letter, `fill`
// turns a greyed-out button solid, `ring` pulses around something, `toast` pops a message.
// `play` is the script: ['move', x, y, ms?], ['click'], ['type', fx, text], ['on', fx], ['wait', ms], ['zoom', 0|1].
type Box = [number, number, number, number]; // left, top, width, height
export type FlowFx = { key: string; kind: 'type' | 'fill' | 'ring' | 'toast'; box?: Box; text?: string; size?: number; hl?: boolean };
export type FlowAct = ['move', number, number, number?] | ['click'] | ['type', string, string] | ['on', string] | ['wait', number];
// `zoom` is how far the camera pushes in while the cursor works (it follows the cursor).
export const aibiFlow: { title: string; text: string; img: string; alt: string; scale?: number; zoom?: number; hints: string[]; fx: FlowFx[]; play: FlowAct[] }[] = [
  {
    title: 'Start', text: 'One button sends the declaration to the whole team.', img: 'start', zoom: 1.45, hints: ['Send the requests'],
    alt: 'Empty state with one button to send declaration requests.',
    fx: [{ key: 'sent', kind: 'toast', text: 'Requests sent to 7 team members' }],
    play: [['move', 0.648, 0.487, 1200], ['wait', 250], ['click'], ['on', 'sent'], ['wait', 1300]],
  },
  {
    title: 'Answer', text: 'Each person answers one question in under a minute.', img: 'answer', zoom: 1.8, hints: ['Pick “Yes, I am independent”', 'Sign with your name', 'Submit the declaration'],
    alt: 'The declaration screen: one question, independent or conflict, then a name to confirm.',
    fx: [
      { key: 'name', kind: 'type', box: [0.3725, 0.4935, 0.283, 0.041], size: 0.95 },
      { key: 'submit', kind: 'fill', box: [0.6735, 0.5556, 0.109, 0.0429], text: 'Submit declaration', size: 0.95 },
      { key: 'sent', kind: 'toast', text: 'Declaration submitted' },
    ],
    play: [['move', 0.4175, 0.4248, 1000], ['click'], ['wait', 200], ['move', 0.45, 0.517, 700], ['click'], ['type', 'name', 'James Turner'], ['on', 'submit'], ['wait', 250], ['move', 0.728, 0.577, 900], ['click'], ['on', 'sent'], ['wait', 1300]],
  },
  {
    title: 'Track', text: 'Live progress, with whoever is still pending at the top.', img: 'track', zoom: 1.6, hints: ['Remind everyone still pending'],
    alt: 'The tracker with everyone pending and progress at zero.',
    fx: [{ key: 'nudged', kind: 'toast', text: 'Reminders sent to 6 people' }],
    play: [['move', 0.47, 0.42, 1000], ['wait', 500], ['move', 0.892, 0.477, 1000], ['wait', 200], ['click'], ['on', 'nudged'], ['wait', 1300]],
  },
  {
    title: 'Remind and resolve', text: 'Reminders go out on their own. Conflicts get flagged for review.', img: 'remind', zoom: 1.7, hints: ['Open the independence letter'],
    alt: 'The tracker part way through, with a conflict flagged and counts updating.',
    fx: [{ key: 'conflict', kind: 'ring', box: [0.426, 0.616, 0.062, 0.028] }],
    play: [['move', 0.47, 0.645, 1000], ['on', 'conflict'], ['wait', 1400], ['move', 0.89, 0.478, 1000], ['wait', 200], ['click'], ['wait', 600]],
  },
  {
    title: 'Send the letter', text: 'The letter to the audit committee drafts itself from the answers.', img: 'letter', zoom: 1.8, hints: ['Address it to the committee', 'Publish the draft'],
    alt: 'The letter builder with a preview of the independence letter.',
    fx: [
      { key: 'to', kind: 'type', box: [0.36, 0.558, 0.195, 0.034], size: 1.05 },
      { key: 'preview', kind: 'type', box: [0.592, 0.474, 0.17, 0.02], size: 1.0, hl: true },
      { key: 'publish', kind: 'fill', box: [0.36, 0.921, 0.195, 0.037], text: 'Publish draft', size: 1.05 },
      { key: 'done', kind: 'toast', text: 'Draft ready for review' },
    ],
    play: [['move', 0.44, 0.575, 1100], ['click'], ['type', 'to', 'Acme Audit Committee'], ['wait', 150], ['type', 'preview', 'Acme Audit Committee'], ['on', 'publish'], ['wait', 200], ['move', 0.457, 0.94, 900], ['click'], ['on', 'done'], ['wait', 1800]],
  },
];

// 07 · Principles (headlines from the original case study).
export const aibiPrinciples = [
  ['Don’t make the lead count rows.', 'The tracker sorts by what needs action and does the counting, so the lead never tallies anything by hand.'],
  ['See it. Fix it. Keep moving.', 'Every problem shows up next to the button that fixes it, like a late reply next to its reminder.'],
  ['The system can nudge. The auditor still decides.', 'Reminders run on their own, but conflicts and the final letter always wait for a person.'],
];

// 08 · Results. ~75% and 6 → 1 come from the original case study; confirm the
// source before this goes live.
export const aibiResults = {
  stats: [
    ['~75%', 'fewer manual follow-ups'],
    ['6 → 1', 'tools, now one workflow'],
    ['3 clicks', 'from request to letter'],
  ],
  note: 'Measured with the audit leads who used it during beta.',
  learned: [
    ['Map the work, not the screens.', 'The real problem only showed up once we followed one engagement from start to finish.'],
    ['Test the flow before the pixels.', 'A rough AI prototype told us more in a week than polished mockups would have.'],
  ],
};
