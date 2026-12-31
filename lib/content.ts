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
 * affiliate label or disclosure.
 */
export const ELEVENLABS_AFFILIATE_URL: string = '';

export type StackTool = {
  name: string;
  kind: string;
  usedFor: string;
  drawback: string;
  action: string;
  href: string;
  /** Set only for an active referral link. It replaces `href` and is labelled. */
  affiliateUrl?: string;
};

export const STACK_TOOLS: readonly StackTool[] = [
  {
    name: 'ElevenLabs',
    kind: 'Suara AI',
    usedFor:
      'Voice-over di Shorts saya. Suara saya cukup direkam sekali, lalu dipakai lagi di video berikutnya.',
    drawback: 'Clone suara baru tersedia di paket berbayar.',
    action: 'Buka ElevenLabs',
    href: 'https://elevenlabs.io',
    affiliateUrl: ELEVENLABS_AFFILIATE_URL,
  },
  {
    name: 'Claude',
    kind: 'Paket Pro',
    usedFor: 'Ngoding bareng agent, termasuk untuk tool yang saya bagikan di situs ini.',
    drawback: 'Kuotanya dibatasi per 5 jam dan per minggu, dan saya sering mentok.',
    action: 'Buka Claude',
    href: 'https://claude.ai',
  },
  {
    name: 'ChatGPT',
    kind: 'Paket Plus',
    usedFor: 'Membuat gambar, dan ngoding lewat Codex.',
    drawback:
      'Kuota ChatGPT dan Codex digabung, jadi memakai yang satu mengurangi jatah yang lain.',
    action: 'Buka ChatGPT',
    href: 'https://chatgpt.com',
  },
  {
    name: 'OpenCode Go',
    kind: 'Langganan model AI',
    usedFor: 'Memakai beberapa model open source lewat satu langganan untuk proyek agent saya.',
    drawback: 'Daftar modelnya bisa berubah, dan kuotanya juga dibatasi.',
    action: 'Buka OpenCode',
    href: 'https://opencode.ai/go',
  },
  {
    name: 'Command Code Go',
    kind: 'Coding agent',
    usedFor: 'Coding agent di terminal, sebagai pilihan lain selain Claude dan Codex.',
    drawback: 'Paket ini bisa menampilkan iklan, dan pemakaiannya dibatasi per 5 jam dan per minggu.',
    action: 'Buka Command Code',
    href: 'https://commandcode.ai',
  },
  {
    name: 'OpenRouter',
    kind: 'API model AI',
    usedFor: 'Memanggil banyak model AI lewat satu API untuk proyek saya.',
    drawback: 'Ada biaya tambahan setiap membeli kredit.',
    action: 'Buka OpenRouter',
    href: 'https://openrouter.ai',
  },
];

/** To switch /tools to English, translate this and STACK_TOOLS, then set `lang`. */
export const TOOLS_PAGE = {
  lang: 'id',
  metaTitle: 'Tools yang saya pakai · Zanuar',
  metaDescription:
    'Tool yang saya pakai untuk ngoding bareng agent dan membuat konten, lengkap dengan kekurangannya.',
  eyebrow: 'Tools',
  title: 'Tools yang saya pakai',
  lede: 'Yang saya pakai untuk ngoding bareng agent dan membuat konten. Kekurangannya saya tulis juga.',
  disclosure:
    'Beberapa link di sini link affiliate. Saya dapat komisi kalau kamu berlangganan lewat link itu.',
  usedForLabel: 'Saya pakai untuk',
  drawbackLabel: 'Kekurangannya',
  affiliateLabel: 'link affiliate',
  items: STACK_TOOLS,
  /** Required by the ElevenLabs affiliate terms wherever its name is shown. */
  trademark:
    'ElevenLabs and the ElevenLabs logo are registered trademarks or trademarks of ElevenLabs, Inc. Used with permission. zanuar.dev is not sponsored by, endorsed by, or affiliated with ElevenLabs except as an independent participant in the ElevenLabs Creator Affiliate Program.',
} as const;

export const NOT_FOUND = {
  code: '404',
  title: 'This page took a nap.',
  body: 'The link might be old, or the page moved. The guide is still right here.',
  action: 'Back to the guide',
} as const;
