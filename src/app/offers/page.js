"use client";

import React, { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RestaurantCard from "@/components/RestaurantCard";
import { restaurants } from "@/data/mockData";
import { Percent, Ticket, Copy, Check } from "lucide-react";

export default function OffersPage() {
  const [copiedCode, setCopiedCode] = useState("");

  const handleCopy = (code) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => {
      setCopiedCode("");
    }, 2000);
  };

  const coupons = [
    { code: "WELCOME50", discount: "50% OFF up to ₹100", desc: "Applicable on your first order of the day.", minOrder: "₹150" },
    { code: "TRYNEW", discount: "20% OFF up to ₹80", desc: "Try new cuisines from selected local kitchens.", minOrder: "₹200" },
    { code: "STEALDEAL", discount: "40% OFF up to ₹80", desc: "Super saver discounts for midnight cravings.", minOrder: "₹99" },
    { code: "ANDHRASPECIAL", discount: "Flat ₹100 OFF", desc: "Applicable only on regional and local Andhra foods.", minOrder: "₹399" }
  ];

  // Get restaurants with offers
  const discountRestaurants = restaurants.filter((r) => !!r.offer);

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Header />

      <main className="flex-grow max-w-[1200px] w-full mx-auto px-4 py-8 pb-20">
        
        {/* Banner */}
        <div className="bg-gradient-to-r from-orange-500 to-amber-600 rounded-3xl p-8 sm:p-12 text-white shadow-xl flex items-center justify-between mb-10 overflow-hidden relative">
          <div className="absolute right-0 bottom-0 opacity-10 translate-x-12 translate-y-12">
            <Percent className="w-64 h-64 text-white" />
          </div>
          <div className="flex flex-col gap-3 max-w-md z-10">
            <span className="bg-white/20 w-fit px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
              Offers Page
            </span>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight leading-none">
              Great Deals & Discounts!
            </h1>
            <p className="text-sm text-white/80 font-medium leading-relaxed">
              Order from top restaurants with huge cashbacks, free delivery, and coupon discounts!
            </p>
          </div>
        </div>

        {/* Coupons List Section */}
        <div className="mb-12">
          <h2 className="text-xl sm:text-2xl font-black text-gray-800 tracking-tight mb-6 flex items-center gap-2">
            <Ticket className="w-6 h-6 text-[#fc8019]" />
            Available Coupons
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {coupons.map((coupon) => {
              const isCopied = copiedCode === coupon.code;
              return (
                <div 
                  key={coupon.code} 
                  className="bg-white rounded-2xl p-5 shadow-xs border border-gray-100 flex flex-col justify-between gap-4 relative overflow-hidden"
                >
                  <div className="absolute right-0 top-0 bg-orange-50 text-[#fc8019] text-[10px] font-black px-2.5 py-1 rounded-bl-xl uppercase">
                    Active
                  </div>
                  <div>
                    <h3 className="font-extrabold text-[#fc8019] text-lg">{coupon.discount}</h3>
                    <p className="text-xs text-gray-400 font-bold mt-1">Min. Order {coupon.minOrder}</p>
                    <p className="text-xs text-gray-500 font-medium leading-relaxed mt-2">{coupon.desc}</p>
                  </div>
                  
                  {/* Copy box */}
                  <div className="flex items-center justify-between bg-gray-50 border border-gray-100 rounded-xl p-2.5">
                    <span className="font-mono font-bold text-xs text-gray-700 tracking-wider select-all">
                      {coupon.code}
                    </span>
                    <button
                      onClick={() => handleCopy(coupon.code)}
                      className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                        isCopied 
                          ? "bg-green-100 text-green-600" 
                          : "bg-orange-100 hover:bg-orange-200 text-[#fc8019]"
                      }`}
                      title="Copy Code"
                    >
                      {isCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Restaurants with active offers */}
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-gray-800 tracking-tight mb-6">
            Restaurants Running Promotional Deals
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {discountRestaurants.map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </div>
        </div>

      </main>

      <Footer />
    </div>
  );
}
