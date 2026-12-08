"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowLeftRight,
  Boxes,
  ExternalLink,
  FolderTree,
  History,
  LayoutDashboard,
  LogOut,
  Menu,
  Package,
  PlusCircle,
  Settings,
  ShoppingCart,
  Tag,
  Truck,
  Users,
  Warehouse,
  X,
} from "lucide-react";

const NAV_GROUPS = [
  {
    label: "Overview",
    items: [{ href: "/admin", label: "Dashboard", icon: LayoutDashboard }],
  },
  {
    label: "Sales & Catalog",
    items: [
      { href: "/admin/orders", label: "Orders", icon: ShoppingCart },
      { href: "/admin/products", label: "Products", icon: Package },
      { href: "/admin/categories", label: "Categories & Brands", icon: FolderTree },
      { href: "/admin/coupons", label: "Coupons", icon: Tag },
      { href: "/admin/customers", label: "Customers", icon: Users },
    ],
  },
  {
    label: "Inventory & Stock",
    items: [
      { href: "/admin/inventory", label: "Stock Management", icon: Boxes },
      { href: "/admin/stock-history", label: "Stock History Ledger", icon: History },
      { href: "/admin/purchases", label: "Purchases / Stock-In", icon: ArrowLeftRight },
      { href: "/admin/suppliers", label: "Suppliers", icon: Warehouse },
    ],
  },
  {
    label: "Logistics & Config",
    items: [
      { href: "/admin/shipping", label: "Shipping Zones", icon: Truck },
      { href: "/admin/settings", label: "Site Settings", icon: Settings },
    ],
  },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);

  useEffect(() => {
    fetch("/api/admin/auth")
      .then((r) => r.json())
      .then((d) => {
        if (!d.authenticated) {
          router.replace("/admin-login");
        } else {
          setCheckingAuth(false);
        }
      })
      .catch(() => router.replace("/admin-login"));
  }, [router]);

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    router.replace("/admin-login");
  };

  if (checkingAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FFF7FA]">
        <div className="text-center space-y-2">
          <img src="/logo.png" alt="Rudro Traders" className="h-12 mx-auto animate-pulse" />
          <p className="text-xs font-semibold text-slate-500">Verifying admin session...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-slate-50 text-[#1E293B]">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-pink-100 flex flex-col transition-transform duration-200 lg:static lg:translate-x-0 no-print ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="h-16 px-4 border-b border-pink-100 flex items-center justify-between">
          <Link href="/admin" className="flex items-center">
            <img src="/logo.png" alt="Rudro Traders" className="h-9 w-auto object-contain" />
          </Link>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1.5 rounded-lg hover:bg-slate-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-3 space-y-5">
          {NAV_GROUPS.map((group) => (
            <div key={group.label}>
              <p className="px-3 text-[10px] font-extrabold uppercase tracking-widest text-slate-400 mb-1.5">
                {group.label}
              </p>
              <div className="space-y-0.5">
                {group.items.map((item) => {
                  const active = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setSidebarOpen(false)}
                      className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-semibold transition ${
                        active
                          ? "bg-[#C8105B] text-white shadow-sm"
                          : "text-slate-600 hover:bg-[#FFF7FA] hover:text-[#C8105B]"
                      }`}
                    >
                      <item.icon className="w-4 h-4 shrink-0" />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="p-3 border-t border-pink-100 space-y-1.5">
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold text-[#0D8A8A] hover:bg-teal-50 transition"
          >
            <ExternalLink className="w-4 h-4" />
            <span>View Live Storefront</span>
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold text-red-600 hover:bg-red-50 transition"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-pink-100 px-4 md:px-6 flex items-center justify-between gap-4 no-print">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg hover:bg-slate-100"
            >
              <Menu className="w-5 h-5" />
            </button>
            <span className="text-xs font-bold uppercase tracking-wider text-[#0D8A8A] hidden sm:inline">
              Rudro Traders Admin
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/admin/purchases"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0D8A8A] hover:bg-[#096d6d] text-white text-xs font-bold transition"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>Quick Stock-In</span>
            </Link>
            <Link
              href="/admin/products"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#C8105B] hover:bg-[#a50c4a] text-white text-xs font-bold transition"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>Add Product</span>
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 md:p-6 overflow-x-hidden">{children}</main>
      </div>
    </div>
  );
}
