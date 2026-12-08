-- Migration: 002_kothakoli_parity.sql
-- Adds Website Manager (Appearance, Header Builder, Hero Slides, Footer) default settings into site_settings

INSERT INTO site_settings (key, value) VALUES
  ('appearance', '{
    "preset": "rudro-signature",
    "primaryColor": "#0a0a0a",
    "brandAccent": "#C8105B",
    "secondaryAccent": "#0D8A8A",
    "goldAccent": "#D4AF37",
    "backgroundColor": "#FFFFFF",
    "cardBackground": "#F5F5F5",
    "cardRadius": "16px",
    "buttonRadius": "12px",
    "fontFamily": "DM Sans"
  }'::jsonb),
  ('header_config', '{
    "rowHeight": 64,
    "horizontalPadding": 16,
    "showSearch": true,
    "showWishlist": true,
    "showCart": true,
    "showThemeToggle": true,
    "sticky": true,
    "searchPlaceholder": "Search cosmetics, skincare, baby care..."
  }'::jsonb),
  ('hero_slides', '[
    {
      "id": "slide-1",
      "title": "Glow Naturally, Care Gently.",
      "subtitle": "Authentic Cosmetics, Korean Skincare & Gentle Baby Care — delivered across Bangladesh.",
      "ctaText": "Shop Collection",
      "ctaLink": "/shop",
      "bgColor": "#FFF7FA",
      "textColor": "#1E293B",
      "accentColor": "#C8105B",
      "imageUrl": "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=900&q=80"
    },
    {
      "id": "slide-2",
      "title": "Clinical Skincare That Works.",
      "subtitle": "COSRX, CeraVe, The Ordinary & dermatologist-tested formulas with 100% authenticity.",
      "ctaText": "Explore Skincare",
      "ctaLink": "/shop?category=skincare",
      "bgColor": "#F0FDFA",
      "textColor": "#1E293B",
      "accentColor": "#0D8A8A",
      "imageUrl": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=900&q=80"
    },
    {
      "id": "slide-3",
      "title": "Pure Comfort for Little Ones.",
      "subtitle": "Tear-free baby wash, oat lotion & breathable diapers trusted by mothers.",
      "ctaText": "Shop Baby Care",
      "ctaLink": "/shop?category=baby-care",
      "bgColor": "#FEF9E7",
      "textColor": "#1E293B",
      "accentColor": "#C8105B",
      "imageUrl": "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=900&q=80"
    }
  ]'::jsonb),
  ('footer_config', '{
    "description": "Rudro Traders is your trusted destination for 100% authentic Cosmetics, dermatologist-tested Skincare, and gentle Baby Care essentials delivered across Bangladesh.",
    "phone": "+880 1700-000000",
    "address": "House 12, Road 4, Dhanmondi, Dhaka 1205, Bangladesh",
    "copyright": "2026 Rudro Traders. All rights reserved",
    "showPaymentBadges": true,
    "showDeliveryPartners": true
  }'::jsonb)
ON CONFLICT (key) DO NOTHING;
