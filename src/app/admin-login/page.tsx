"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Lock, Mail } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export default function AdminLoginPage() {
  const router = useRouter();
  const { storeInfo } = useStore();
  const [email, setEmail] = useState("admin@rudrotraders.com");
  const [password, setPassword] = useState("Rudro@2026");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      if (!res.ok) {
        const d = await res.json();
        setError(d.error || "Invalid credentials");
        setLoading(false);
        return;
      }
      router.push("/admin");
    } catch {
      setError("Login failed");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#FFF7FA] via-white to-[#f0fdfa] p-4">
      <div className="w-full max-w-md bg-white rounded-3xl border border-pink-100 shadow-xl p-8 space-y-6">
        <div className="text-center space-y-2">
          <img
            src={storeInfo.logoUrl || "/logo.png"}
            alt={storeInfo.brandName || "Rudro Traders"}
            className="h-14 mx-auto object-contain rounded-lg"
          />
          <h1 className="text-xl font-extrabold text-[#1E293B]">Admin Control Panel</h1>
          <p className="text-xs text-slate-500">
            Sign in to manage Cosmetics, Skincare, Baby Care &amp; Inventory
          </p>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-red-50 text-red-700 text-xs font-semibold text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">Admin Email</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#C8105B]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#C8105B]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-[#C8105B] hover:bg-[#a50c4a] text-white font-bold text-sm shadow-lg shadow-pink-200 transition"
          >
            {loading ? "Signing In..." : "Sign In to Dashboard"}
          </button>
        </form>

        <div className="text-center pt-2 border-t border-slate-100">
          <Link href="/" className="text-xs font-semibold text-[#0D8A8A] hover:underline">
            ← Back to Rudro Traders Storefront
          </Link>
        </div>
      </div>
    </div>
  );
}
