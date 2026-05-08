"use client";

import { useState, useMemo } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import CategoryFilter from "@/components/CategoryFilter";
import ProductGrid from "@/components/ProductGrid";
import FeaturedProducts from "@/components/FeaturedProducts";
import Footer from "@/components/Footer";
import { products } from "@/lib/products";

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProducts = useMemo(() => {
    if (activeCategory === "All") return products;
    return products.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const productCount = filteredProducts.length;
  const countLabel = productCount !== 1 ? "products" : "product";
  const categoryLabel = activeCategory !== "All" ? " in " + activeCategory : "";

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <HeroSection />
      <FeaturedProducts />

      <section id="products" className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="text-3xl font-extrabold text-slate-900">All Products</h2>
            <p className="text-slate-500 mt-1">
              {productCount} {countLabel} available{categoryLabel}
            </p>
          </div>
        </div>

        <CategoryFilter
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
          <ProductGrid products={filteredProducts} />
        </div>
      </section>

      <section className="bg-white border-y border-slate-100 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { emoji: "🚚", title: "Free Shipping", desc: "On orders over $50" },
              { emoji: "↩️", title: "Easy Returns", desc: "30-day return policy" },
              { emoji: "🔒", title: "Secure Payment", desc: "256-bit SSL encryption" },
              { emoji: "💬", title: "24/7 Support", desc: "Always here to help" },
            ].map((badge) => (
              <div key={badge.title} className="flex items-center gap-4">
                <div className="text-3xl">{badge.emoji}</div>
                <div>
                  <div className="text-sm font-bold text-slate-900">{badge.title}</div>
                  <div className="text-xs text-slate-500">{badge.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
