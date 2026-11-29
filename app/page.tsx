import { About } from '@/components/home/about';
import { GuideIndex } from '@/components/home/guide-index';
import { Hero } from '@/components/home/hero';
import { ToolCards } from '@/components/home/tool-cards';
import { ZanuarStackSection } from '@/components/home/zanuar-stack-section';
import { Reveal } from '@/components/motion/reveal';

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Reveal>
        <GuideIndex />
      </Reveal>
      <Reveal>
        <ZanuarStackSection />
      </Reveal>
      <Reveal>
        <ToolCards />
      </Reveal>
      <Reveal>
        <About />
      </Reveal>
    </main>
  );
}
