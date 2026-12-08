import type {
  Brand,
  Category,
  Coupon,
  InventoryStock,
  Product,
  ShippingZone,
  StockHistoryEntry,
  Supplier,
} from "./types";

export const DEMO_CATEGORIES: Category[] = [
  {
    id: "11111111-1111-1111-1111-111111111101",
    name: "Cosmetics",
    slug: "cosmetics",
    description: "Lipsticks, Makeup, Fragrance & Beauty Tools",
    image_url: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&q=80",
    parent_id: null,
    sort_order: 1,
    is_active: true,
  },
  {
    id: "11111111-1111-1111-1111-111111111102",
    name: "Skincare",
    slug: "skincare",
    description: "Face Masks, Creams, Serums, Cleansers & Sunscreens",
    image_url: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600&q=80",
    parent_id: null,
    sort_order: 2,
    is_active: true,
  },
  {
    id: "11111111-1111-1111-1111-111111111103",
    name: "Baby Care",
    slug: "baby-care",
    description: "Baby Lotion, Baby Wash, Diapers, Baby Oil & Gentle Skincare",
    image_url: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=600&q=80",
    parent_id: null,
    sort_order: 3,
    is_active: true,
  },
];

export const DEMO_BRANDS: Brand[] = [
  { id: "22222222-2222-2222-2222-222222222201", name: "COSRX", slug: "cosrx", logo_url: null, country: "South Korea", is_active: true },
  { id: "22222222-2222-2222-2222-222222222202", name: "CeraVe", slug: "cerave", logo_url: null, country: "USA", is_active: true },
  { id: "22222222-2222-2222-2222-222222222203", name: "Maybelline", slug: "maybelline", logo_url: null, country: "USA", is_active: true },
  { id: "22222222-2222-2222-2222-222222222204", name: "The Ordinary", slug: "the-ordinary", logo_url: null, country: "Canada", is_active: true },
  { id: "22222222-2222-2222-2222-222222222205", name: "Aveeno Baby", slug: "aveeno-baby", logo_url: null, country: "USA", is_active: true },
  { id: "22222222-2222-2222-2222-222222222206", name: "Johnson's Baby", slug: "johnsons-baby", logo_url: null, country: "USA", is_active: true },
];

export const DEMO_PRODUCTS: Product[] = [
  {
    id: "33333333-3333-3333-3333-333333333301",
    name: "Velvet Matte Liquid Lipstick",
    slug: "velvet-matte-liquid-lipstick",
    sku: "RT-COS-001",
    barcode: "8901001001001",
    category_id: DEMO_CATEGORIES[0].id,
    brand_id: DEMO_BRANDS[2].id,
    short_description: "16-hour transfer-proof matte liquid lip color with vitamin E.",
    description: "Richly pigmented velvet matte liquid lipstick engineered for all-day comfort without drying out lips.",
    skin_type: "All Lip Types",
    ingredients: "Dimethicone, Isododecane, Tocopheryl Acetate (Vitamin E), Shea Butter Extract",
    usage_instructions: "Apply starting from the center of your upper lip and glide outward following the lip contour.",
    regular_price: 950,
    sale_price: 780,
    cost_price: 520,
    images: ["https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=800&q=80"],
    status: "active",
    is_featured: true,
    rating: 4.9,
    review_count: 42,
    category: DEMO_CATEGORIES[0],
    brand: DEMO_BRANDS[2],
    variants: [
      { id: "44444444-4444-4444-4444-444444444401", product_id: "33333333-3333-3333-3333-333333333301", name: "Shade", value: "Crimson Rose #01", sku: "RT-COS-001-CR", regular_price: 950, sale_price: 780, cost_price: 520, is_active: true },
      { id: "44444444-4444-4444-4444-444444444402", product_id: "33333333-3333-3333-3333-333333333301", name: "Shade", value: "Nude Mauve #04", sku: "RT-COS-001-NM", regular_price: 950, sale_price: 780, cost_price: 520, is_active: true },
    ],
    inventory_stocks: [
      { id: "s1", product_id: "33333333-3333-3333-3333-333333333301", variant_id: "44444444-4444-4444-4444-444444444401", current_stock: 45, low_stock_threshold: 10, warehouse_location: "Dhaka Main Warehouse", updated_at: new Date().toISOString() },
      { id: "s2", product_id: "33333333-3333-3333-3333-333333333301", variant_id: "44444444-4444-4444-4444-444444444402", current_stock: 32, low_stock_threshold: 10, warehouse_location: "Dhaka Main Warehouse", updated_at: new Date().toISOString() },
    ],
  },
  {
    id: "33333333-3333-3333-3333-333333333304",
    name: "Snail Mucin 96% Power Repairing Essence",
    slug: "snail-mucin-96-power-essence",
    sku: "RT-SKN-001",
    barcode: "8901002001001",
    category_id: DEMO_CATEGORIES[1].id,
    brand_id: DEMO_BRANDS[0].id,
    short_description: "Deep hydration & skin barrier repair essence (100ml).",
    description: "Formulated with 96.3% Snail Secretion Filtrate to replenish moisture, soothe redness, and fade dark spots.",
    skin_type: "All Skin Types, Sensitive, Acne-Prone",
    ingredients: "Snail Secretion Filtrate (96.3%), Betaine, Sodium Hyaluronate, Panthenol",
    usage_instructions: "After cleansing and toning, apply 2-3 pumps onto face and gently pat until absorbed.",
    regular_price: 1650,
    sale_price: 1380,
    cost_price: 950,
    images: ["https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&q=80"],
    status: "active",
    is_featured: true,
    rating: 4.95,
    review_count: 86,
    category: DEMO_CATEGORIES[1],
    brand: DEMO_BRANDS[0],
    variants: [],
    inventory_stocks: [
      { id: "s3", product_id: "33333333-3333-3333-3333-333333333304", variant_id: null, current_stock: 60, low_stock_threshold: 10, warehouse_location: "Dhaka Main Warehouse", updated_at: new Date().toISOString() },
    ],
  },
  {
    id: "33333333-3333-3333-3333-333333333305",
    name: "Niacinamide 10% + Zinc 1% Clarifying Serum",
    slug: "niacinamide-10-zinc-1-serum",
    sku: "RT-SKN-002",
    barcode: "8901002001002",
    category_id: DEMO_CATEGORIES[1].id,
    brand_id: DEMO_BRANDS[3].id,
    short_description: "High-strength vitamin & mineral blemish and pore-refining serum.",
    description: "Visibly regulates excess sebum, minimizes enlarged pores, and brightens uneven skin tone.",
    skin_type: "Oily, Combination, Blemish-Prone",
    ingredients: "Aqua, Niacinamide (10%), Zinc PCA (1%), Pentylene Glycol",
    usage_instructions: "Apply a few drops to the entire face morning and evening before heavier creams.",
    regular_price: 1150,
    sale_price: 980,
    cost_price: 640,
    images: ["https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800&q=80"],
    status: "active",
    is_featured: true,
    rating: 4.85,
    review_count: 64,
    category: DEMO_CATEGORIES[1],
    brand: DEMO_BRANDS[3],
    variants: [],
    inventory_stocks: [
      { id: "s4", product_id: "33333333-3333-3333-3333-333333333305", variant_id: null, current_stock: 55, low_stock_threshold: 10, warehouse_location: "Dhaka Main Warehouse", updated_at: new Date().toISOString() },
    ],
  },
  {
    id: "33333333-3333-3333-3333-333333333307",
    name: "Soothing Oat Daily Baby Lotion",
    slug: "soothing-oat-daily-baby-lotion",
    sku: "RT-BAB-001",
    barcode: "8901003001001",
    category_id: DEMO_CATEGORIES[2].id,
    brand_id: DEMO_BRANDS[4].id,
    short_description: "24-hour moisture with natural colloidal oatmeal for delicate baby skin.",
    description: "Pediatrician-recommended fragrance-free baby lotion that nourishes and protects sensitive newborn skin.",
    skin_type: "Delicate / Newborn / Eczema-Prone",
    ingredients: "Colloidal Oatmeal, Dimethicone, Glycerin, Shea Butter, Vitamin E",
    usage_instructions: "Apply generously after bath time or whenever baby skin feels dry.",
    regular_price: 1350,
    sale_price: 1150,
    cost_price: 780,
    images: ["https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=800&q=80"],
    status: "active",
    is_featured: true,
    rating: 4.95,
    review_count: 73,
    category: DEMO_CATEGORIES[2],
    brand: DEMO_BRANDS[4],
    variants: [
      { id: "44444444-4444-4444-4444-444444444405", product_id: "33333333-3333-3333-3333-333333333307", name: "Size", value: "227ml Bottle", sku: "RT-BAB-001-227", regular_price: 1350, sale_price: 1150, cost_price: 780, is_active: true },
      { id: "44444444-4444-4444-4444-444444444406", product_id: "33333333-3333-3333-3333-333333333307", name: "Size", value: "532ml Value Pump", sku: "RT-BAB-001-532", regular_price: 2100, sale_price: 1850, cost_price: 1280, is_active: true },
    ],
    inventory_stocks: [
      { id: "s5", product_id: "33333333-3333-3333-3333-333333333307", variant_id: "44444444-4444-4444-4444-444444444405", current_stock: 40, low_stock_threshold: 10, warehouse_location: "Dhaka Main Warehouse", updated_at: new Date().toISOString() },
      { id: "s6", product_id: "33333333-3333-3333-3333-333333333307", variant_id: "44444444-4444-4444-4444-444444444406", current_stock: 22, low_stock_threshold: 10, warehouse_location: "Dhaka Main Warehouse", updated_at: new Date().toISOString() },
    ],
  },
];

export const DEMO_SHIPPING_ZONES: ShippingZone[] = [
  { id: "sz-1", name: "Inside Dhaka", charge: 60, estimated_days: "1-2 Days", is_active: true },
  { id: "sz-2", name: "Dhaka Suburbs (Savar, Gazipur, Narayanganj)", charge: 100, estimated_days: "2-3 Days", is_active: true },
  { id: "sz-3", name: "Outside Dhaka (All Bangladesh)", charge: 120, estimated_days: "3-5 Days", is_active: true },
];

export const DEMO_COUPONS: Coupon[] = [
  { id: "cp-1", code: "RUDRO10", discount_type: "percentage", discount_value: 10, min_order_amount: 1000, max_discount: 500, usage_limit: 500, used_count: 0, is_active: true, expires_at: null },
  { id: "cp-2", code: "WELCOME100", discount_type: "fixed", discount_value: 100, min_order_amount: 800, max_discount: 100, usage_limit: 1000, used_count: 0, is_active: true, expires_at: null },
];

export const DEMO_SUPPLIERS: Supplier[] = [
  { id: "sup-1", name: "Dhaka Beauty Distributors", contact_person: "Tariqul Islam", phone: "+8801711000111", email: "supply@dhakabeauty.bd", address: "Gulshan-1, Dhaka", notes: null, is_active: true },
  { id: "sup-2", name: "PureCare Imports BD", contact_person: "Nusrat Jahan", phone: "+8801811000222", email: "orders@purecarebd.com", address: "Banani, Dhaka", notes: null, is_active: true },
];

export const DEMO_INVENTORY: InventoryStock[] = DEMO_PRODUCTS.flatMap((p) =>
  (p.inventory_stocks ?? []).map((s) => ({
    ...s,
    product: {
      id: p.id,
      name: p.name,
      sku: p.sku,
      cost_price: p.cost_price,
      sale_price: p.sale_price,
      regular_price: p.regular_price,
      images: p.images,
    },
    variant: p.variants?.find((v) => v.id === s.variant_id) ?? null,
  }))
);

export const DEMO_STOCK_HISTORY: StockHistoryEntry[] = [];
