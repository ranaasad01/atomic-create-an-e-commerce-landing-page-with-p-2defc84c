"use client";

import Link from "next/link";
import { ArrowRight, Star } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-violet-950 to-slate-900">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-violet-600/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet-800/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-amber-400/10 border border-amber-400/30 rounded-full px-4 py-1.5 mb-6">
              <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
              <span className="text-amber-400 text-xs font-semibold tracking-wide uppercase">
                Summer Sale — Up to 40% Off
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
              Discover
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-amber-400">
                Premium Products
              </span>
              You&apos;ll Love
            </h1>

            <p className="text-slate-300 text-lg leading-relaxed mb-8 max-w-lg mx-auto lg:mx-0">
              Shop thousands of curated products across electronics, fashion, home decor, and more.
              Free shipping on orders over $50.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link
                href="#products"
                className="inline-flex items-center justify-center gap-2 bg-violet-600 hover:bg-violet-700 text-white font-semibold px-8 py-3.5 rounded-xl transition-all hover:shadow-lg hover:shadow-violet-600/30 hover:-translate-y-0.5"
              >
                Shop Now <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="#featured"
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-8 py-3.5 rounded-xl border border-white/20 transition-all hover:-translate-y-0.5"
              >
                View Deals
              </Link>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-8 mt-10 justify-center lg:justify-start">
              {[
                { value: "50K+", label: "Products" },
                { value: "4.9★", label: "Avg Rating" },
                { value: "Free", label: "Returns" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-2xl font-bold text-white">{stat.value}</div>
                  <div className="text-xs text-slate-400 mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Hero Image */}
          <div className="relative hidden lg:block">
            <div className="relative w-full aspect-square max-w-md mx-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-violet-600/30 to-amber-400/20 rounded-3xl blur-2xl" />
              <img
                src="/images/hero-premium-products-collection.jpg"
                alt="Premium Products Collection"
                className="relative w-full h-full object-cover rounded-3xl shadow-2xl"
              />
              {/* Floating badge */}
              <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-3">
                <div className="w-10 h-10 bg-amber-400 rounded-xl flex items-center justify-center text-lg">
                  🎁
                </div>
                <div>
                  <div className="text-xs text-slate-500">Limited Offer</div>
                  <div className="text-sm font-bold text-slate-900">Free Gift Wrap</div>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 bg-violet-600 text-white rounded-2xl shadow-xl px-4 py-3">
                <div className="text-xs opacity-80">Today Only</div>
                <div className="text-lg font-extrabold">40% OFF</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
