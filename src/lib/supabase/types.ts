export type StockChangeType =
  | "purchase"
  | "sale"
  | "return"
  | "damage"
  | "adjustment"
  | "opening";

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled"
  | "returned";

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image_url: string | null;
  parent_id: string | null;
  sort_order: number;
  is_active: boolean;
}

export interface Brand {
  id: string;
  name: string;
  slug: string;
  logo_url: string | null;
  country: string | null;
  is_active: boolean;
}

export interface ProductVariant {
  id: string;
  product_id: string;
  name: string;
  value: string;
  sku: string;
  regular_price: number | null;
  sale_price: number | null;
  cost_price: number | null;
  is_active: boolean;
}

export interface InventoryStock {
  id: string;
  product_id: string;
  variant_id: string | null;
  current_stock: number;
  low_stock_threshold: number;
  warehouse_location: string;
  updated_at: string;
  product?: {
    id: string;
    name: string;
    sku: string;
    cost_price: number;
    sale_price: number | null;
    regular_price: number;
    images: string[];
  };
  variant?: {
    id: string;
    name: string;
    value: string;
    sku: string;
  } | null;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  sku: string;
  barcode: string | null;
  category_id: string | null;
  brand_id: string | null;
  short_description: string | null;
  description: string | null;
  skin_type: string | null;
  ingredients: string | null;
  usage_instructions: string | null;
  regular_price: number;
  sale_price: number | null;
  cost_price: number;
  images: string[];
  status: "active" | "draft" | "archived";
  is_featured: boolean;
  rating: number;
  review_count: number;
  created_at?: string;
  category?: Category | null;
  brand?: Brand | null;
  variants?: ProductVariant[];
  inventory_stocks?: InventoryStock[];
}

export interface StockHistoryEntry {
  id: string;
  product_id: string;
  variant_id: string | null;
  change_type: StockChangeType;
  quantity_change: number;
  previous_stock: number;
  new_stock: number;
  unit_cost: number;
  reference_id: string | null;
  note: string | null;
  created_by: string;
  created_at: string;
  product?: { name: string; sku: string } | null;
  variant?: { name: string; value: string; sku: string } | null;
}

export interface Supplier {
  id: string;
  name: string;
  contact_person: string | null;
  phone: string | null;
  email: string | null;
  address: string | null;
  notes: string | null;
  is_active: boolean;
}

export interface PurchaseOrder {
  id: string;
  po_number: string;
  supplier_id: string | null;
  status: "draft" | "ordered" | "received" | "cancelled";
  total_amount: number;
  note: string | null;
  received_at: string | null;
  created_by: string;
  created_at: string;
  supplier?: Supplier | null;
  items?: Array<{
    id: string;
    product_id: string;
    variant_id: string | null;
    quantity: number;
    unit_cost: number;
    total_cost: number;
    product?: { name: string; sku: string };
    variant?: { name: string; value: string } | null;
  }>;
}

export interface ShippingZone {
  id: string;
  name: string;
  charge: number;
  estimated_days: string;
  is_active: boolean;
}

export interface Coupon {
  id: string;
  code: string;
  discount_type: "percentage" | "fixed";
  discount_value: number;
  min_order_amount: number;
  max_discount: number | null;
  usage_limit: number | null;
  used_count: number;
  is_active: boolean;
  expires_at: string | null;
}

export interface Customer {
  id: string;
  full_name: string;
  phone: string;
  email: string | null;
  address: string | null;
  city: string | null;
  total_orders: number;
  total_spent: number;
  created_at: string;
}

export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string;
  variant_id: string | null;
  product_name: string;
  variant_label: string | null;
  sku: string;
  quantity: number;
  unit_price: number;
  total_price: number;
}

export interface Order {
  id: string;
  order_number: string;
  customer_id: string | null;
  customer_name: string;
  customer_phone: string;
  customer_email: string | null;
  shipping_address: string;
  shipping_zone_id: string | null;
  shipping_zone_name: string;
  shipping_charge: number;
  subtotal: number;
  discount_amount: number;
  coupon_code: string | null;
  total_amount: number;
  payment_method: "cod" | "bkash" | "nagad" | "card";
  payment_status: "unpaid" | "paid" | "refunded";
  order_status: OrderStatus;
  courier_partner: string | null;
  tracking_code: string | null;
  notes: string | null;
  created_at: string;
  items?: OrderItem[];
}
