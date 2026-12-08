import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";

export async function GET() {
  try {
    const { data, error } = await supabaseAdmin.from("site_settings").select("*");
    if (error) return NextResponse.json({ settings: {}, isLiveDb: false });
    const map: Record<string, unknown> = {};
    for (const row of data ?? []) map[row.key] = row.value;
    return NextResponse.json({ settings: map, isLiveDb: true });
  } catch {
    return NextResponse.json({ settings: {}, isLiveDb: false });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const { key, value } = await req.json();
    if (!key) return NextResponse.json({ error: "Setting key required" }, { status: 400 });

    const { data, error } = await supabaseAdmin
      .from("site_settings")
      .upsert({ key, value, updated_at: new Date().toISOString() }, { onConflict: "key" })
      .select()
      .single();

    if (error) return NextResponse.json({ error: error.message }, { status: 400 });
    return NextResponse.json({ setting: data });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed" },
      { status: 500 }
    );
  }
}
