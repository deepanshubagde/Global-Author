import { MotionConfig } from 'framer-motion';
import { ReadingProgressBar } from './components/VisualExplainers';
import { ClosingSections } from './components/sections/ClosingSections';
import { HeroSection } from './components/sections/HeroSection';
import { ProcessSections } from './components/sections/ProcessSections';
import { PublishingSections } from './components/sections/PublishingSections';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ReadingProgressBar />
      <main className="min-h-screen w-full overflow-x-clip bg-[#21130F] pb-16 text-[#F7F0E5] md:pb-0">
        <HeroSection />
        <ProcessSections />
        <PublishingSections />
        <ClosingSections />
      </main>
    </MotionConfig>
  );
}
