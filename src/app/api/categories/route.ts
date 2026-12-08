import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { DEMO_BRANDS, DEMO_CATEGORIES } from "@/lib/supabase/demo-data";
import { slugify } from "@/lib/format";

export async function GET() {
  try {
    const [catRes, brandRes] = await Promise.all([
      supabaseAdmin.from("categories").select("*").order("sort_order", { ascending: true }),
      supabaseAdmin.from("brands").select("*").order("name", { ascending: true }),
    ]);
    if (catRes.error) {
      return NextResponse.json({ categories: DEMO_CATEGORIES, brands: DEMO_BRANDS, isLiveDb: false });
    }
    return NextResponse.json({
      categories: catRes.data ?? [],
      brands: brandRes.data ?? [],
      isLiveDb: true,
    });
  } catch {
    return NextResponse.json({ categories: DEMO_CATEGORIES, brands: DEMO_BRANDS, isLiveDb: false });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (body.type === "brand") {
      const { name, country } = body;
      const { data, error } = await supabaseAdmin
        .from("brands")
        .insert({ name, slug: slugify(name), country: country || null })
        .select()
        .single();
      if (error) return NextResponse.json({ error: error.message }, { status: 400 });
      return NextResponse.json({ brand: data }, { status: 201 });
    }

    const { name, description, image_url, sort_order = 0 } = body;
    const { data, error } = await supabaseAdmin
      .from("categories")
      .insert({
        name,
        slug: slugify(name),
        description: description || null,
        image_url: image_url || null,
        sort_order: Number(sort_order) || 0,
      })
      .select()
      .single();
    if (error) return NextResponse.json({ error: error.message }, { status: 400 });
    return NextResponse.json({ category: data }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed" },
      { status: 500 }
    );
  }
}
