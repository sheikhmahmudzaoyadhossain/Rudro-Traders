import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { DEMO_SHIPPING_ZONES } from "@/lib/supabase/demo-data";

export async function GET() {
  try {
    const { data, error } = await supabaseAdmin
      .from("shipping_zones")
      .select("*")
      .order("charge", { ascending: true });
    if (error) return NextResponse.json({ zones: DEMO_SHIPPING_ZONES, isLiveDb: false });
    return NextResponse.json({ zones: data ?? [], isLiveDb: true });
  } catch {
    return NextResponse.json({ zones: DEMO_SHIPPING_ZONES, isLiveDb: false });
  }
}

export async function POST(req: NextRequest) {
  try {
    const { name, charge, estimated_days } = await req.json();
    const { data, error } = await supabaseAdmin
      .from("shipping_zones")
      .insert({ name, charge: Number(charge) || 0, estimated_days: estimated_days || "2-3 Days" })
      .select()
      .single();
    if (error) return NextResponse.json({ error: error.message }, { status: 400 });
    return NextResponse.json({ zone: data }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed" },
      { status: 500 }
    );
  }
}
