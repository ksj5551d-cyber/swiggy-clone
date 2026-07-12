"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocation } from "@/context/LocationContext";
import { useCart } from "@/context/CartContext";
import LocationDrawer from "./LocationDrawer";
import { Search, Percent, LifeBuoy, User, ShoppingBag, ChevronDown } from "lucide-react";

export default function Header() {
  const { selectedCity, selectedAddress, setShowLocationDrawer } = useLocation();
  const { totalItemsCount } = useCart();
  const pathname = usePathname();
  const [showSignInModal, setShowSignInModal] = useState(false);
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [showHelpModal, setShowHelpModal] = useState(false);

  const navLinks = [
    { name: "Search", href: "/search", icon: Search },
    { name: "Offers", href: "/offers", icon: Percent },
    { name: "Help", href: "#", icon: LifeBuoy, onClick: () => setShowHelpModal(true) },
    { name: "Sign In", href: "#", icon: User, onClick: () => setShowSignInModal(true) },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-white border-b border-gray-100 shadow-xs backdrop-blur-md bg-white/95">
        <div className="max-w-[1200px] mx-auto h-[80px] px-4 flex items-center justify-between">
          
          {/* Logo & Location */}
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2 group">
              {/* Custom Swiggy-style SVG Logo */}
              <svg 
                className="w-10 h-10 text-[#fc8019] fill-current group-hover:scale-105 transition-transform duration-200" 
                viewBox="0 0 512 512"
              >
                <path d="M448 96c0-35.3-28.7-64-64-64H128C92.7 32 64 60.7 64 96v320c0 35.3 28.7 64 64 64h256c35.3 0 64-28.7 64-64V96zM176 160h160c8.8 0 16 7.2 16 16s-7.2 16-16 16H176c-8.8 0-16-7.2-16-16s7.2-16 16-16zm160 128H176c-8.8 0-16-7.2-16-16s7.2-16 16-16h160c8.8 0 16 7.2 16 16s-7.2 16-16 16zm0 96H176c-8.8 0-16-7.2-16-16s7.2-16 16-16h160c8.8 0 16 7.2 16 16s-7.2 16-16 16z" className="text-orange-500" />
                <path d="M256 128c-35.3 0-64 28.7-64 64s28.7 64 64 64 64-28.7 64-64-28.7-64-64-64zm0 96c-17.7 0-32-14.3-32-32s14.3-32 32-32 32 14.3 32 32-14.3 32-32 32z" className="text-white" />
              </svg>
              <span className="text-2xl font-black tracking-tight text-[#fc8019]">
                swiggy
              </span>
            </Link>

            {/* Location Selector */}
            <button
              onClick={() => setShowLocationDrawer(true)}
              className="flex items-center gap-1.5 hover:text-[#fc8019] transition-colors text-left max-w-[300px] cursor-pointer group"
            >
              <span className="text-sm font-bold text-gray-800 group-hover:text-[#fc8019] border-b-2 border-gray-800 group-hover:border-[#fc8019] pb-0.5 whitespace-nowrap transition-colors">
                {selectedCity}
              </span>
              <span className="text-xs text-gray-500 font-medium truncate hidden md:inline">
                {selectedAddress.replace(selectedCity + ", ", "")}
              </span>
              <ChevronDown className="w-4 h-4 text-[#fc8019] group-hover:translate-y-0.5 transition-transform duration-200" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="flex items-center gap-8 md:gap-10">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = pathname === link.href;
              
              if (link.onClick) {
                // If link is profile and we are signed in, change wording
                let label = link.name;
                if (link.name === "Sign In" && isSignedIn) {
                  label = "My Profile";
                }
                
                return (
                  <button
                    key={link.name}
                    onClick={link.onClick}
                    className="flex items-center gap-2 text-sm md:text-base font-semibold text-gray-700 hover:text-[#fc8019] cursor-pointer transition-colors"
                  >
                    <Icon className="w-5 h-5" />
                    <span className="hidden sm:inline">{label}</span>
                  </button>
                );
              }

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`flex items-center gap-2 text-sm md:text-base font-semibold transition-colors ${
                    isActive ? "text-[#fc8019]" : "text-gray-700 hover:text-[#fc8019]"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="hidden sm:inline">{link.name}</span>
                </Link>
              );
            })}

            {/* Cart Link */}
            <Link
              href="/cart"
              className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all ${
                pathname === "/cart"
                  ? "bg-orange-50 text-[#fc8019]"
                  : "text-gray-700 hover:bg-gray-50 hover:text-[#fc8019]"
              }`}
            >
              <div className="relative">
                <ShoppingBag className="w-5 h-5" />
                {totalItemsCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-[#fc8019] text-white text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center animate-bounce">
                    {totalItemsCount}
                  </span>
                )}
              </div>
              <span className="font-bold text-sm md:text-base">Cart</span>
            </Link>
          </nav>
        </div>
      </header>

      {/* Render Location Drawer */}
      <LocationDrawer />

      {/* Help Modal */}
      {showHelpModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4">
          <div className="w-full max-w-md bg-white rounded-2xl p-6 relative shadow-2xl">
            <button 
              onClick={() => setShowHelpModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <ChevronDown className="w-6 h-6 rotate-90" />
            </button>
            <h3 className="text-xl font-bold text-gray-900 mb-4">Swiggy Customer Care</h3>
            <div className="flex flex-col gap-4 text-sm text-gray-600">
              <div className="p-4 bg-gray-50 rounded-xl">
                <p className="font-bold text-gray-800 mb-1">Instant Support</p>
                <p>Have an issue with your order? Get immediate assistance via Chat support.</p>
                <button 
                  onClick={() => { alert("Chat Support is currently busy. Please try again later."); setShowHelpModal(false); }}
                  className="mt-3 w-full bg-[#fc8019] text-white py-2 rounded-lg font-bold hover:bg-[#e17013]"
                >
                  Start Live Chat
                </button>
              </div>
              <div className="p-4 bg-gray-50 rounded-xl">
                <p className="font-bold text-gray-800 mb-1">Email Support</p>
                <p>Reach us at <span className="text-[#fc8019] font-medium">support@swiggy.com</span></p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Sign In Modal */}
      {showSignInModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4">
          <div className="w-full max-w-md bg-white rounded-2xl p-6 relative shadow-2xl">
            <button 
              onClick={() => setShowSignInModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <ChevronDown className="w-6 h-6 rotate-90" />
            </button>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              {isSignedIn ? "User Profile" : "Login to Swiggy"}
            </h3>
            <p className="text-sm text-gray-500 mb-6">
              {isSignedIn ? "Manage your profile & order history." : "Enter your phone number to proceed."}
            </p>

            {isSignedIn ? (
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3 p-4 bg-orange-50/50 rounded-xl border border-orange-100">
                  <div className="h-12 w-12 bg-[#fc8019] text-white font-bold rounded-full flex items-center justify-center text-lg">
                    JD
                  </div>
                  <div>
                    <p className="font-bold text-gray-800">John Doe</p>
                    <p className="text-xs text-gray-500">+91 9876543210</p>
                  </div>
                </div>
                <button
                  onClick={() => { setIsSignedIn(false); setShowSignInModal(false); }}
                  className="w-full border border-red-200 text-red-500 py-3 rounded-xl font-bold hover:bg-red-50 transition-colors"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                <div className="flex gap-2">
                  <span className="bg-gray-100 border border-gray-200 rounded-xl px-4 py-3 text-sm font-semibold flex items-center">+91</span>
                  <input
                    type="tel"
                    placeholder="Enter phone number"
                    maxLength={10}
                    defaultValue="9876543210"
                    className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#fc8019] focus:bg-white"
                  />
                </div>
                <button
                  onClick={() => { setIsSignedIn(true); setShowSignInModal(false); }}
                  className="w-full bg-[#fc8019] text-white py-3 rounded-xl font-bold hover:bg-[#e17013] transition-colors shadow-md shadow-orange-500/10"
                >
                  Request OTP / Quick Login
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
