"use client";

import React from "react";
import { CartProvider, useCart } from "@/context/CartContext";
import { LocationProvider } from "@/context/LocationContext";
import { AlertTriangle, X } from "lucide-react";

function GlobalReplaceModal() {
  const { 
    showReplaceModal, 
    cartRestaurant, 
    pendingItem, 
    handleReplaceCart, 
    handleCancelReplace 
  } = useCart();

  if (!showReplaceModal) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
      <div className="relative w-full max-w-md overflow-hidden rounded-2xl bg-white p-6 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        <button 
          onClick={handleCancelReplace}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 text-amber-600 mb-4">
          <div className="bg-amber-100 p-2 rounded-full">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-gray-900">Replace Cart Items?</h3>
        </div>

        <p className="text-gray-600 text-sm leading-relaxed mb-6">
          Your cart contains dishes from{" "}
          <span className="font-semibold text-gray-800">
            {cartRestaurant?.name}
          </span>
          . Would you like to discard the selection and add items from{" "}
          <span className="font-semibold text-gray-800">
            {pendingItem?.restaurant?.name}
          </span>{" "}
          instead?
        </p>

        <div className="flex gap-3">
          <button
            onClick={handleCancelReplace}
            className="flex-1 px-4 py-2.5 text-sm font-semibold text-gray-700 bg-gray-100 rounded-xl hover:bg-gray-200 transition-all active:scale-[0.98]"
          >
            Cancel
          </button>
          <button
            onClick={handleReplaceCart}
            className="flex-1 px-4 py-2.5 text-sm font-semibold text-white bg-[#fc8019] rounded-xl hover:bg-[#e17013] shadow-md shadow-orange-500/10 hover:shadow-orange-500/20 transition-all active:scale-[0.98]"
          >
            Yes, Start Fresh
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ClientProviders({ children }) {
  return (
    <LocationProvider>
      <CartProvider>
        {children}
        <GlobalReplaceModal />
      </CartProvider>
    </LocationProvider>
  );
}
