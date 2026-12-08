import type { Metadata } from "next";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";

export const metadata: Metadata = {
  title: "Rudro Traders | Cosmetics • Skincare • Baby Care",
  description:
    "100% Authentic Cosmetics, Skincare, and Baby Care products delivered across Bangladesh with Cash on Delivery.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-white text-[#1E293B] antialiased">
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
