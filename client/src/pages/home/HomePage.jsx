// "/" — the landing page. Each section is its own component in features/home.
import { CtaBanner } from '@/components/ui';
import { homeCta } from '@/data/home';
import { AboutPreview } from '@/features/home/AboutPreview';
import { HeroSection } from '@/features/home/HeroSection';
import { Marquee } from '@/features/home/Marquee';
import { PanelPreview } from '@/features/home/PanelPreview';
import { PlansSection } from '@/features/home/PlansSection';
import { ServicesSection } from '@/features/home/ServicesSection';
import { StatsStrip } from '@/features/home/StatsStrip';
import { StepsSection } from '@/features/home/StepsSection';
import { Testimonials } from '@/features/home/Testimonials';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsStrip />
      <Marquee />
      <AboutPreview />
      <ServicesSection />
      <StepsSection />
      <PlansSection />
      <PanelPreview />
      <Testimonials />
      <CtaBanner {...homeCta} />
    </>
  );
}
