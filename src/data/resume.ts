// The résumé on the site. Text from his Pune résumé (Atharva Wagh.pdf). When that changes, change this too.
// Never here: the phone number and the portfolio password in that PDF's header. This page is public.
export const resume = {
  summary:
    'Product and UX Designer specialising in AI, B2B SaaS, and B2C products, with a track record of shipping end-to-end design across enterprise platforms and early-stage startups. Strong product thinking, measurable outcomes, and deep fluency in design systems, complex workflows, and front-end coding. Looking to bring craft and velocity to teams building ambitious products.',
  place: 'Pune, India',
  jobs: [
    {
      company: 'Sorcea Labs', title: 'UX Design Intern', dates: 'May 2026 – Aug 2026', place: 'New York, USA',
      points: [
        'Led end-to-end UX design for a B2B analytics platform, owning user flows, information architecture, interaction models, and AI features.',
        'Redesigned company website by restructuring content hierarchy, navigation patterns, and community engagement flows, driving a 6% growth in users within the first month post-launch.',
        'Designed an AI insights experience that turns raw model outputs into layered, scannable information for non-technical users, using progressive disclosure and human-in-the-loop design.',
        'Shipped Sorcea’s consumer skincare scanner app, contributing to its growth to 3,000+ monthly active users through iterative usability improvements and mobile-first interaction patterns.',
      ],
    },
    {
      company: 'AiBi Stealth Startup', title: 'Product Design Intern', dates: 'Nov 2025 – May 2026', place: 'California, USA',
      points: [
        'Owned end-to-end design of a fintech platform, converting 20+ manual audit workflows into AI-native dashboards and increasing task-completion speed by 22%.',
        'Partnered with engineers and PMs to develop rapid prototypes and working solutions using AI-assisted coding, reducing design-to-development handoff time by 35%.',
        'Built a scalable AI product design system with 70+ reusable components, including overlays, modal variants, and interaction patterns, reducing future design cycles by 50%.',
        'Defined interaction models across complex AI workflows, using research and stakeholder feedback to validate product direction and ensure users retained control over critical actions.',
      ],
    },
    {
      company: 'Arizona State University', title: 'UX and Content Designer', dates: 'Jan 2024 – May 2025', place: 'Arizona, USA',
      points: [
        'Crafted and shipped 2 AI-powered B2B learning platforms for enterprise partners like Uber, Adidas, and Starbucks, improving program creation and customization experiences and contributing to 12% quarterly revenue growth.',
        'Designed the MVP and launch experience for the initial release of the Arizona state water chatbot, taking it from prototype to public launch, grossing nearly 50,000 users to date.',
        'Led full redesign of the American Marketing Association Phoenix chapter website, owning information architecture, content hierarchy, and visual design from brief to launch.',
        'Mapped 30+ user flows and restructured information architecture on major ASU landing pages based on moderated user testing, reducing bounce rates by 44% across priority landing pages.',
      ],
    },
    {
      company: 'eBizzbuddy Infotech', title: 'UI/UX Designer', dates: 'May 2022 – Jul 2023', place: 'Pune, India',
      points: [
        'Designed 10+ responsive web and mobile applications for B2B and B2C clients, applying cross-platform usability principles and accessibility-aware design patterns, achieving a 29% increase in user engagement.',
        'Collaborated with developers and PMs across agile sprints to iterate on designs, present multiple design directions, and incorporate cross-functional feedback.',
      ],
    },
  ],
  // "Interaction design" is listed twice in the PDF; once here.
  skills: [
    ['Design', 'UX design, UI design, Visual design, Interaction design, Mobile UX, Cross-platform design, Data-driven design, Responsive design, Information architecture, Design systems, Typography, Color theory, Spacing, Hierarchy, Composition, Motion design, Component libraries, WCAG 2.2, Accessible design'],
    ['Research & Validation', 'UX strategy, User research, User interviews, Usability testing, A/B testing, Heuristic evaluation, Journey mapping, Behavioural analytics (Hotjar, Mixpanel, FullStory)'],
    ['Tools', 'Figma, Claude, ChatGPT, Cursor, Relume, Granola, Emergent, Attention Insight, UX Pilot, Galileo AI, Adobe'],
    ['Technical', 'HTML, CSS, JavaScript (Advanced), React (Basic), REST API literacy, Prompt engineering'],
  ],
  education: [
    { school: 'Arizona State University', degree: 'MS Human-Computer Interaction', note: 'Major: User Experience | GPA: 4.0', dates: 'May 2025', place: 'Arizona, USA' },
    { school: 'MIT World Peace University', degree: 'B.Tech Computer Science Engineering', note: 'CGPA: 9.5', dates: 'Jun 2023', place: 'Pune, India' },
  ],
};
