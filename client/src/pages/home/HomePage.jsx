// "/" — landing page tying every section of the site together. Reorder sections here.
import { AboutTeaser } from '@/features/home/AboutTeaser';
import { BookingCta } from '@/components/site';
import { HeroSection } from '@/features/home/HeroSection';
import { PathsGrid } from '@/features/home/PathsGrid';
import { ProgramsTeaser } from '@/features/home/ProgramsTeaser';
import { StepsSection } from '@/features/home/StepsSection';
import { TestimonialsTeaser } from '@/features/home/TestimonialsTeaser';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <PathsGrid />
      <AboutTeaser />
      <ProgramsTeaser />
      <StepsSection />
      <TestimonialsTeaser />
      <BookingCta />
    </>
  );
}
