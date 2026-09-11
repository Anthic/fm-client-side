"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CustomButton from "@/components/CustomButton";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const { items, removeItem, updateQuantity, subtotal, subtotalString } =
    useCart();
  const [updateNotice, setUpdateNotice] = useState(false);
  const [checkoutNotice, setCheckoutNotice] = useState(false);

  const handleUpdateCart = () => {
    setUpdateNotice(true);
    setTimeout(() => {
      setUpdateNotice(false);
    }, 2500);
  };

  const handleProceedToCheckout = () => {
    setCheckoutNotice(true);
    setTimeout(() => {
      setCheckoutNotice(false);
    }, 3500);
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col bg-[#0d0418] overflow-x-hidden selection:bg-purple-500 selection:text-white">
      {/* Toast Notice */}
      {updateNotice && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#140224] text-white border border-[#9900FF] px-5 py-3.5 rounded-xl shadow-[0_8px_30px_rgba(153,0,255,0.35)] flex items-center gap-3 animate-in fade-in slide-in-from-bottom-5 duration-300">
          <div className="w-6 h-6 rounded-full bg-gradient-to-r from-[#5B00FF] to-[#A855F7] flex items-center justify-center text-white shrink-0">
            <Check className="w-3.5 h-3.5 stroke-[3]" />
          </div>
          <p className="text-sm font-semibold">Cart updated successfully!</p>
        </div>
      )}

      {checkoutNotice && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#140224] text-white border border-[#DF738D] px-5 py-3.5 rounded-xl shadow-[0_8px_30px_rgba(223,115,141,0.35)] flex items-center gap-3 animate-in fade-in slide-in-from-bottom-5 duration-300">
          <div className="w-6 h-6 rounded-full bg-[#DF738D] flex items-center justify-center text-white shrink-0">
            <Check className="w-3.5 h-3.5 stroke-[3]" />
          </div>
          <div>
            <p className="text-sm font-semibold">Proceeding to Checkout...</p>
            <p className="text-xs text-purple-200/80">Order total: {subtotalString}</p>
          </div>
        </div>
      )}

      {/* Hero Header with Nebula Background */}
      <div className="relative w-full text-white flex flex-col z-30">
        <div className="absolute inset-0 w-full h-full pointer-events-none -z-10 overflow-hidden">
          <Image
            src="/images/banner.jpg"
            alt="Galaxy Cosmic Background"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-[#0d0418]/55 bg-gradient-to-b from-black/35 via-transparent to-[#0a0214]/80" />
        </div>

        <Navbar />

        {/* Header Title: Cart */}
        <div className="w-full py-12 sm:py-16 md:py-20 px-4 flex items-center justify-center text-center">
          <h1 className="text-3xl sm:text-4xl md:text-[44px] lg:text-[48px] font-bold tracking-[0.02em] text-white drop-shadow-[0_2px_14px_rgba(0,0,0,0.6)] font-cooper select-none">
            Cart
          </h1>
        </div>
      </div>

      {/* Main Content Area matching Screenshot */}
      <main className="flex-1 w-full bg-white text-[#2B2B2B] py-10 sm:py-14 md:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1020px] mx-auto flex flex-col">
          {items.length === 0 ? (
            /* Empty Cart View */
            <div className="py-16 sm:py-20 text-center flex flex-col items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-purple-50 flex items-center justify-center text-[#DF738D] mb-4">
                <svg
                  className="w-8 h-8"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.6"
                    d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                  />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Your cart is currently empty.
              </h2>
              <p className="text-sm text-gray-500 max-w-md mb-6">
                Explore our transformational shop recordings, live Q&A sessions, workshops, and healing events.
              </p>
              <CustomButton
                href="/shop"
                text="Return to Shop"
                size="md"
                showDefaultIcon={false}
                className="px-8 rounded-lg font-semibold"
              />
            </div>
          ) : (
            /* Cart Table View matching Screenshot */
            <div className="flex flex-col">
              {/* Table Container */}
              <div className="w-full overflow-x-auto border border-gray-200 rounded-sm">
                <table className="w-full min-w-[620px] text-left border-collapse">
                  {/* Pink Header matching Screenshot */}
                  <thead>
                    <tr className="bg-[#DF738D] text-white text-[13px] sm:text-[14px] font-semibold">
                      <th className="py-3.5 px-6 font-semibold tracking-wide">Product</th>
                      <th className="py-3.5 px-6 font-semibold tracking-wide text-center">Price</th>
                      <th className="py-3.5 px-6 font-semibold tracking-wide text-center">Quantity</th>
                      <th className="py-3.5 px-6 font-semibold tracking-wide text-right">Subtotal</th>
                    </tr>
                  </thead>
                  <tbody>
                    {items.map((item) => {
                      const itemSubtotal = (item.price * item.quantity).toFixed(2);
                      return (
                        <tr
                          key={item.id}
                          className="border-b border-gray-200 text-sm text-gray-800 hover:bg-gray-50/50 transition-colors"
                        >
                          {/* Product Column: Delete × icon, image, Title & Category */}
                          <td className="py-4 px-6">
                            <div className="flex items-center gap-3.5">
                              {/* Red Delete × Button */}
                              <button
                                type="button"
                                onClick={() => removeItem(item.id)}
                                className="text-red-500 hover:text-red-700 font-bold text-lg leading-none p-1 transition-colors cursor-pointer select-none"
                                title="Remove item"
                                aria-label={`Remove ${item.title} from cart`}
                              >
                                &#10005;
                              </button>

                              {/* Thumbnail Image */}
                              <div className="relative w-12 h-8 sm:w-14 sm:h-9 shrink-0 rounded-sm overflow-hidden bg-[#120224] border border-gray-200">
                                <Image
                                  src={item.image}
                                  alt={item.title}
                                  fill
                                  sizes="56px"
                                  className="object-cover"
                                />
                              </div>

                              {/* Title & Category matching Screenshot */}
                              <div className="flex flex-col">
                                <span className="font-semibold text-gray-900 text-xs sm:text-[13.5px] leading-tight">
                                  {item.title}
                                </span>
                                <span className="text-[11px] sm:text-[12px] text-gray-500 mt-0.5">
                                  Category - {item.category}
                                </span>
                              </div>
                            </div>
                          </td>

                          {/* Price */}
                          <td className="py-4 px-6 text-center text-xs sm:text-[13.5px] text-gray-700 font-medium whitespace-nowrap">
                            US${item.price.toFixed(2)}
                          </td>

                          {/* Quantity Input */}
                          <td className="py-4 px-6 text-center">
                            <input
                              type="number"
                              min="1"
                              max="99"
                              value={item.quantity}
                              onChange={(e) => {
                                const val = parseInt(e.target.value);
                                updateQuantity(item.id, isNaN(val) ? 1 : Math.max(1, val));
                              }}
                              className="w-12 sm:w-14 h-8 sm:h-9 text-center border border-gray-300 rounded text-xs sm:text-sm font-medium text-gray-800 focus:outline-none focus:border-[#DF738D] transition-colors"
                            />
                          </td>

                          {/* Subtotal */}
                          <td className="py-4 px-6 text-right text-xs sm:text-[13.5px] text-gray-900 font-medium whitespace-nowrap">
                            US${itemSubtotal}
                          </td>
                        </tr>
                      );
                    })}

                    {/* Bottom Row of Table: UPDATE CART Button matching Screenshot */}
                    <tr>
                      <td colSpan={4} className="py-3 px-6 bg-white text-right">
                        <button
                          type="button"
                          onClick={handleUpdateCart}
                          className="bg-[#E8A5B6] hover:bg-[#DF738D] text-white text-[11px] sm:text-xs font-bold tracking-wider uppercase px-5 py-2.5 rounded-sm transition-all duration-200 shadow-sm cursor-pointer"
                        >
                          UPDATE CART
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Cart Totals Section matching Screenshot */}
              <div className="w-full sm:max-w-[420px] ml-auto mt-10 sm:mt-12 flex flex-col text-left">
                <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-3 tracking-tight">
                  Cart totals
                </h3>

                {/* Subtotal & Total Table */}
                <div className="border border-gray-200 rounded-sm overflow-hidden">
                  {/* Subtotal Row */}
                  <div className="flex items-center border-b border-gray-200">
                    <div className="w-[120px] sm:w-[130px] bg-[#DF738D] text-white font-semibold text-xs sm:text-[13px] py-3 px-4 shrink-0">
                      Subtotal
                    </div>
                    <div className="flex-1 py-3 px-4 text-xs sm:text-[13.5px] font-semibold text-gray-800 bg-white">
                      {subtotalString}
                    </div>
                  </div>

                  {/* Total Row */}
                  <div className="flex items-center">
                    <div className="w-[120px] sm:w-[130px] bg-[#DF738D] text-white font-semibold text-xs sm:text-[13px] py-3 px-4 shrink-0">
                      Total
                    </div>
                    <div className="flex-1 py-3 px-4 text-xs sm:text-[13.5px] font-bold text-gray-900 bg-white">
                      {subtotalString}
                    </div>
                  </div>
                </div>

                {/* Proceed to Checkout Button matching Screenshot */}
                <button
                  type="button"
                  onClick={handleProceedToCheckout}
                  className="w-full mt-4 bg-[#DF738D] hover:bg-[#CE617C] active:scale-[0.99] text-white text-xs sm:text-[13px] font-bold tracking-wider uppercase py-3.5 px-6 rounded-sm shadow-sm transition-all duration-200 text-center cursor-pointer"
                >
                  PROCEED TO CHECKOUT
                </button>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
