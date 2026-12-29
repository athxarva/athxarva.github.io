// The 60-second version of every case study: components/case/Brief.astro draws them all the same way.
// Facts match the case study and the spoken script in briefAudio.ts: change them together.
import v1Wizard from '../assets/sorcea/v1-2.png';
import v2Table from '../assets/sorcea/v2-1.png';
import skynInsights from '../assets/sorcea/skyn-insights.webp';
import skynTable from '../assets/sorcea/skyn-table.webp';
import asuUpload from '../assets/asu/v2-background.png';
import asuBackground from '../assets/asu/live-background.png';
import asuTop from '../assets/asu/results-top.png';
import asuBottom from '../assets/asu/results-bottom.png';
import waterBefore from '../assets/water/before.png';
import waterFinal from '../assets/water/final.png';
import waterModes from '../assets/water/fix-modes.jpg';
import teslaPrice from '../assets/tesla/visibility-1.png';
import teslaEmail from '../assets/tesla/recognition.png';
import teslaFinal from '../assets/tesla/final-build.png';
import finDashboard from '../assets/finsync/final-dashboard.png';
import finHome from '../assets/finsync/m-home.jpg';
import finSplits from '../assets/finsync/m-splits.jpg';
import finStocks from '../assets/finsync/m-stocks.jpg';
import finBefore from '../assets/finsync/before-pinned.png';
import finPinned from '../assets/finsync/test-pinned.jpg';
import aibiV1 from '../assets/aibi/v1-tracker.png';
import aibiTracker from '../assets/aibi/tracker-full.png';
import aibiDeclare from '../assets/aibi/declare-screen.png';
import aibiDone from '../assets/aibi/completed.png';

/** A screen, or the part of it that makes the point: crop is [x, y, width, height] in the image's pixels. */
export interface Shot { img: ImageMetadata; alt: string; tag?: string; crop?: [number, number, number, number] }
export interface Decision {
  h: string;
  t: string;
  shots: Shot[];
  /** One above the other, for wide strips. */
  stack?: boolean;
  /** Draw the page's own "live" slot after the shots. */
  live?: string;
}
export interface Quick {
  title: string;
  /** Two sentences. The first is drawn darker. */
  problem: [string, string];
  facts: [string, string][];
  decisions: Decision[];
  tradeoff: string;
  /** "What I gave up" unless the honest answer is a limit on the work. */
  limitLabel?: string;
}

export const quick: Record<string, Quick> = {
  sorcea: {
    title: 'Giving beauty brands one place to ask their data',
    facts: [['Role', 'Product designer'], ['Timeline', '1.5 months'], ['Team', 'Product, engineering'], ['Outcome', 'Prototype, not measured']],
    problem: ['Beauty teams used 5–7 tools to answer one question.', 'Sorcea had its own skin and review data, but no way for brands to use it.'],
    decisions: [
      { h: 'Drop the wizard', t: 'It was easy to follow but too rigid. Analysts wanted to see the data first.', shots: [
        { img: v1Wizard, tag: 'Version 1', alt: 'Version 1: a step-by-step form for choosing filters.' },
        { img: v2Table, tag: 'Version 2', alt: 'Version 2: the data table, open from the start.' },
      ] },
      { h: 'Keep the filters in view', t: 'Most testers missed them in a dropdown, so I moved them to a fixed sidebar.', shots: [
        { img: v2Table, tag: 'Version 2', crop: [40, 270, 1700, 1100], alt: 'Version 2: filters inside a dropdown.' },
        { img: skynInsights, tag: 'Final', crop: [0, 120, 1500, 971], alt: 'The final design: filters in a sidebar beside the chart.' },
      ] },
      { h: 'Use real product names', t: 'Nobody recognised the product numbers. I fixed that before adding features.', shots: [
        { img: v2Table, tag: 'Version 2', crop: [40, 960, 1700, 800], alt: 'Version 2: rows grouped under Product 2 and Product 3.' },
        { img: skynTable, tag: 'Final', crop: [440, 540, 1980, 932], alt: 'The final design: products listed by name, such as Super Serum Skin Tint.' },
      ] },
    ],
    tradeoff: 'Version 2 gave analysts control, but lost newer users.',
  },
  careercatalyst: {
    title: 'Helping learners start from a goal, not a catalog',
    facts: [['Role', 'Product designer'], ['Timeline', '4 months'], ['Team', 'Product, engineering'], ['Outcome', 'Live since July 2025']],
    problem: ['Employees at partner companies couldn’t tell which program led to their goal.', 'I took it from research to the final screens and illustrations.'],
    decisions: [
      { h: 'Ask for less', t: 'People went back to browsing rather than upload a résumé. I kept one text box.', shots: [
        { img: asuUpload, tag: 'Before', crop: [40, 260, 1114, 1500], alt: 'Before: a text box, a résumé upload and a LinkedIn button.' },
        { img: asuBackground, tag: 'After', crop: [120, 520, 2640, 880], alt: 'After: one text box for your background.' },
      ] },
      { h: 'Keep the goal in view', t: 'Changing it used to mean starting over. Now it sits above the results.', shots: [
        { img: asuTop, crop: [280, 560, 3300, 1860], alt: 'Background and goal shown above the recommended programs.' },
      ] },
      { h: 'Explain every pick', t: 'Learners couldn’t tell if a course fit. Now each card says why it’s there.', shots: [
        { img: asuBottom, crop: [300, 0, 2820, 1820], alt: 'Three course cards, each with a “Why this course” note.' },
      ] },
    ],
    tradeoff: 'An editable path was too much to build, so learners lost some control.',
  },
  azwaterchatbot: {
    title: 'Making Arizona’s water easier to ask about',
    facts: [['Role', 'UX designer, researcher'], ['Timeline', '5 months'], ['Team', '3 UX students, professors, engineering'], ['Outcome', 'Launched, since rebuilt by ASU']],
    problem: ['Arizona has faced drought for 19 years, and its water information is scattered.', 'We reviewed the chatbot, interviewed residents, tested twice and redesigned it.'],
    decisions: [
      { h: 'Put the source under the reply', t: 'Trust came up first in our research. “View source” opens what’s behind the answer.', shots: [
        { img: waterFinal, crop: [160, 380, 1760, 780], alt: 'A reply from Blue with a View Source button under it.' },
      ] },
      { h: 'Remove “Action items”', t: 'Some people missed it. Some didn’t know what it meant.', stack: true, shots: [
        { img: waterModes, tag: 'Before', crop: [20, 652, 800, 104], alt: 'Before: Short, Detailed and Action Items buttons.' },
        { img: waterFinal, tag: 'After', crop: [180, 1006, 1740, 146], alt: 'After: Descriptive, Short and View Source buttons.' },
      ] },
      { h: 'Make it look like a chat', t: 'You on the right, Blue on the left. People already know how that works.', shots: [
        { img: waterBefore, tag: 'Before', alt: 'Before: every message in the same white box on the left.' },
        { img: waterFinal, tag: 'After', crop: [0, 0, 3456, 1882], alt: 'After: chat bubbles, with history at the side.' },
      ] },
    ],
    tradeoff: 'Removing “Action items” took away one way to shape a reply.',
  },
  tesla: {
    title: 'Finding out where buyers get stuck on tesla.com',
    facts: [['Role', 'Research, redesign'], ['Timeline', 'Aug – Dec 2023'], ['Context', 'Coursework'], ['Outcome', 'Prototype, not retested']],
    problem: ['Only one person in seven could finish every task.', 'The price already had gas savings taken off, and the site forgot your car unless you signed up.'],
    decisions: [
      { h: 'Show the real price first', t: 'The starting price and total price now come before any savings.', shots: [
        { img: teslaPrice, tag: 'tesla.com, 2023', alt: 'Before: Model S from $71,090, after estimated gas savings.' },
        { img: teslaFinal, tag: 'Redesign', crop: [70, 2920, 760, 240], alt: 'After: total price $76,000.' },
      ] },
      { h: 'Save without signing up', t: 'Five of seven people hit the email wall. Now a code brings your car back.', shots: [
        { img: teslaEmail, tag: 'tesla.com, 2023', alt: 'Before: an email address is needed to save a design.' },
        { img: teslaFinal, tag: 'Redesign', crop: [400, 905, 740, 180], alt: 'After: a configuration code under Build your own Model S.' },
      ] },
      { h: 'Give people four clear ways in', t: 'Build, buy from stock, get help or compare. Every car page starts there.', shots: [], live: 'The redesigned Model S page with four tiles: build your own, available now, help me choose and compare.' },
    ],
    limitLabel: 'What to keep in mind',
    tradeoff: '7 testers and 11 survey answers can’t speak for every buyer.',
  },
  finsync: {
    title: 'Putting four money apps into one',
    facts: [['Role', 'Product designer'], ['Timeline', 'Aug – Nov 2024'], ['Context', 'Coursework, concept'], ['Outcome', 'Tested concept, not live']],
    problem: ['Most people I interviewed had no clear view of their monthly spending.', 'It sat in a bank, a budgeting app, a splitting app and a stock app.'],
    decisions: [
      { h: 'Put it all in one app', t: 'None of the five apps I compared covered splits, budgets and investments.', shots: [
        { img: finDashboard, alt: 'Finsync’s dashboard: income, spending, cards and transactions.' },
      ] },
      { h: 'Move from a website to an app', t: 'My professor and peers pushed for something people could use on the go.', shots: [
        { img: finHome, alt: 'The mobile home screen.' }, { img: finSplits, alt: 'The mobile splits screen.' }, { img: finStocks, alt: 'The mobile stocks screen.' },
      ] },
      { h: 'Pin the stocks you watch', t: 'In testing, people kept searching for the same ones. Now they’re one tap away.', shots: [
        { img: finBefore, tag: 'Before', alt: 'Before: top assets chosen by the app.' }, { img: finPinned, tag: 'After', crop: [0, 0, 2000, 960], alt: 'After: your own pinned stocks.' },
      ] },
    ],
    limitLabel: 'What to keep in mind',
    tradeoff: 'It was a small study: 12 interviews and a few usability tests.',
  },
  aibi: {
    title: 'Clearing audit teams without the chasing',
    facts: [['Role', 'Product designer'], ['Timeline', '1.5 months, 2026'], ['Team', 'PM, engineers, audit leads'], ['Outcome', 'Shipped']],
    problem: ['Audit leads chased their own team across six tools for one answer.', 'I ran the research, tested the first prototype and designed every screen through to launch.'],
    decisions: [
      { h: 'Ask one question', t: 'I cut the org chart and client tabs from the first prototype. They weren’t needed.', shots: [
        { img: aibiDeclare, crop: [722, 368, 871, 525], alt: 'The declaration: are you independent of this client, yes or no.' },
      ] },
      { h: 'Put whoever needs action on top', t: 'In Version 1, leads still had to scan the rows to find who was late.', shots: [
        { img: aibiV1, tag: 'Version 1', crop: [500, 245, 2360, 1030], alt: 'Version 1: pending people mixed in with everyone else.' },
        { img: aibiTracker, tag: 'Shipped', crop: [750, 367, 3540, 1545], alt: 'Shipped: a reminder button on every pending row, and a count of who is left.' },
      ] },
      { h: 'Let a person make the final call', t: 'AiBi sends the reminders. Conflicts and the letter always wait for the lead.', shots: [
        { img: aibiDone, crop: [500, 250, 2360, 1110], alt: 'Six people independent, one conflict waiting for review, and a button to the letter.' },
      ] },
    ],
    tradeoff: 'I dropped the activity panel. It was useful, but not worth the space next to pending answers.',
  },
};
