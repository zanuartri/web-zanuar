export const SITE = {
  title: 'Zanuar · a field guide to coding with agents',
  description:
    'Small, friendly tools I build for the moments an agent gets stuck. zanuar-stack, router-mini, agent-memory and more.',
} as const;

export const THEME_STORAGE_KEY = 'zanuar-theme';

export const LINKS = {
  github: 'https://github.com/zanuartri',
  zanuarStack: 'https://github.com/zanuartri/zanuar-stack',
  routerMini: 'https://github.com/zanuartri/router-mini',
  agentMemory: 'https://github.com/zanuartri/agent-memory',
  herdrRig: 'https://github.com/zanuartri/herdr-rig',
  webZanuar: 'https://github.com/zanuartri/web-zanuar',
  email: 'mailto:triromadon@gmail.com',
} as const;

export const NAV = {
  skip: 'Skip to content',
  brand: 'zanuar',
  mainLabel: 'Main',
  links: [
    { href: '#work', label: 'Work' },
    { href: '#about', label: 'About' },
  ],
  github: 'GitHub',
  themeLabel: 'Ganti tema',
  themeTitle: {
    light: 'Ganti tema, sekarang terang',
    dark: 'Ganti tema, sekarang gelap',
  },
} as const;

export const HERO = {
  title: 'A field guide to coding with agents.',
  lede: 'Small, friendly tools I build for the moments an agent gets stuck.',
  firstCta: 'Explore work',
  secondCta: 'Small tools',
  bubble: "hi, i'm Zanuar",
  avatarAlt: 'Illustrated portrait of Zanuar',
} as const;

export const FEATURED = {
  eyebrow: 'Featured project',
  title: 'zanuar-stack',
  lede: 'Skills that let coding agents work as a team: an orchestrator, a manager for each repo, and a worker and reviewer per ticket.',
  chips: ['Open source', 'Agent teams', 'Skills'],
  cta: 'Open the repository',
  href: LINKS.zanuarStack,
  diagram: {
    label:
      'Diagram: one orchestrator hands tickets to a repo manager, which splits work between a worker and a reviewer.',
    orchestrator: 'Orchestrator',
    manager: 'Repo manager',
    worker: 'Worker',
    reviewer: 'Reviewer',
    note: 'One manager per repo. One worker and one reviewer per ticket.',
  },
} as const;

export type Tool = {
  name: string;
  body: string;
  chips: readonly string[];
  action: string;
  ariaLabel: string;
  href: string;
};

export const TOOLS = {
  eyebrow: 'Small tools',
  title: 'Run them locally',
  lede: 'Two utilities that sit next to whatever agent I am using.',
  cards: [
    {
      name: 'router-mini',
      body: 'A small local OpenAI-compatible router for a few providers.',
      chips: ['Open source', 'Routing'],
      action: 'Repo',
      ariaLabel: 'router-mini on GitHub',
      href: LINKS.routerMini,
    },
    {
      name: 'agent-memory',
      body: 'Shared memory for coding agents, kept through hooks.',
      chips: ['Open source', 'Memory'],
      action: 'Repo',
      ariaLabel: 'agent-memory on GitHub',
      href: LINKS.agentMemory,
    },
  ] satisfies readonly Tool[],
} as const;

export type OtherWork = {
  name: string;
  kind: string;
  ariaLabel: string;
  href: string;
};

export const OTHER = {
  eyebrow: 'Also on GitHub',
  title: 'Other work',
  rows: [
    {
      name: 'herdr-rig',
      kind: 'Orchestration',
      ariaLabel: 'herdr-rig on GitHub',
      href: LINKS.herdrRig,
    },
    {
      name: 'web-zanuar',
      kind: 'This site',
      ariaLabel: 'web-zanuar on GitHub',
      href: LINKS.webZanuar,
    },
  ] satisfies readonly OtherWork[],
} as const;

export const ABOUT = {
  title: 'About me',
  body: 'I started in software and quality engineering, where I learned to care about the things that break. These days I build tools for coding with agents, and I share them here as they ship.',
} as const;

export const FOOTER = {
  title: 'If you build with agents too, come say hi.',
  action: 'Email me',
  meta: 'Zanuar, December 2026',
} as const;

export const NOT_FOUND = {
  code: '404',
  title: 'This page took a nap.',
  body: 'The link might be old, or the page moved. The guide is still right here.',
  action: 'Back to the guide',
} as const;
