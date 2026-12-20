import { Hero, Marquee, TrustBar, CategoryGrid } from "@/components/home/Hero";
import { Bestsellers, SeasonalBanner, ShopByPet, NewArrivals, BundleSection, PetTeaser, Testimonials, PackGallery, JournalPreview, Newsletter } from "@/components/home/Sections";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <TrustBar />
      <CategoryGrid />
      <Bestsellers />
      <SeasonalBanner />
      <ShopByPet />
      <NewArrivals />
      <BundleSection />
      <PetTeaser />
      <Testimonials />
      <PackGallery />
      <JournalPreview />
      <Newsletter />
    </>
  );
}
