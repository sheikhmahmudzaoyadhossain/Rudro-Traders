"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useStore } from "@/context/StoreContext";
import {
  ArrowLeftRight,
  BarChart3,
  Boxes,
  ChevronDown,
  ChevronRight,
  Eye,
  FolderTree,
  History,
  LayoutDashboard,
  LayoutTemplate,
  LogOut,
  Menu,
  Moon,
  Package,
  Palette,
  PanelBottom,
  RefreshCw,
  Save,
  Search,
  Settings,
  ShoppingCart,
  SlidersHorizontal,
  Sun,
  Tag,
  Truck,
  User,
  Users,
  Warehouse,
  X,
  Globe,
} from "lucide-react";

interface NavChild {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface NavGroup {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badgeClass: string;
  activeClass: string;
  children: NavChild[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    id: "sales",
    label: "Sales & Orders",
    icon: ShoppingCart,
    badgeClass: "bg-emerald-50 text-emerald-600",
    activeClass: "bg-emerald-600 text-white",
    children: [
      { href: "/admin/orders", label: "Orders", icon: ShoppingCart },
      { href: "/admin/products", label: "Products", icon: Package },
      { href: "/admin/categories", label: "Categories", icon: FolderTree },
      { href: "/admin/coupons", label: "Coupons", icon: Tag },
      { href: "/admin/customers", label: "Customers", icon: Users },
    ],
  },
  {
    id: "inventory",
    label: "Inventory",
    icon: Boxes,
    badgeClass: "bg-blue-50 text-blue-600",
    activeClass: "bg-blue-600 text-white",
    children: [
      { href: "/admin/suppliers", label: "Suppliers", icon: Warehouse },
      { href: "/admin/purchases", label: "Purchases", icon: ArrowLeftRight },
      { href: "/admin/inventory", label: "Stock", icon: Boxes },
      { href: "/admin/stock-history", label: "Stock History", icon: History },
    ],
  },
  {
    id: "courier",
    label: "Courier",
    icon: Truck,
    badgeClass: "bg-indigo-50 text-indigo-600",
    activeClass: "bg-indigo-600 text-white",
    children: [
      { href: "/admin/courier/steadfast-orders", label: "Steadfast Orders", icon: Package },
      { href: "/admin/courier/steadfast", label: "Steadfast", icon: Truck },
      { href: "/admin/courier/pathao-orders", label: "Pathao Orders", icon: Package },
      { href: "/admin/courier/pathao", label: "Pathao Courier", icon: Truck },
      { href: "/admin/shipping", label: "Shipping Zones", icon: Truck },
    ],
  },
  {
    id: "reports",
    label: "Reports",
    icon: BarChart3,
    badgeClass: "bg-purple-50 text-purple-600",
    activeClass: "bg-purple-600 text-white",
    children: [{ href: "/admin/reports", label: "All Reports", icon: BarChart3 }],
  },
  {
    id: "website",
    label: "Website Manager",
    icon: Globe,
    badgeClass: "bg-pink-50 text-[#C8105B]",
    activeClass: "bg-[#C8105B] text-white",
    children: [
      { href: "/admin/appearance", label: "Appearance", icon: Palette },
      { href: "/admin/header-builder", label: "Header Builder", icon: LayoutTemplate },
      { href: "/admin/hero-slides", label: "Hero Slides", icon: SlidersHorizontal },
      { href: "/admin/footer", label: "Footer", icon: PanelBottom },
    ],
  },
  {
    id: "settings",
    label: "Settings",
    icon: Settings,
    badgeClass: "bg-amber-50 text-amber-600",
    activeClass: "bg-amber-600 text-white",
    children: [{ href: "/admin/settings", label: "Site Settings", icon: Settings }],
  },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { lang, toggleLang, theme, toggleTheme, showToast, storeInfo } = useStore();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [syncing, setSyncing] = useState(false);
  const [syncedAt, setSyncedAt] = useState("Synced");
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({
    sales: true,
    inventory: true,
    website: true,
  });

  const handleSync = async () => {
    setSyncing(true);
    try {
      await fetch("/api/revalidate", { method: "POST" }).catch(() => {});
      router.refresh();
      const timeStr = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      setSyncedAt(`Synced ${timeStr}`);
      showToast("Data synced & refreshed!");
    } finally {
      setTimeout(() => setSyncing(false), 500);
    }
  };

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

  const toggleGroup = (id: string) => {
    setOpenGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const currentTitle =
    pathname === "/admin"
      ? "Overview"
      : pathname
          .replace("/admin/", "")
          .split("-")
          .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
          .join(" ");

  if (checkingAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#fafafa]">
        <div className="text-center space-y-2">
          <img src="/logo.png" alt="Rudro Traders" className="h-12 mx-auto animate-pulse" />
          <p className="text-xs font-semibold text-neutral-500">Loading Admin Panel...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-[#fafafa] text-[#0a0a0a]">
      {/* Sidebar (260px white matching kothakoli.com.bd) */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-[260px] bg-white border-r border-neutral-200 flex flex-col transition-transform duration-200 lg:static lg:translate-x-0 no-print ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="h-16 px-4 border-b border-neutral-100 flex items-center justify-between">
          <Link href="/admin" className="flex items-center">
            <img
              src={storeInfo.logoUrl || "/logo.png"}
              alt={storeInfo.brandName || "Rudro Traders"}
              className="h-9 w-auto object-contain rounded"
            />
          </Link>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1.5 rounded-lg hover:bg-neutral-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Sidebar Search */}
        <div className="p-3">
          <div className="flex items-center gap-2 px-3 py-2 rounded-xl border border-neutral-200 bg-neutral-50 text-xs">
            <Search className="w-3.5 h-3.5 text-neutral-400" />
            <input
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search..."
              className="flex-1 bg-transparent outline-none text-neutral-700"
            />
            <span className="px-1.5 py-0.5 rounded bg-white border border-neutral-200 text-[10px] font-semibold text-neutral-400">
              ⌘K
            </span>
          </div>
        </div>

        {/* Sidebar Navigation */}
        <nav className="flex-1 overflow-y-auto px-3 pb-4 space-y-1.5">
          <Link
            href="/admin"
            onClick={() => setSidebarOpen(false)}
            className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-semibold transition ${
              pathname === "/admin"
                ? "bg-[#0a0a0a] text-white shadow-sm"
                : "text-neutral-700 hover:bg-neutral-100"
            }`}
          >
            <LayoutDashboard className="w-4 h-4" />
            <span>Dashboard</span>
          </Link>

          {NAV_GROUPS.map((group) => {
            const isOpen = openGroups[group.id] ?? false;
            const visibleChildren = group.children.filter((c) =>
              searchTerm.trim()
                ? c.label.toLowerCase().includes(searchTerm.toLowerCase())
                : true
            );
            if (searchTerm.trim() && visibleChildren.length === 0) return null;

            return (
              <div key={group.id} className="pt-1">
                <button
                  type="button"
                  onClick={() => toggleGroup(group.id)}
                  className="w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-sm font-semibold text-neutral-700 hover:bg-neutral-100 transition"
                >
                  <div className="flex items-center gap-2.5">
                    <span className={`p-1.5 rounded-lg ${group.badgeClass}`}>
                      <group.icon className="w-3.5 h-3.5" />
                    </span>
                    <span>{group.label}</span>
                  </div>
                  {isOpen ? (
                    <ChevronDown className="w-3.5 h-3.5 text-neutral-400" />
                  ) : (
                    <ChevronRight className="w-3.5 h-3.5 text-neutral-400" />
                  )}
                </button>

                {(isOpen || searchTerm.trim()) && (
                  <div className="mt-1 ml-3 pl-2 border-l border-neutral-200 space-y-1">
                    {visibleChildren.map((child) => {
                      const active = pathname === child.href;
                      return (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={() => setSidebarOpen(false)}
                          className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold transition ${
                            active
                              ? `${group.activeClass} shadow-xs`
                              : "text-neutral-600 hover:bg-neutral-100 hover:text-[#0a0a0a]"
                          }`}
                        >
                          <child.icon className="w-3.5 h-3.5 shrink-0" />
                          <span>{child.label}</span>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Bottom Utility Bar matching admin-dashboard.png */}
        <div className="p-3 border-t border-neutral-200 dark:border-zinc-800 space-y-2">
          <div className="flex items-center justify-between text-xs text-neutral-600 dark:text-zinc-300 px-1">
            <button
              type="button"
              onClick={toggleTheme}
              className="flex items-center gap-1.5 hover:text-[#0a0a0a] dark:hover:text-white"
            >
              {theme === "dark" ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5" />}
              <span>{theme === "dark" ? "Light" : "Dark"}</span>
            </button>
            <button
              type="button"
              onClick={toggleLang}
              className="px-2 py-0.5 rounded bg-neutral-100 dark:bg-zinc-800 font-bold text-[11px] hover:bg-neutral-200"
            >
              {lang === "en" ? "EN" : "বাং"}
            </button>
            <button
              type="button"
              onClick={handleSync}
              className="p-1 hover:bg-neutral-100 dark:hover:bg-zinc-800 rounded"
              title="Refresh & Sync"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${syncing ? "animate-spin text-[#C8105B]" : ""}`} />
            </button>
          </div>
          <div className="flex items-center justify-between px-1 pt-1 border-t border-neutral-100 dark:border-zinc-800">
            <Link
              href="/admin/profile"
              className="flex items-center gap-2 text-xs font-semibold text-neutral-700 dark:text-zinc-300 hover:text-[#C8105B]"
            >
              <User className="w-3.5 h-3.5" />
              <span>Profile</span>
            </Link>
            <button
              onClick={handleLogout}
              className="text-red-500 hover:text-red-700 p-1 rounded"
              title="Sign Out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Topbar matching admin-dashboard.png */}
        <header className="h-14 bg-white border-b border-neutral-200 px-4 md:px-6 flex items-center justify-between gap-4 no-print">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg hover:bg-neutral-100"
            >
              <Menu className="w-5 h-5" />
            </button>
            <span className="text-sm font-medium text-neutral-500">{currentTitle}</span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleSync}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold hover:bg-emerald-100 transition"
            >
              <span className={`w-1.5 h-1.5 rounded-full bg-emerald-500 ${syncing ? "animate-ping" : ""}`} />
              {syncing ? "Syncing..." : syncedAt}
            </button>
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border border-neutral-200 bg-white hover:bg-neutral-50 text-xs font-semibold text-[#0a0a0a] transition"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Preview</span>
            </Link>
            <button
              type="button"
              onClick={handleSync}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#0a0a0a] hover:bg-[#C8105B] text-white text-xs font-semibold transition"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Save All</span>
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 md:p-6 overflow-x-hidden">{children}</main>
      </div>
    </div>
  );
}
