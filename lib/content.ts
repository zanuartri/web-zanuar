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
  home: '/#top',
  mainLabel: 'Main',
  links: [
    { href: '/#work', label: 'Work' },
    { href: '/#about', label: 'About' },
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
  tools: { href: '/tools', label: 'Tools I use' },
  meta: 'Zanuar, December 2026',
} as const;

/**
 * Paste the ElevenLabs referral link from PartnerStack between the quotes.
 * While this is empty, /tools links to the plain ElevenLabs site and shows no
 * affiliate label or thank-you note.
 */
export const ELEVENLABS_AFFILIATE_URL: string = '';

export type ToolLogo = { onLight: string; onDark: string; width: number; height: number };

/**
 * Reads public/logos/{file}-light.svg and {file}-dark.svg, official and unaltered.
 * The card shows the tool name as text until both files exist. The logo keeps its
 * proportions inside the given width and height.
 */
const logo = (file: string, width: number, height: number): ToolLogo => ({
  onLight: `/logos/${file}-light.svg`,
  onDark: `/logos/${file}-dark.svg`,
  width,
  height,
});

export type StackTool = {
  name: string;
  logo: ToolLogo;
  plan: string;
  body: string;
  drawback?: string;
  href: string;
  /** Set only for an active referral link. It replaces `href` and is labelled. */
  affiliateUrl?: string;
};

export const STACK_FEATURED = {
  name: 'ElevenLabs',
  logo: logo('elevenlabs', 231, 30),
  title: 'Buat voice over Shorts',
  body: 'Cukup rekam suara sekali, sisanya pakai AI.',
  drawback: 'Clone suara cuma ada di paket berbayar.',
  href: 'https://elevenlabs.io',
  affiliateUrl: ELEVENLABS_AFFILIATE_URL,
} as const;

export type StackGroup = { title: string; items: readonly StackTool[] };

export const STACK_GROUPS: readonly StackGroup[] = [
  {
    title: 'AI buat coding',
    items: [
      {
        name: 'Claude',
        // Files not included: Anthropic asks for approval before its logo is used.
        logo: logo('claude', 200, 32),
        plan: 'Paket Pro',
        body: 'Buat coding bareng agent.',
        drawback: 'Sering kena limit.',
        href: 'https://claude.ai',
      },
      {
        name: 'ChatGPT',
        // Files not included: OpenAI asks for permission before its logo is used.
        logo: logo('chatgpt', 200, 32),
        plan: 'Paket Plus',
        body: 'Buat bikin gambar, sama coding pakai Codex.',
        drawback: 'Limit ChatGPT dan Codex digabung.',
        href: 'https://chatgpt.com',
      },
    ],
  },
  {
    title: 'Akses banyak model',
    items: [
      {
        name: 'Command Code Go',
        logo: logo('command-code', 216, 40),
        plan: 'Paket Go',
        body: 'Coding agent di terminal, bisa pakai banyak model.',
        drawback: 'Paket Go bisa ada iklannya.',
        href: 'https://commandcode.ai',
      },
      {
        name: 'OpenCode Go',
        logo: logo('opencode', 145, 26),
        plan: 'Paket Go',
        body: 'Langganan buat akses banyak model open source.',
        href: 'https://opencode.ai/go',
      },
      {
        name: 'OpenRouter',
        logo: logo('openrouter', 175, 32),
        plan: 'API',
        body: 'Satu API key buat banyak model.',
        drawback: 'Beli kreditnya kena fee.',
        href: 'https://openrouter.ai',
      },
    ],
  },
];

/** To switch /tools to English, translate this and the STACK_ data, then set `lang`. */
export const TOOLS_PAGE = {
  lang: 'id',
  metaTitle: 'Tools yang saya pakai · Zanuar',
  metaDescription: 'Tools yang saya pakai buat coding sama bikin konten.',
  bubble: 'hai, saya Zanuar',
  avatarAlt: 'Ilustrasi Zanuar',
  title: 'Tools yang saya pakai',
  lede: 'Buat coding sama bikin konten. Kalau ada minusnya, saya tulis juga.',
  openLabel: 'Buka',
  affiliateLabel: 'link affiliate',
  thanks: 'Kalau mau langganan, pakai link ini ya. Lumayan buat support saya bikin konten.',
  /** The ElevenLabs terms ask for both facts here: independent affiliate, may be compensated. */
  disclosure: 'Saya affiliate independen ElevenLabs, jadi bisa dapat imbalan dari link ini.',
  diagram: {
    label: 'Diagram: rekam suara sekali, jadi suara AI, lalu dipakai buat tiga Shorts.',
    record: 'Rekam sekali',
    voice: 'Suara AI',
    outputs: ['Shorts 1', 'Shorts 2', 'Shorts 3'],
    note: 'Satu rekaman buat banyak Shorts.',
  },
  /** Required by the ElevenLabs affiliate terms wherever its name or logo is shown. */
  trademark:
    'ElevenLabs and the ElevenLabs logo are registered trademarks or trademarks of ElevenLabs, Inc. Used with permission. zanuar.dev is not sponsored by, endorsed by, or affiliated with ElevenLabs except as an independent participant in the ElevenLabs Creator Affiliate Program. Other names and logos belong to their owners.',
} as const;

export const NOT_FOUND = {
  code: '404',
  title: 'This page took a nap.',
  body: 'The link might be old, or the page moved. The guide is still right here.',
  action: 'Back to the guide',
} as const;
