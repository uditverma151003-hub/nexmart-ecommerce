import { Hero } from "@/components/sections/hero";
import { MarqueeBanner } from "@/components/sections/marquee-banner";
import { CategoriesGrid } from "@/components/sections/categories-grid";
import { TrendingProducts } from "@/components/sections/trending-products";
import { FlashSale } from "@/components/sections/flash-sale";
import { Testimonials } from "@/components/sections/testimonials";
import { Newsletter } from "@/components/sections/newsletter";

export default function Home() {
  return (
    <>
      <Hero />
      <MarqueeBanner />
      <CategoriesGrid />
      <TrendingProducts />
      <FlashSale />
      <Testimonials />
      <Newsletter />
    </>
  );
}
