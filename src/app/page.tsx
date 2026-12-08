import { StoreShell } from "@/components/store/StoreShell";
import { HeroSlider } from "@/components/store/HeroSlider";
import { HomeContentClient } from "@/components/store/HomeContentClient";
import { getSiteSettings, getStoreCatalog } from "@/lib/data-service";
import { DEFAULT_HERO_SLIDES, type HeroSlide } from "@/lib/theme-defaults";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [{ products, categories }, settings] = await Promise.all([
    getStoreCatalog(),
    getSiteSettings(),
  ]);

  const slides =
    Array.isArray(settings.hero_slides) && settings.hero_slides.length > 0
      ? (settings.hero_slides as HeroSlide[])
      : DEFAULT_HERO_SLIDES;

  return (
    <StoreShell>
      <HeroSlider slides={slides} />
      <HomeContentClient products={products} categories={categories} />
    </StoreShell>
  );
}
