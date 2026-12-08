export interface HeroSlide {
  id: string;
  title: string;
  subtitle: string;
  ctaText: string;
  ctaLink: string;
  bgColor: string;
  textColor: string;
  accentColor: string;
  imageUrl: string;
}

export interface AppearanceConfig {
  preset: string;
  primaryColor: string;
  brandAccent: string;
  secondaryAccent: string;
  goldAccent: string;
  backgroundColor: string;
  cardBackground: string;
  cardRadius: string;
  buttonRadius: string;
}

export const DEFAULT_APPEARANCE: AppearanceConfig = {
  preset: "rudro-signature",
  primaryColor: "#0a0a0a",
  brandAccent: "#C8105B",
  secondaryAccent: "#0D8A8A",
  goldAccent: "#D4AF37",
  backgroundColor: "#FFFFFF",
  cardBackground: "#F5F5F5",
  cardRadius: "16px",
  buttonRadius: "12px",
};

export const DEFAULT_HERO_SLIDES: HeroSlide[] = [
  {
    id: "slide-1",
    title: "Glow Naturally, Care Gently.",
    subtitle:
      "Authentic Cosmetics, Korean Skincare & Gentle Baby Care — delivered across Bangladesh.",
    ctaText: "Shop Collection",
    ctaLink: "/shop",
    bgColor: "#FFF7FA",
    textColor: "#1E293B",
    accentColor: "#C8105B",
    imageUrl: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=900&q=80",
  },
  {
    id: "slide-2",
    title: "Clinical Skincare That Works.",
    subtitle:
      "COSRX, CeraVe, The Ordinary & dermatologist-tested formulas with 100% authenticity.",
    ctaText: "Explore Skincare",
    ctaLink: "/shop?category=skincare",
    bgColor: "#F0FDFA",
    textColor: "#1E293B",
    accentColor: "#0D8A8A",
    imageUrl: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=900&q=80",
  },
  {
    id: "slide-3",
    title: "Pure Comfort for Little Ones.",
    subtitle: "Tear-free baby wash, oat lotion & breathable diapers trusted by mothers.",
    ctaText: "Shop Baby Care",
    ctaLink: "/shop?category=baby-care",
    bgColor: "#FEF9E7",
    textColor: "#1E293B",
    accentColor: "#C8105B",
    imageUrl: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=900&q=80",
  },
];
