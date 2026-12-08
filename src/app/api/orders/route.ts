import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const status = searchParams.get("status");

  try {
    let query = supabaseAdmin
      .from("orders")
      .select(`*, items:order_items(*)`)
      .order("created_at", { ascending: false });

    if (status && status !== "all") {
      query = query.eq("order_status", status);
    }

    const { data, error } = await query;
    if (error) {
      return NextResponse.json({ orders: [], isLiveDb: false, error: error.message });
    }
    return NextResponse.json({ orders: data ?? [], isLiveDb: true });
  } catch {
    return NextResponse.json({ orders: [], isLiveDb: false });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      customer_name,
      customer_phone,
      customer_email,
      shipping_address,
      shipping_zone_id,
      shipping_zone_name,
      shipping_charge = 0,
      discount_amount = 0,
      coupon_code = null,
      payment_method = "cod",
      notes = null,
      items = [],
    } = body;

    if (!customer_name || !customer_phone || !shipping_address || !items.length) {
      return NextResponse.json(
        { error: "Customer name, phone, address, and at least one item are required." },
        { status: 400 }
      );
    }

    const orderNumber = `RT-${Date.now().toString().slice(-6)}-${Math.floor(100 + Math.random() * 900)}`;

    const subtotal = items.reduce(
      (sum: number, it: { unit_price: number; quantity: number }) =>
        sum + Number(it.unit_price) * Number(it.quantity),
      0
    );
    const totalAmount = Math.max(0, subtotal - Number(discount_amount) + Number(shipping_charge));

    // Upsert customer
    let customerId: string | null = null;
    const { data: existingCustomer } = await supabaseAdmin
      .from("customers")
      .select("id, total_orders, total_spent")
      .eq("phone", customer_phone)
      .maybeSingle();

    if (existingCustomer) {
      customerId = existingCustomer.id;
      await supabaseAdmin
        .from("customers")
        .update({
          full_name: customer_name,
          email: customer_email || null,
          address: shipping_address,
          total_orders: (existingCustomer.total_orders || 0) + 1,
          total_spent: Number(existingCustomer.total_spent || 0) + totalAmount,
          updated_at: new Date().toISOString(),
        })
        .eq("id", existingCustomer.id);
    } else {
      const { data: newCust } = await supabaseAdmin
        .from("customers")
        .insert({
          full_name: customer_name,
          phone: customer_phone,
          email: customer_email || null,
          address: shipping_address,
          total_orders: 1,
          total_spent: totalAmount,
        })
        .select("id")
        .single();
      customerId = newCust?.id ?? null;
    }

    // Create order
    const { data: order, error: orderErr } = await supabaseAdmin
      .from("orders")
      .insert({
        order_number: orderNumber,
        customer_id: customerId,
        customer_name,
        customer_phone,
        customer_email: customer_email || null,
        shipping_address,
        shipping_zone_id: shipping_zone_id || null,
        shipping_zone_name: shipping_zone_name || "Inside Dhaka",
        shipping_charge: Number(shipping_charge),
        subtotal,
        discount_amount: Number(discount_amount),
        coupon_code: coupon_code || null,
        total_amount: totalAmount,
        payment_method,
        payment_status: "unpaid",
        order_status: "pending",
        notes,
      })
      .select()
      .single();

    if (orderErr) {
      return NextResponse.json({ error: orderErr.message }, { status: 400 });
    }

    // Insert order items & deduct stock atomically
    const orderItemsPayload = items.map(
      (it: {
        product_id: string;
        variant_id?: string | null;
        product_name: string;
        variant_label?: string | null;
        sku: string;
        quantity: number;
        unit_price: number;
      }) => ({
        order_id: order.id,
        product_id: it.product_id,
        variant_id: it.variant_id || null,
        product_name: it.product_name,
        variant_label: it.variant_label || null,
        sku: it.sku,
        quantity: Number(it.quantity),
        unit_price: Number(it.unit_price),
        total_price: Number(it.unit_price) * Number(it.quantity),
      })
    );

    await supabaseAdmin.from("order_items").insert(orderItemsPayload);

    for (const it of orderItemsPayload) {
      await supabaseAdmin.rpc("adjust_inventory_stock", {
        p_product_id: it.product_id,
        p_variant_id: it.variant_id,
        p_change_type: "sale",
        p_quantity_change: -Math.abs(it.quantity),
        p_unit_cost: 0,
        p_reference_id: orderNumber,
        p_note: `Order ${orderNumber} placed by ${customer_name}`,
        p_created_by: "checkout",
      });
    }

    if (coupon_code) {
      const { data: cp } = await supabaseAdmin
        .from("coupons")
        .select("id, used_count")
        .eq("code", coupon_code.toUpperCase())
        .maybeSingle();
      if (cp) {
        await supabaseAdmin
          .from("coupons")
          .update({ used_count: (cp.used_count || 0) + 1 })
          .eq("id", cp.id);
      }
    }

    return NextResponse.json({ order: { ...order, items: orderItemsPayload } }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Order failed" },
      { status: 500 }
    );
  }
}
