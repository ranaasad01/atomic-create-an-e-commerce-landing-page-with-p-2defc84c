import { Star, ArrowRight } from 'lucide-react';
import Link from "next/link";
import { products } from "@/lib/products";
import ProductCard from "./ProductCard";

export default function FeaturedProducts() {
  const featured = products.filter((p) => p.featured).slice(0, 4);

  return (
    <section id="featured" className="bg-gradient-to-br from-violet-50 to-slate-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 bg-violet-100 text-violet-700 text-xs font-semibold px-3 py-1 rounded-full mb-3">
              <Star className="w-3 h-3 fill-violet-600 text-violet-600" />
              Handpicked for You
            </div>
            <h2 className="text-3xl font-extrabold text-slate-900">Featured Products</h2>
            <p className="text-slate-500 mt-2">Our editors&apos; top picks this season</p>
          </div>
          <Link
            href="#products"
            className="inline-flex items-center gap-1.5 text-violet-600 font-semibold text-sm hover:gap-2.5 transition-all"
          >
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Featured Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Promo Banner */}
        <div className="mt-10 bg-gradient-to-r from-violet-600 to-violet-800 rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden relative">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute -top-10 -right-10 w-48 h-48 bg-white/5 rounded-full" />
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-white/5 rounded-full" />
          </div>
          <div className="relative text-center md:text-left">
            <p className="text-violet-200 text-sm font-medium mb-1">Limited Time Offer</p>
            <h3 className="text-2xl md:text-3xl font-extrabold text-white mb-2">
              Get 20% Off Your First Order
            </h3>
            <p className="text-violet-200 text-sm">
              Use code <span className="font-bold text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded">WELCOME20</span> at checkout
            </p>
          </div>
          <Link
            href="#products"
            className="relative flex-shrink-0 inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-slate-900 font-bold px-8 py-3.5 rounded-xl transition-all hover:shadow-lg hover:-translate-y-0.5"
          >
            Claim Offer <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
