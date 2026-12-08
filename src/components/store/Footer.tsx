import Link from "next/link";
import { MapPin, Phone, Mail, ShieldCheck } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#1E293B] text-slate-200 mt-auto pt-12 pb-24 md:pb-8 no-print">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-slate-700">
        <div className="space-y-4">
          <div className="inline-block bg-white px-3 py-1.5 rounded-xl">
            <img src="/logo.png" alt="Rudro Traders" className="h-10 w-auto object-contain" />
          </div>
          <p className="text-sm text-slate-300 leading-relaxed">
            Rudro Traders brings 100% authentic Cosmetics, Dermatologist-tested Skincare, and Gentle
            Baby Care essentials to families across Bangladesh.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider text-[#D4AF37] mb-4">
            Quick Links
          </h4>
          <ul className="space-y-2.5 text-sm">
            <li><Link href="/" className="hover:text-white transition">Home</Link></li>
            <li><Link href="/shop" className="hover:text-white transition">Shop All</Link></li>
            <li><Link href="/categories" className="hover:text-white transition">Categories</Link></li>
            <li><Link href="/track-order" className="hover:text-white transition">Track Order</Link></li>
            <li><Link href="/wishlist" className="hover:text-white transition">Wishlist</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider text-[#D4AF37] mb-4">
            Core Categories
          </h4>
          <ul className="space-y-2.5 text-sm">
            <li><Link href="/shop?category=cosmetics" className="hover:text-white transition">Cosmetics &amp; Makeup</Link></li>
            <li><Link href="/shop?category=skincare" className="hover:text-white transition">Clinical Skincare</Link></li>
            <li><Link href="/shop?category=baby-care" className="hover:text-white transition">Gentle Baby Care</Link></li>
            <li><Link href="/admin" className="hover:text-white transition flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-[#0D8A8A]" /> Admin Portal</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider text-[#D4AF37] mb-4">
            Contact Us
          </h4>
          <ul className="space-y-3 text-sm text-slate-300">
            <li className="flex items-start gap-2">
              <Phone className="w-4 h-4 text-[#C8105B] shrink-0 mt-0.5" />
              <span>+880 1700-000000</span>
            </li>
            <li className="flex items-start gap-2">
              <Mail className="w-4 h-4 text-[#0D8A8A] shrink-0 mt-0.5" />
              <span>support@rudrotraders.com</span>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
              <span>House 12, Road 4, Dhanmondi, Dhaka 1205, Bangladesh</span>
            </li>
          </ul>
          <div className="mt-4 flex flex-wrap gap-2 text-[11px] font-semibold">
            <span className="px-2.5 py-1 rounded bg-slate-700 text-white">Cash on Delivery</span>
            <span className="px-2.5 py-1 rounded bg-[#C8105B] text-white">bKash</span>
            <span className="px-2.5 py-1 rounded bg-[#0D8A8A] text-white">Nagad</span>
            <span className="px-2.5 py-1 rounded bg-slate-700 text-white">Steadfast / Pathao</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-2">
        <p>© {new Date().getFullYear()} Rudro Traders. All rights reserved.</p>
        <p className="text-[#D4AF37] font-medium">COSMETICS • SKINCARE • BABY CARE</p>
      </div>
    </footer>
  );
}
