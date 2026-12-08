import type { Metadata } from "next";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import { getSiteSettings } from "@/lib/data-service";
import type { AppearanceConfig, StoreInfoConfig } from "@/lib/theme-defaults";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const info = (settings.store_info as Partial<StoreInfoConfig> | undefined) ?? {};
  return {
    title: info.seoTitle || `${info.brandName || "Rudro Traders"} | ${info.tagline || "Cosmetics • Skincare • Baby Care"}`,
    description:
      info.seoDescription ||
      "100% Authentic Cosmetics, Skincare, and Baby Care products delivered across Bangladesh with Cash on Delivery.",
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await getSiteSettings();
  const initialStoreInfo = (settings.store_info as Partial<StoreInfoConfig> | undefined) ?? undefined;
  const initialAppearance = (settings.appearance as Partial<AppearanceConfig> | undefined) ?? undefined;

  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-white text-[#1E293B] antialiased">
        <StoreProvider
          initialStoreInfo={initialStoreInfo}
          initialAppearance={initialAppearance}
        >
          {children}
        </StoreProvider>
      </body>
    </html>
  );
}
