import ProductCard from "./ProductCard";
import type { Product } from "@/lib/products";

type Props = {
  products: Product[];
  title?: string;
};

export default function ProductGrid({ products, title }: Props) {
  if (products.length === 0) {
    return (
      <div className="text-center py-20">
        <div className="text-5xl mb-4">🔍</div>
        <h3 className="text-xl font-semibold text-slate-700 mb-2">No products found</h3>
        <p className="text-slate-500">Try selecting a different category.</p>
      </div>
    );
  }

  return (
    <div>
      {title && (
        <h2 className="text-2xl font-bold text-slate-900 mb-6">{title}</h2>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
