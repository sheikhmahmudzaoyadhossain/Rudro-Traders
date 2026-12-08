export function formatBDT(amount: number | string | null | undefined): string {
  const num = Number(amount ?? 0);
  return `৳${num.toLocaleString("en-BD", { maximumFractionDigits: 0 })}`;
}

export function getDiscountPercent(regular: number, sale: number | null): number {
  if (!sale || sale >= regular || regular <= 0) return 0;
  return Math.round(((regular - sale) / regular) * 100);
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
