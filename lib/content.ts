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

export type ToolIconName = 'agent' | 'image' | 'terminal' | 'layers' | 'api';

export type StackTool = {
  name: string;
  /** Own line icon. Most brands ask for approval before their logo is shown. */
  icon?: ToolIconName;
  plan: string;
  body: string;
  drawback: string;
  href: string;
  /** Set only for an active referral link. It replaces `href` and is labelled. */
  affiliateUrl?: string;
};

export const STACK_FEATURED: StackTool = {
  name: 'ElevenLabs',
  plan: 'Suara AI',
  body: 'Suara saya cukup direkam sekali, lalu dipakai lagi untuk voice-over Shorts berikutnya.',
  drawback: 'Tapi clone suara baru tersedia di paket berbayar.',
  href: 'https://elevenlabs.io',
  affiliateUrl: ELEVENLABS_AFFILIATE_URL,
};

export type StackGroup = { title: string; items: readonly StackTool[] };

export const STACK_GROUPS: readonly StackGroup[] = [
  {
    title: 'Teman ngoding',
    items: [
      {
        name: 'Claude',
        icon: 'agent',
        plan: 'Paket Pro',
        body: 'Buat ngoding bareng agent, termasuk untuk tool yang saya bagikan di situs ini.',
        drawback: 'Tapi kuotanya dibatasi per 5 jam dan per minggu, dan saya sering mentok.',
        href: 'https://claude.ai',
      },
      {
        name: 'ChatGPT',
        icon: 'image',
        plan: 'Paket Plus',
        body: 'Buat bikin gambar, dan ngoding lewat Codex.',
        drawback: 'Tapi kuota ChatGPT dan Codex jadi satu.',
        href: 'https://chatgpt.com',
      },
      {
        name: 'Command Code Go',
        icon: 'terminal',
        plan: 'Coding agent',
        body: 'Pilihan lain di terminal, selain Claude dan Codex.',
        drawback: 'Tapi paket ini bisa menampilkan iklan, dan dibatasi per 5 jam dan per minggu.',
        href: 'https://commandcode.ai',
      },
    ],
  },
  {
    title: 'Banyak model, satu pintu',
    items: [
      {
        name: 'OpenCode Go',
        icon: 'layers',
        plan: 'Langganan',
        body: 'Satu langganan untuk beberapa model open source, saya pakai di proyek agent.',
        drawback: 'Tapi daftar modelnya bisa berubah, dan kuotanya dibatasi.',
        href: 'https://opencode.ai/go',
      },
      {
        name: 'OpenRouter',
        icon: 'api',
        plan: 'API',
        body: 'Satu API untuk memanggil banyak model AI di proyek saya.',
        drawback: 'Tapi ada biaya tambahan setiap membeli kredit.',
        href: 'https://openrouter.ai',
      },
    ],
  },
];

/** To switch /tools to English, translate this and the STACK_ data, then set `lang`. */
export const TOOLS_PAGE = {
  lang: 'id',
  metaTitle: 'Tools yang saya pakai · Zanuar',
  metaDescription:
    'Tool yang saya pakai untuk ngoding bareng agent dan membuat konten, lengkap dengan kekurangannya.',
  bubble: 'hai, saya Zanuar',
  avatarAlt: 'Ilustrasi potret Zanuar',
  title: 'Tools yang saya pakai',
  lede: 'Buat ngoding bareng agent dan bikin Shorts. Kekurangannya saya tulis juga, biar kamu bisa menimbang sendiri.',
  featuredEyebrow: 'Buat voice-over',
  openLabel: 'Buka',
  affiliateLabel: 'link affiliate',
  thanks:
    'Kalau kamu berlangganan lewat link ini, kamu ikut mendukung saya bikin konten dan tool gratis. Makasih, ya!',
  /** The ElevenLabs terms ask for both facts here: independent affiliate, may be compensated. */
  disclosure: 'Saya affiliate independen ElevenLabs dan bisa menerima imbalan dari link ini.',
  diagram: {
    label: 'Diagram: suara direkam sekali, lalu dipakai untuk tiga video Shorts.',
    record: 'Rekam sekali',
    outputs: ['Shorts 1', 'Shorts 2', 'Shorts 3'],
    note: 'Satu rekaman, dipakai lagi di tiap video.',
  },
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
