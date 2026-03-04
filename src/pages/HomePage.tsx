import { HeroSection } from '@/sections/HeroSection';
import { CategoriesSection } from '@/sections/CategoriesSection';
import { BestsellersSection } from '@/sections/BestsellersSection';
import { HowToOrderSection } from '@/sections/HowToOrderSection';
import { TestimonialsSection } from '@/sections/TestimonialsSection';
import { ClosingCTASection } from '@/sections/ClosingCTASection';

export function HomePage() {
  return (
    <main className="relative">
      <HeroSection />
      <CategoriesSection />
      <BestsellersSection />
      <HowToOrderSection />
      <TestimonialsSection />
      <ClosingCTASection />
    </main>
  );
}
