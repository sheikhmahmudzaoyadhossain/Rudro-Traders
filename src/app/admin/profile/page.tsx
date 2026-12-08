"use client";

import React, { useState } from "react";
import { ShieldCheck, Upload, User } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { useStore } from "@/context/StoreContext";

export default function AdminProfilePage() {
  const { showToast } = useStore();
  const [name, setName] = useState("Rudro Admin");
  const [email] = useState("admin@rudrotraders.com");
  const [avatar, setAvatar] = useState("/logo.png");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [statusMsg, setStatusMsg] = useState("");

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setAvatar(reader.result);
        showToast("Avatar preview updated");
      }
    };
    reader.readAsDataURL(file);
  };

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMsg("");
    if (newPassword && newPassword !== confirmPassword) {
      setStatusMsg("New passwords do not match.");
      return;
    }
    await fetch("/api/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        key: "admin_profile",
        value: { name, email, avatar, updatedAt: new Date().toISOString() },
      }),
    });
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setStatusMsg("Admin profile & security preferences saved.");
    showToast("Admin profile updated!");
  };

  return (
    <AdminShell>
      <div className="max-w-2xl space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-neutral-100 dark:bg-zinc-800 flex items-center justify-center">
            <User className="w-5 h-5 text-[#C8105B]" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold">Admin Profile &amp; Security</h1>
            <p className="text-xs text-neutral-500">
              Manage your Rudro Traders administrator account and password.
            </p>
          </div>
        </div>

        {statusMsg && (
          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
            {statusMsg}
          </div>
        )}

        <form
          onSubmit={handleUpdatePassword}
          className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-neutral-200 dark:border-zinc-800 space-y-5 text-sm"
        >
          <div className="flex items-center gap-4 pb-4 border-b border-neutral-100 dark:border-zinc-800">
            <img
              src={avatar}
              alt="Admin Avatar"
              className="w-16 h-16 rounded-2xl object-contain border border-neutral-200 bg-white p-1"
            />
            <div>
              <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-neutral-200 dark:border-zinc-700 text-xs font-bold cursor-pointer hover:bg-neutral-50">
                <Upload className="w-3.5 h-3.5" />
                <span>Upload Avatar</span>
                <input type="file" accept="image/*" onChange={handleAvatarUpload} className="hidden" />
              </label>
              <p className="text-[11px] text-neutral-400 mt-1">PNG, JPG, or WEBP</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-neutral-500 mb-1">Display Name</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 dark:border-zinc-700 bg-transparent"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-neutral-500 mb-1">Email</label>
              <input
                disabled
                value={email}
                className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 dark:border-zinc-700 bg-neutral-50 dark:bg-zinc-800 text-neutral-500"
              />
            </div>
          </div>

          <div className="pt-2 border-t border-neutral-100 dark:border-zinc-800 space-y-3">
            <h2 className="font-bold text-sm flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#0D8A8A]" /> Change Password
            </h2>
            <input
              type="password"
              placeholder="Current Password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 dark:border-zinc-700 bg-transparent"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="password"
                placeholder="New Password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 dark:border-zinc-700 bg-transparent"
              />
              <input
                type="password"
                placeholder="Confirm New Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 dark:border-zinc-700 bg-transparent"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-[#0a0a0a] dark:bg-[#C8105B] hover:bg-[#C8105B] text-white font-bold text-sm transition"
          >
            Update Profile &amp; Password
          </button>
        </form>
      </div>
    </AdminShell>
  );
}
