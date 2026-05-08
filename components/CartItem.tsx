"use client";

import { Minus, Plus, Trash2 } from 'lucide-react';
import { useCart } from "@/context/CartContext";
import type { CartItem as CartItemType } from "@/context/CartContext";

type Props = {
  item: CartItemType;
};

export default function CartItem({ item }: Props) {
  const { updateQuantity, removeItem } = useCart();
  const { product, quantity } = item;

  return (
    <div className="flex gap-4 py-5 border-b border-slate-100 last:border-0">
      {/* Image */}
      <div className="w-20 h-20 flex-shrink-0 rounded-xl overflow-hidden bg-slate-50 border border-slate-100">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <p className="text-xs text-violet-600 font-medium mb-0.5">{product.category}</p>
        <h3 className="text-sm font-semibold text-slate-900 leading-snug line-clamp-2 mb-2">
          {product.name}
        </h3>

        <div className="flex items-center justify-between gap-4">
          {/* Quantity Stepper */}
          <div className="flex items-center gap-1 bg-slate-100 rounded-lg p-1">
            <button
              onClick={() => updateQuantity(product.id, quantity - 1)}
              className="w-7 h-7 flex items-center justify-center rounded-md hover:bg-white hover:shadow-sm transition-all text-slate-600"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="w-8 text-center text-sm font-semibold text-slate-900">
              {quantity}
            </span>
            <button
              onClick={() => updateQuantity(product.id, quantity + 1)}
              className="w-7 h-7 flex items-center justify-center rounded-md hover:bg-white hover:shadow-sm transition-all text-slate-600"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Price & Remove */}
          <div className="flex items-center gap-3">
            <div className="text-right">
              <div className="text-sm font-bold text-slate-900">
                ${(product.price * quantity).toFixed(2)}
              </div>
              {quantity > 1 && (
                <div className="text-xs text-slate-400">
                  ${product.price.toFixed(2)} each
                </div>
              )}
            </div>
            <button
              onClick={() => removeItem(product.id)}
              className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 transition-all"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
