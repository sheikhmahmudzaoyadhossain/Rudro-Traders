import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { DEMO_SUPPLIERS } from "@/lib/supabase/demo-data";

export async function GET() {
  try {
    const { data, error } = await supabaseAdmin.from("suppliers").select("*").order("name");
    if (error) return NextResponse.json({ suppliers: DEMO_SUPPLIERS, isLiveDb: false });
    return NextResponse.json({ suppliers: data ?? [], isLiveDb: true });
  } catch {
    return NextResponse.json({ suppliers: DEMO_SUPPLIERS, isLiveDb: false });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, contact_person, phone, email, address, notes } = body;
    if (!name) return NextResponse.json({ error: "Supplier name required" }, { status: 400 });

    const { data, error } = await supabaseAdmin
      .from("suppliers")
      .insert({ name, contact_person, phone, email, address, notes })
      .select()
      .single();
    if (error) return NextResponse.json({ error: error.message }, { status: 400 });
    return NextResponse.json({ supplier: data }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed" },
      { status: 500 }
    );
  }
}
