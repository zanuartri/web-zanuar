import Image from 'next/image';
import type { ToolLogo } from '@/lib/content';

export function Logo({ logo, alt }: { logo: ToolLogo; alt: string }) {
  const size = { width: logo.width, height: logo.height };

  return (
    <>
      <Image className="logo-on-light" src={logo.onLight} alt={alt} unoptimized {...size} />
      <Image className="logo-on-dark" src={logo.onDark} alt={alt} unoptimized {...size} />
    </>
  );
}
