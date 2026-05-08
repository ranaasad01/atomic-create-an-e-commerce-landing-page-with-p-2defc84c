"use client";

import Link from "next/link";
import { ShoppingCart, ArrowLeft, Trash2, ArrowRight, Tag } from 'lucide-react';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartItem from "@/components/CartItem";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const { items, subtotal, clearCart } = useCart();

  const shipping = subtotal >= 50 || subtotal === 0 ? 0 : 5.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900">Shopping Cart</h1>
            <p className="text-slate-500 mt-1">
              {items.length === 0
                ? "Your cart is empty"
                : items.length + " item" + (items.length !== 1 ? "s" : "") + " in your cart"}
            </p>
          </div>
          <Link
            href="/"
            className="hidden sm:inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-violet-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Continue Shopping
          </Link>
        </div>

        {items.length === 0 ? (
          /* Empty State */
          <div className="text-center py-24">
            <div className="w-24 h-24 bg-violet-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingCart className="w-10 h-10 text-violet-300" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">Your cart is empty</h2>
            <p className="text-slate-500 mb-8 max-w-sm mx-auto">
              Looks like you haven&apos;t added anything yet. Explore our products and find something you love!
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white font-semibold px-8 py-3.5 rounded-xl transition-all hover:shadow-lg hover:shadow-violet-200"
            >
              Start Shopping <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
                <div className="flex items-center justify-between mb-2">
                  <h2 className="font-semibold text-slate-900">
                    Items ({items.reduce((s, i) => s + i.quantity, 0)})
                  </h2>
                  <button
                    onClick={clearCart}
                    className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-red-500 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Clear All
                  </button>
                </div>
                <div>
                  {items.map((item) => (
                    <CartItem key={item.product.id} item={item} />
                  ))}
                </div>
              </div>

              {/* Promo Code */}
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 mt-4">
                <h3 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                  <Tag className="w-4 h-4 text-violet-600" /> Promo Code
                </h3>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Enter code (e.g. WELCOME20)"
                    className="flex-1 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-violet-400 transition-colors"
                  />
                  <button className="bg-slate-900 hover:bg-slate-800 text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition-colors">
                    Apply
                  </button>
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 sticky top-24">
                <h2 className="font-bold text-slate-900 text-lg mb-5">Order Summary</h2>

                <div className="space-y-3 mb-5">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Subtotal</span>
                    <span className="font-medium text-slate-900">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Shipping</span>
                    <span className="font-medium text-slate-900">
                      {shipping === 0 ? (
                        <span className="text-green-600 font-semibold">Free</span>
                      ) : (
                        "$" + shipping.toFixed(2)
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Tax (8%)</span>
                    <span className="font-medium text-slate-900">${tax.toFixed(2)}</span>
                  </div>
                  {shipping === 0 && subtotal > 0 && (
                    <div className="bg-green-50 text-green-700 text-xs font-medium px-3 py-2 rounded-lg">
                      🎉 You qualify for free shipping!
                    </div>
                  )}
                  {shipping > 0 && (
                    <div className="bg-amber-50 text-amber-700 text-xs font-medium px-3 py-2 rounded-lg">
                      Add ${(50 - subtotal).toFixed(2)} more for free shipping
                    </div>
                  )}
                </div>

                <div className="border-t border-slate-100 pt-4 mb-6">
                  <div className="flex justify-between">
                    <span className="font-bold text-slate-900">Total</span>
                    <span className="font-extrabold text-xl text-slate-900">${total.toFixed(2)}</span>
                  </div>
                </div>

                <button className="w-full bg-violet-600 hover:bg-violet-700 text-white font-bold py-4 rounded-xl transition-all hover:shadow-lg hover:shadow-violet-200 flex items-center justify-center gap-2">
                  Proceed to Checkout <ArrowRight className="w-4 h-4" />
                </button>

                <div className="mt-4 flex items-center justify-center gap-2 text-xs text-slate-400">
                  <span>🔒</span> Secure checkout powered by SSL
                </div>

                {/* Payment Icons */}
                <div className="mt-4 flex items-center justify-center gap-2">
                  {["Visa", "MC", "PayPal", "Apple Pay"].map((method) => (
                    <span
                      key={method}
                      className="text-[10px] font-bold text-slate-400 bg-slate-50 border border-slate-200 px-2 py-1 rounded"
                    >
                      {method}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="mt-6 sm:hidden">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-violet-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Continue Shopping
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
