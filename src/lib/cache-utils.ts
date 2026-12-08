export async function clearAppCache(onToast?: (msg: string) => void) {
  try {
    // Preserve user preferences & customer profile; clear transient caches
    const keepKeys = new Set(["rt_lang", "rt_theme", "rt_customer", "rt_cart", "rt_wishlist"]);
    for (let i = localStorage.length - 1; i >= 0; i--) {
      const k = localStorage.key(i);
      if (k && !keepKeys.has(k)) {
        localStorage.removeItem(k);
      }
    }
    sessionStorage.clear();

    if (typeof window !== "undefined" && "caches" in window) {
      const names = await caches.keys();
      await Promise.all(names.map((n) => caches.delete(n)));
    }

    await fetch("/api/revalidate", { method: "POST" }).catch(() => {});
    if (onToast) onToast("Cache cleared! Reloading...");
    setTimeout(() => {
      window.location.reload();
    }, 350);
  } catch {
    window.location.reload();
  }
}
