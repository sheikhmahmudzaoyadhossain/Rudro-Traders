import { StoreShell } from "@/components/store/StoreShell";
import { ShopClient } from "@/components/store/ShopClient";
import { getStoreCatalog } from "@/lib/data-service";

export const dynamic = "force-dynamic";

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; search?: string }>;
}) {
  const params = await searchParams;
  const { products, categories, brands } = await getStoreCatalog();

  return (
    <StoreShell>
      <ShopClient
        products={products}
        categories={categories}
        brands={brands}
        initialCategory={params.category || ""}
        initialSearch={params.search || ""}
      />
    </StoreShell>
  );
}
