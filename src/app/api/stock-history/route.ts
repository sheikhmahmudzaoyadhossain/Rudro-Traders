import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const productId = searchParams.get("productId");
  const changeType = searchParams.get("changeType");
  const from = searchParams.get("from");
  const to = searchParams.get("to");
  const format = searchParams.get("format");

  try {
    let query = supabaseAdmin
      .from("stock_history")
      .select(`*, product:products(name, sku), variant:product_variants(name, value, sku)`)
      .order("created_at", { ascending: false })
      .limit(500);

    if (productId && productId !== "all") query = query.eq("product_id", productId);
    if (changeType && changeType !== "all") query = query.eq("change_type", changeType);
    if (from) query = query.gte("created_at", from);
    if (to) query = query.lte("created_at", `${to}T23:59:59.999Z`);

    const { data, error } = await query;
    if (error) {
      return NextResponse.json({ history: [], isLiveDb: false, error: error.message });
    }

    const history = data ?? [];

    if (format === "csv") {
      const headers = [
        "Date",
        "Product",
        "SKU",
        "Variant",
        "Type",
        "Qty Change",
        "Prev Stock",
        "New Stock",
        "Unit Cost",
        "Reference",
        "Note",
        "Actor",
      ];
      const rows = history.map((h) => [
        h.created_at,
        `"${(h.product?.name || "").replace(/"/g, '""')}"`,
        h.variant?.sku || h.product?.sku || "",
        h.variant ? `"${h.variant.name}: ${h.variant.value}"` : "",
        h.change_type,
        h.quantity_change,
        h.previous_stock,
        h.new_stock,
        h.unit_cost,
        h.reference_id || "",
        `"${(h.note || "").replace(/"/g, '""')}"`,
        h.created_by,
      ]);
      const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
      return new NextResponse(csv, {
        headers: {
          "Content-Type": "text/csv; charset=utf-8",
          "Content-Disposition": `attachment; filename="rudro-traders-stock-history.csv"`,
        },
      });
    }

    return NextResponse.json({ history, isLiveDb: true });
  } catch {
    return NextResponse.json({ history: [], isLiveDb: false });
  }
}
