-- Rudro Traders Seed Data
-- Categories, Brands, Products, Variants, Inventory Stocks, Opening Stock History, Shipping Zones, Coupons, Suppliers, Site Settings

-- 1. Categories
INSERT INTO categories (id, name, slug, description, image_url, sort_order, is_active) VALUES
  ('11111111-1111-1111-1111-111111111101', 'Cosmetics', 'cosmetics', 'Lipsticks, Makeup, Fragrance & Beauty Tools', 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&q=80', 1, true),
  ('11111111-1111-1111-1111-111111111102', 'Skincare', 'skincare', 'Face Masks, Creams, Serums, Cleansers & Sunscreens', 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600&q=80', 2, true),
  ('11111111-1111-1111-1111-111111111103', 'Baby Care', 'baby-care', 'Baby Lotion, Baby Wash, Diapers, Baby Oil & Gentle Skincare', 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=600&q=80', 3, true)
ON CONFLICT (slug) DO NOTHING;

-- 2. Brands
INSERT INTO brands (id, name, slug, country, is_active) VALUES
  ('22222222-2222-2222-2222-222222222201', 'COSRX', 'cosrx', 'South Korea', true),
  ('22222222-2222-2222-2222-222222222202', 'CeraVe', 'cerave', 'USA', true),
  ('22222222-2222-2222-2222-222222222203', 'Maybelline', 'maybelline', 'USA', true),
  ('22222222-2222-2222-2222-222222222204', 'The Ordinary', 'the-ordinary', 'Canada', true),
  ('22222222-2222-2222-2222-222222222205', 'Aveeno Baby', 'aveeno-baby', 'USA', true),
  ('22222222-2222-2222-2222-222222222206', 'Johnson''s Baby', 'johnsons-baby', 'USA', true)
ON CONFLICT (slug) DO NOTHING;

-- 3. Products (9 Flagship Products across Cosmetics, Skincare, Baby Care)
INSERT INTO products (
  id, name, slug, sku, barcode, category_id, brand_id, short_description, description,
  skin_type, ingredients, usage_instructions, regular_price, sale_price, cost_price,
  images, status, is_featured, rating, review_count
) VALUES
  -- Cosmetics
  (
    '33333333-3333-3333-3333-333333333301',
    'Velvet Matte Liquid Lipstick',
    'velvet-matte-liquid-lipstick',
    'RT-COS-001',
    '8901001001001',
    '11111111-1111-1111-1111-111111111101',
    '22222222-2222-2222-2222-222222222203',
    '16-hour transfer-proof matte liquid lip color with vitamin E.',
    'Richly pigmented velvet matte liquid lipstick engineered for all-day comfort without drying out lips. Smudge-proof and feather-light.',
    'All Lip Types',
    'Dimethicone, Isododecane, Tocopheryl Acetate (Vitamin E), Shea Butter Extract',
    'Apply starting from the center of your upper lip and glide outward following the lip contour.',
    950, 780, 520,
    '["https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=800&q=80", "https://images.unsplash.com/photo-1631214524020-7e18db9a8f92?w=800&q=80"]'::jsonb,
    'active', true, 4.9, 42
  ),
  (
    '33333333-3333-3333-3333-333333333302',
    'Silk Dewy Fit Foundation SPF 25',
    'silk-dewy-fit-foundation',
    'RT-COS-002',
    '8901001001002',
    '11111111-1111-1111-1111-111111111101',
    '22222222-2222-2222-2222-222222222203',
    'Buildable medium-to-full coverage foundation with natural radiant finish.',
    'Breathable liquid foundation infused with hyaluronic acid and SPF 25 for a flawless, poreless complexion in humid climates.',
    'Normal to Dry / Combination',
    'Aqua, Hyaluronic Acid, Niacinamide, Titanium Dioxide, Glycerin',
    'Blend 1-2 pumps evenly onto moisturized skin using a damp beauty sponge or brush.',
    1450, 1250, 820,
    '["https://images.unsplash.com/photo-1631730486784-5456119f69ae?w=800&q=80"]'::jsonb,
    'active', true, 4.8, 29
  ),
  (
    '33333333-3333-3333-3333-333333333303',
    'Rose Quartz 12-Piece Pro Brush Set',
    'rose-quartz-pro-brush-set',
    'RT-COS-003',
    '8901001001003',
    '11111111-1111-1111-1111-111111111101',
    '22222222-2222-2222-2222-222222222203',
    'Ultra-soft vegan synthetic bristles with travel pouch.',
    'Complete face and eye makeup brush collection crafted with cruelty-free taklon fibers and weighted rose-gold ferrules.',
    'All Skin Types',
    '100% Vegan Synthetic Taklon Bristles, Aluminum Ferrule',
    'Use fluffy brushes for powder & blush, angled brushes for contour, and dense brushes for foundation.',
    1850, 1490, 900,
    '["https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&q=80"]'::jsonb,
    'active', false, 4.7, 18
  ),
  -- Skincare
  (
    '33333333-3333-3333-3333-333333333304',
    'Snail Mucin 96% Power Repairing Essence',
    'snail-mucin-96-power-essence',
    'RT-SKN-001',
    '8901002001001',
    '11111111-1111-1111-1111-111111111102',
    '22222222-2222-2222-2222-222222222201',
    'Deep hydration & skin barrier repair essence (100ml).',
    'Formulated with 96.3% Snail Secretion Filtrate to replenish moisture, soothe redness, fade dark spots, and improve skin elasticity.',
    'All Skin Types, Sensitive, Acne-Prone',
    'Snail Secretion Filtrate (96.3%), Betaine, Butylene Glycol, Sodium Hyaluronate, Panthenol',
    'After cleansing and toning, apply 2-3 pumps onto face and gently pat until fully absorbed.',
    1650, 1380, 950,
    '["https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&q=80"]'::jsonb,
    'active', true, 4.95, 86
  ),
  (
    '33333333-3333-3333-3333-333333333305',
    'Niacinamide 10% + Zinc 1% Clarifying Serum',
    'niacinamide-10-zinc-1-serum',
    'RT-SKN-002',
    '8901002001002',
    '11111111-1111-1111-1111-111111111102',
    '22222222-2222-2222-2222-222222222204',
    'High-strength vitamin & mineral blemish and pore-refining serum.',
    'Visibly regulates excess sebum, minimizes enlarged pores, and brightens uneven skin tone.',
    'Oily, Combination, Blemish-Prone',
    'Aqua, Niacinamide (10%), Pentylene Glycol, Zinc PCA (1%), Tamarindus Indica Seed Gum',
    'Apply a few drops to the entire face morning and evening before heavier creams.',
    1150, 980, 640,
    '["https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800&q=80"]'::jsonb,
    'active', true, 4.85, 64
  ),
  (
    '33333333-3333-3333-3333-333333333306',
    'Ceramide Hydrating Facial Cleanser & Sunscreen Duo',
    'ceramide-hydrating-cleanser-sunscreen',
    'RT-SKN-003',
    '8901002001003',
    '11111111-1111-1111-1111-111111111102',
    '22222222-2222-2222-2222-222222222202',
    'Non-stripping daily ceramide cleanser with SPF 50+ broad spectrum.',
    'Developed with dermatologists to cleanse without disrupting the protective skin barrier, paired with invisible UV defense.',
    'Normal, Dry, Sensitive',
    'Ceramide NP, Ceramide AP, Ceramide EOP, Hyaluronic Acid, Glycerin',
    'Massage cleanser onto wet skin and rinse. Follow with moisturizer and sunscreen.',
    2100, 1790, 1250,
    '["https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800&q=80"]'::jsonb,
    'active', true, 4.9, 51
  ),
  -- Baby Care
  (
    '33333333-3333-3333-3333-333333333307',
    'Soothing Oat Daily Baby Lotion',
    'soothing-oat-daily-baby-lotion',
    'RT-BAB-001',
    '8901003001001',
    '11111111-1111-1111-1111-111111111103',
    '22222222-2222-2222-2222-222222222205',
    '24-hour moisture with natural colloidal oatmeal for delicate baby skin.',
    'Pediatrician-recommended fragrance-free baby lotion that nourishes and protects sensitive, dry newborn skin all day.',
    'Delicate / Newborn / Eczema-Prone',
    'Colloidal Oatmeal, Dimethicone, Glycerin, Shea Butter, Vitamin E',
    'Apply generously after bath time or whenever baby skin feels dry.',
    1350, 1150, 780,
    '["https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=800&q=80"]'::jsonb,
    'active', true, 4.95, 73
  ),
  (
    '33333333-3333-3333-3333-333333333308',
    'Tear-Free Head-to-Toe Baby Wash & Shampoo',
    'tear-free-baby-wash-shampoo',
    'RT-BAB-002',
    '8901003001002',
    '11111111-1111-1111-1111-111111111103',
    '22222222-2222-2222-2222-222222222206',
    'Ultra-gentle hypoallergenic cleanser free from parabens & sulfates.',
    'No More Tears formula gently cleanses baby hair and delicate skin without stripping natural oils.',
    'Newborn & Sensitive Skin',
    'Water, Cocamidopropyl Betaine, PEG-80 Sorbitan Laurate, Glycerin, Chamomile Extract',
    'Pour onto wet washcloth or hand, lather gently over hair and body, and rinse with warm water.',
    890, 740, 480,
    '["https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&q=80"]'::jsonb,
    'active', true, 4.85, 39
  ),
  (
    '33333333-3333-3333-3333-333333333309',
    'Ultra-Soft Breathable Baby Diapers (Mega Pack)',
    'ultra-soft-breathable-baby-diapers',
    'RT-BAB-003',
    '8901003001003',
    '11111111-1111-1111-1111-111111111103',
    '22222222-2222-2222-2222-222222222206',
    '12-hour leak protection with wetness indicator & cottony softness.',
    'Designed with air-channels and 3D absorbent core to keep babies dry, rash-free, and comfortable overnight.',
    'All Babies',
    'Hypoallergenic Cotton-Soft Non-Woven Sheet, Super Absorbent Polymer',
    'Fasten tabs symmetrically around waist; check wetness indicator strip.',
    1600, 1390, 1020,
    '["https://images.unsplash.com/photo-1519689680058-324335c77eba?w=800&q=80"]'::jsonb,
    'active', false, 4.8, 31
  )
ON CONFLICT (slug) DO NOTHING;

-- 4. Product Variants
INSERT INTO product_variants (id, product_id, name, value, sku, regular_price, sale_price, cost_price) VALUES
  ('44444444-4444-4444-4444-444444444401', '33333333-3333-3333-3333-333333333301', 'Shade', 'Crimson Rose #01', 'RT-COS-001-CR', 950, 780, 520),
  ('44444444-4444-4444-4444-444444444402', '33333333-3333-3333-3333-333333333301', 'Shade', 'Nude Mauve #04', 'RT-COS-001-NM', 950, 780, 520),
  ('44444444-4444-4444-4444-444444444403', '33333333-3333-3333-3333-333333333302', 'Shade', 'Warm Ivory 120', 'RT-COS-002-120', 1450, 1250, 820),
  ('44444444-4444-4444-4444-444444444404', '33333333-3333-3333-3333-333333333302', 'Shade', 'Natural Beige 220', 'RT-COS-002-220', 1450, 1250, 820),
  ('44444444-4444-4444-4444-444444444405', '33333333-3333-3333-3333-333333333307', 'Size', '227ml Bottle', 'RT-BAB-001-227', 1350, 1150, 780),
  ('44444444-4444-4444-4444-444444444406', '33333333-3333-3333-3333-333333333307', 'Size', '532ml Value Pump', 'RT-BAB-001-532', 2100, 1850, 1280),
  ('44444444-4444-4444-4444-444444444407', '33333333-3333-3333-3333-333333333309', 'Size', 'Medium (6-11 kg) - 52 pcs', 'RT-BAB-003-M', 1600, 1390, 1020),
  ('44444444-4444-4444-4444-444444444408', '33333333-3333-3333-3333-333333333309', 'Size', 'Large (9-14 kg) - 44 pcs', 'RT-BAB-003-L', 1600, 1390, 1020)
ON CONFLICT (sku) DO NOTHING;

-- 5. Initial Inventory Stocks & Opening Stock History via adjust_inventory_stock
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM stock_history WHERE change_type = 'opening' LIMIT 1) THEN
    PERFORM adjust_inventory_stock('33333333-3333-3333-3333-333333333301', '44444444-4444-4444-4444-444444444401', 'opening', 45, 520, 'INIT-001', 'Opening inventory seed', 'system');
    PERFORM adjust_inventory_stock('33333333-3333-3333-3333-333333333301', '44444444-4444-4444-4444-444444444402', 'opening', 32, 520, 'INIT-001', 'Opening inventory seed', 'system');
    PERFORM adjust_inventory_stock('33333333-3333-3333-3333-333333333302', '44444444-4444-4444-4444-444444444403', 'opening', 24, 820, 'INIT-001', 'Opening inventory seed', 'system');
    PERFORM adjust_inventory_stock('33333333-3333-3333-3333-333333333302', '44444444-4444-4444-4444-444444444404', 'opening', 8, 820, 'INIT-001', 'Opening inventory seed (Low Stock demo)', 'system');
    PERFORM adjust_inventory_stock('33333333-3333-3333-3333-333333333303', NULL, 'opening', 18, 900, 'INIT-001', 'Opening inventory seed', 'system');
    PERFORM adjust_inventory_stock('33333333-3333-3333-3333-333333333304', NULL, 'opening', 60, 950, 'INIT-001', 'Opening inventory seed', 'system');
    PERFORM adjust_inventory_stock('33333333-3333-3333-3333-333333333305', NULL, 'opening', 55, 640, 'INIT-001', 'Opening inventory seed', 'system');
    PERFORM adjust_inventory_stock('33333333-3333-3333-3333-333333333306', NULL, 'opening', 6, 1250, 'INIT-001', 'Opening inventory seed (Low Stock demo)', 'system');
    PERFORM adjust_inventory_stock('33333333-3333-3333-3333-333333333307', '44444444-4444-4444-4444-444444444405', 'opening', 40, 780, 'INIT-001', 'Opening inventory seed', 'system');
    PERFORM adjust_inventory_stock('33333333-3333-3333-3333-333333333307', '44444444-4444-4444-4444-444444444406', 'opening', 22, 1280, 'INIT-001', 'Opening inventory seed', 'system');
    PERFORM adjust_inventory_stock('33333333-3333-3333-3333-333333333308', NULL, 'opening', 50, 480, 'INIT-001', 'Opening inventory seed', 'system');
    PERFORM adjust_inventory_stock('33333333-3333-3333-3333-333333333309', '44444444-4444-4444-4444-444444444407', 'opening', 35, 1020, 'INIT-001', 'Opening inventory seed', 'system');
    PERFORM adjust_inventory_stock('33333333-3333-3333-3333-333333333309', '44444444-4444-4444-4444-444444444408', 'opening', 28, 1020, 'INIT-001', 'Opening inventory seed', 'system');
  END IF;
END $$;

-- 6. Shipping Zones
INSERT INTO shipping_zones (name, charge, estimated_days, is_active) VALUES
  ('Inside Dhaka', 60, '1-2 Days', true),
  ('Dhaka Suburbs (Savar, Gazipur, Narayanganj)', 100, '2-3 Days', true),
  ('Outside Dhaka (All Bangladesh)', 120, '3-5 Days', true)
ON CONFLICT (name) DO NOTHING;

-- 7. Coupons
INSERT INTO coupons (code, discount_type, discount_value, min_order_amount, max_discount, usage_limit, is_active) VALUES
  ('RUDRO10', 'percentage', 10, 1000, 500, 500, true),
  ('WELCOME100', 'fixed', 100, 800, 100, 1000, true)
ON CONFLICT (code) DO NOTHING;

-- 8. Suppliers
INSERT INTO suppliers (name, contact_person, phone, email, address) VALUES
  ('Dhaka Beauty Distributors', 'Tariqul Islam', '+8801711000111', 'supply@dhakabeauty.bd', 'Gulshan-1, Dhaka'),
  ('PureCare Imports BD', 'Nusrat Jahan', '+8801811000222', 'orders@purecarebd.com', 'Banani, Dhaka'),
  ('LittleAngel Baby Supplies', 'Kamrul Hasan', '+8801911000333', 'sales@littleangel.bd', 'Uttara Sector-7, Dhaka')
ON CONFLICT DO NOTHING;

-- 9. Site Settings
INSERT INTO site_settings (key, value) VALUES
  ('store_info', '{
    "brandName": "Rudro Traders",
    "tagline": "COSMETICS • SKINCARE • BABY CARE",
    "phone": "+880 1700-000000",
    "whatsapp": "8801700000000",
    "email": "support@rudrotraders.com",
    "address": "House 12, Road 4, Dhanmondi, Dhaka 1205, Bangladesh",
    "announcement": "100% Authentic Cosmetics, Skincare & Baby Care • Free Delivery on Orders Over ৳2,500 • Use Code RUDRO10"
  }'::jsonb),
  ('hero_banner', '{
    "badge": "100% AUTHENTIC & DERMATOLOGIST TESTED",
    "title": "Glow Naturally, Care Gently",
    "subtitle": "Discover curated Cosmetics, Korean & Clinical Skincare, and Gentle Baby Care essentials delivered across Bangladesh with Cash on Delivery.",
    "ctaPrimary": "Shop Collection",
    "ctaSecondary": "Explore Baby Care"
  }'::jsonb)
ON CONFLICT (key) DO NOTHING;
