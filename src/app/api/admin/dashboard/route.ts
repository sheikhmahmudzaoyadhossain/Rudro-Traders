import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { DEMO_INVENTORY, DEMO_PRODUCTS } from "@/lib/supabase/demo-data";

export async function GET() {
  try {
    const [ordersRes, productsRes, invRes, histRes] = await Promise.all([
      supabaseAdmin.from("orders").select("*").order("created_at", { ascending: false }),
      supabaseAdmin.from("products").select("id, status"),
      supabaseAdmin
        .from("inventory_stocks")
        .select(`*, product:products(id, name, sku, cost_price), variant:product_variants(name, value)`),
      supabaseAdmin
        .from("stock_history")
        .select(`*, product:products(name, sku)`)
        .order("created_at", { ascending: false })
        .limit(8),
    ]);

    if (ordersRes.error || invRes.error) {
      return NextResponse.json({
        isLiveDb: false,
        kpis: {
          totalSales: 0,
          totalOrders: 0,
          pendingOrders: 0,
          totalProducts: DEMO_PRODUCTS.length,
          outOfStock: 0,
          lowStock: DEMO_INVENTORY.filter((i) => i.current_stock <= i.low_stock_threshold).length,
          stockValue: DEMO_INVENTORY.reduce(
            (sum, i) => sum + i.current_stock * Number(i.product?.cost_price ?? 0),
            0
          ),
        },
        recentOrders: [],
        lowStockItems: DEMO_INVENTORY.filter((i) => i.current_stock <= i.low_stock_threshold),
        recentStockHistory: [],
      });
    }

    const orders = ordersRes.data ?? [];
    const products = productsRes.data ?? [];
    const inventory = invRes.data ?? [];

    const totalSales = orders
      .filter((o) => o.order_status !== "cancelled" && o.order_status !== "returned")
      .reduce((sum, o) => sum + Number(o.total_amount || 0), 0);

    const pendingOrders = orders.filter((o) => o.order_status === "pending").length;
    const outOfStock = inventory.filter((i) => i.current_stock === 0).length;
    const lowStockItems = inventory.filter(
      (i) => i.current_stock > 0 && i.current_stock <= i.low_stock_threshold
    );
    const stockValue = inventory.reduce(
      (sum, i) => sum + Number(i.current_stock) * Number(i.product?.cost_price ?? 0),
      0
    );

    return NextResponse.json({
      isLiveDb: true,
      kpis: {
        totalSales,
        totalOrders: orders.length,
        pendingOrders,
        totalProducts: products.length,
        outOfStock,
        lowStock: lowStockItems.length,
        stockValue,
      },
      recentOrders: orders.slice(0, 6),
      lowStockItems: inventory.filter((i) => i.current_stock <= i.low_stock_threshold).slice(0, 8),
      recentStockHistory: histRes.data ?? [],
    });
  } catch {
    return NextResponse.json({
      isLiveDb: false,
      kpis: {
        totalSales: 0,
        totalOrders: 0,
        pendingOrders: 0,
        totalProducts: DEMO_PRODUCTS.length,
        outOfStock: 0,
        lowStock: 0,
        stockValue: 0,
      },
      recentOrders: [],
      lowStockItems: [],
      recentStockHistory: [],
    });
  }
}
