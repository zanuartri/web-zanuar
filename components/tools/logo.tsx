import Image from 'next/image';
import type { ToolLogo } from '@/lib/content';

export function Logo({ logo, alt }: { logo: ToolLogo; alt: string }) {
  const size = { width: logo.width, height: logo.height };
  // Inline, because the Tailwind base sets `height: auto` on images.
  const shared = { ...size, style: size, unoptimized: true };

  return (
    <>
      <Image className="logo-on-light" src={logo.onLight} alt={alt} {...shared} />
      <Image className="logo-on-dark" src={logo.onDark} alt={alt} {...shared} />
    </>
  );
}
