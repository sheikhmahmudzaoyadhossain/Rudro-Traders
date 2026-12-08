import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";

export async function GET() {
  try {
    const { data, error } = await supabaseAdmin
      .from("customers")
      .select("*")
      .order("total_spent", { ascending: false });
    if (error) return NextResponse.json({ customers: [], isLiveDb: false });
    return NextResponse.json({ customers: data ?? [], isLiveDb: true });
  } catch {
    return NextResponse.json({ customers: [], isLiveDb: false });
  }
}
