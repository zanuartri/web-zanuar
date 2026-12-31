import { existsSync } from 'node:fs';
import { join } from 'node:path';
import type { ToolLogo } from '@/lib/content';

/** Server only. /tools is static, so this runs once, at build time. */
export const hasLogoFiles = (logo: ToolLogo) =>
  [logo.onLight, logo.onDark].every((src) => existsSync(join(process.cwd(), 'public', src)));
