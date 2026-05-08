"use client";

import { categories } from "@/lib/products";

type Props = {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
};

export default function CategoryFilter({ activeCategory, onCategoryChange }: Props) {
  return (
    <div className="sticky top-16 z-40 bg-white border-b border-slate-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-1 overflow-x-auto py-3 scrollbar-hide">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => onCategoryChange(cat)}
                className={
                  "flex-shrink-0 px-5 py-2 rounded-full text-sm font-medium transition-all " +
                  (isActive
                    ? "bg-violet-600 text-white shadow-md shadow-violet-200"
                    : "text-slate-600 hover:bg-violet-50 hover:text-violet-600")
                }
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
