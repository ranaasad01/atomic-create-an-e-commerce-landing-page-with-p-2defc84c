"use client";

import Link from "next/link";
import { ShoppingCart, Search, Menu, X, Sparkles } from 'lucide-react';
import { useCart } from "@/context/CartContext";
import { useState, useEffect } from "react";

export default function Navbar() {
  const { itemCount } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [prevCount, setPrevCount] = useState(0);
  const [badgePulse, setBadgePulse] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (itemCount > prevCount) {
      setBadgePulse(true);
      setTimeout(() => setBadgePulse(false), 600);
    }
    setPrevCount(itemCount);
  }, [itemCount, prevCount]);

  return (
    <header
      className={
        "sticky top-0 z-50 w-full transition-all duration-300 " +
        (scrolled ? "bg-white/95 backdrop-blur-md shadow-md" : "bg-white shadow-sm")
      }
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-violet-600 rounded-lg flex items-center justify-center group-hover:bg-violet-700 transition-colors">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="text-xl font-bold text-slate-900">
              Luxe<span className="text-violet-600">Shop</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {["Shop", "Deals", "New Arrivals", "About"].map((item) => (
              <Link
                key={item}
                href="/"
                className="text-sm font-medium text-slate-600 hover:text-violet-600 transition-colors"
              >
                {item}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button className="hidden sm:flex items-center justify-center w-9 h-9 rounded-full text-slate-500 hover:text-violet-600 hover:bg-violet-50 transition-all">
              <Search className="w-5 h-5" />
            </button>

            <Link
              href="/cart"
              className="relative flex items-center justify-center w-9 h-9 rounded-full text-slate-500 hover:text-violet-600 hover:bg-violet-50 transition-all"
            >
              <ShoppingCart className="w-5 h-5" />
              {itemCount > 0 && (
                <span
                  className={
                    "absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 bg-violet-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center transition-transform " +
                    (badgePulse ? "scale-125" : "scale-100")
                  }
                >
                  {itemCount > 99 ? "99+" : itemCount}
                </span>
              )}
            </Link>

            <button
              className="md:hidden flex items-center justify-center w-9 h-9 rounded-full text-slate-500 hover:text-violet-600 hover:bg-violet-50 transition-all"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-slate-100 bg-white px-4 py-4 space-y-1">
          {["Shop", "Deals", "New Arrivals", "About"].map((item) => (
            <Link
              key={item}
              href="/"
              className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-violet-50 hover:text-violet-600 transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </Link>
          ))}
          <div className="pt-2 border-t border-slate-100">
            <button className="flex items-center gap-2 px-3 py-2 text-sm text-slate-600 hover:text-violet-600">
              <Search className="w-4 h-4" /> Search
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
