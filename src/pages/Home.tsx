import { HeroSection } from '@/sections/HeroSection';
import { CategoriesSection } from '@/sections/CategoriesSection';
import { BenefitsSection } from '@/sections/BenefitsSection';
import { PopularProductsSection } from '@/sections/PopularProductsSection';
import { InstagramSection } from '@/sections/InstagramSection';
import { RecentlyViewed } from '@/components/RecentlyViewed';

export function Home() {
  return (
    <main>
      <HeroSection />
      <CategoriesSection />
      <BenefitsSection />
      <PopularProductsSection />
      <InstagramSection />
      <RecentlyViewed />
    </main>
  );
}
