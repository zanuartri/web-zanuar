import {
  About,
  Featured,
  Hero,
  OtherWork,
  SmallTools,
} from '@/components/home/sections';

export default function HomePage() {
  return (
    <main id="main">
      <Hero />
      <Featured />
      <SmallTools />
      <OtherWork />
      <About />
    </main>
  );
}
