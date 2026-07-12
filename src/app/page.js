"use client";

import React, { useState, useEffect, useMemo } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CategoryCarousel from "@/components/CategoryCarousel";
import TopChainsCarousel from "@/components/TopChainsCarousel";
import RestaurantCard from "@/components/RestaurantCard";
import { RestaurantGridSkeleton } from "@/components/SkeletonLoader";
import { restaurants } from "@/data/mockData";
import { useLocation } from "@/context/LocationContext";
import { SlidersHorizontal, Check, RotateCcw } from "lucide-react";

export default function Home() {
  const { selectedCity } = useLocation();
  const [loading, setLoading] = useState(true);
  
  // Filters State
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [sortBy, setSortBy] = useState("relevance"); // relevance, rating, speed, costLtoH, costHtoL
  const [fastDelivery, setFastDelivery] = useState(false);
  const [pureVeg, setPureVeg] = useState(false);
  const [hasOffers, setHasOffers] = useState(false);
  const [priceRange, setPriceRange] = useState(null); // 'mid' (300-600), 'low' (<300), null

  // Simulate initial loading for premium skeleton feel
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, [selectedCity]);

  // Reset all filters
  const resetFilters = () => {
    setSelectedCategory(null);
    setSortBy("relevance");
    setFastDelivery(false);
    setPureVeg(false);
    setHasOffers(false);
    setPriceRange(null);
  };

  // Check if any filter is active
  const hasActiveFilters = useMemo(() => {
    return (
      selectedCategory !== null ||
      sortBy !== "relevance" ||
      fastDelivery ||
      pureVeg ||
      hasOffers ||
      priceRange !== null
    );
  }, [selectedCategory, sortBy, fastDelivery, pureVeg, hasOffers, priceRange]);

  // Parse delivery time helper (e.g. "22 mins" -> 22)
  const parseDeliveryTime = (timeStr) => {
    return parseInt(timeStr.split(" ")[0]) || 0;
  };

  // Filter and sort restaurant list
  const processedRestaurants = useMemo(() => {
    let result = [...restaurants];

    // Filter by city (mock: show different layouts/subset or all, let's keep all for richness but shuffle or filter if needed. Let's keep it rich by displaying all available, but we can simulate different sets)
    // For realism, let's filter by city if needed or show all. The data has Koramangala, Indiranagar, MG Road, HSR Layout. These are all Bangalore locations. If the user changes city, we can show them, let's show all so the page is always filled, but we can display the city.

    // Filter by category (e.g. cuisines contains category name)
    if (selectedCategory) {
      result = result.filter((r) =>
        r.cuisines.some((c) => c.toLowerCase().includes(selectedCategory.toLowerCase())) ||
        r.name.toLowerCase().includes(selectedCategory.toLowerCase())
      );
    }

    // Filter by fast delivery (<= 25 mins)
    if (fastDelivery) {
      result = result.filter((r) => parseDeliveryTime(r.deliveryTime) <= 25);
    }

    // Filter by pure veg
    if (pureVeg) {
      result = result.filter((r) => r.isVeg === true);
    }

    // Filter by offers
    if (hasOffers) {
      result = result.filter((r) => !!r.offer);
    }

    // Filter by price range
    if (priceRange === "low") {
      result = result.filter((r) => r.costForTwo < 300);
    } else if (priceRange === "mid") {
      result = result.filter((r) => r.costForTwo >= 300 && r.costForTwo <= 600);
    }

    // Sorting logic
    if (sortBy === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === "speed") {
      result.sort((a, b) => parseDeliveryTime(a.deliveryTime) - parseDeliveryTime(b.deliveryTime));
    } else if (sortBy === "costLtoH") {
      result.sort((a, b) => a.costForTwo - b.costForTwo);
    } else if (sortBy === "costHtoL") {
      result.sort((a, b) => b.costForTwo - a.costForTwo);
    }

    return result;
  }, [selectedCategory, fastDelivery, pureVeg, hasOffers, priceRange, sortBy]);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-grow max-w-[1200px] w-full mx-auto px-4 pb-20">
        {/* Categories Carousel */}
        <CategoryCarousel
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        {/* Featured chains carousel */}
        {!loading && (
          <TopChainsCarousel restaurants={restaurants} />
        )}

        {/* Restaurants listing header */}
        <div className="py-8" id="restaurants-section">
          <h2 className="text-xl sm:text-2xl font-black text-gray-800 tracking-tight mb-6">
            Restaurants with online food delivery in {selectedCity}
          </h2>

          {/* Filter Bar */}
          <div className="flex flex-wrap items-center gap-3 mb-8">
            {/* Sort Dropdown */}
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none pl-4 pr-10 py-2.5 bg-white border border-gray-200 rounded-full text-sm font-bold text-gray-700 hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-[#fc8019] focus:border-transparent cursor-pointer transition-all"
              >
                <option value="relevance">Sort By: Relevance</option>
                <option value="rating">Rating: High to Low</option>
                <option value="speed">Delivery Time: Fast to Slow</option>
                <option value="costLtoH">Cost: Low to High</option>
                <option value="costHtoL">Cost: High to Low</option>
              </select>
              <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                <SlidersHorizontal className="w-4 h-4" />
              </div>
            </div>

            {/* Fast Delivery Pill */}
            <button
              onClick={() => setFastDelivery(!fastDelivery)}
              className={`flex items-center gap-1.5 px-4 py-2.5 rounded-full border text-sm font-bold transition-all cursor-pointer ${
                fastDelivery
                  ? "bg-orange-50 border-[#fc8019] text-[#fc8019]"
                  : "bg-white border-gray-200 text-gray-600 hover:border-gray-400"
              }`}
            >
              {fastDelivery && <Check className="w-3.5 h-3.5" />}
              Fast Delivery
            </button>

            {/* Pure Veg Pill */}
            <button
              onClick={() => setPureVeg(!pureVeg)}
              className={`flex items-center gap-1.5 px-4 py-2.5 rounded-full border text-sm font-bold transition-all cursor-pointer ${
                pureVeg
                  ? "bg-orange-50 border-[#fc8019] text-[#fc8019]"
                  : "bg-white border-gray-200 text-gray-600 hover:border-gray-400"
              }`}
            >
              {pureVeg && <Check className="w-3.5 h-3.5" />}
              Pure Veg
            </button>

            {/* Offers Pill */}
            <button
              onClick={() => setHasOffers(!hasOffers)}
              className={`flex items-center gap-1.5 px-4 py-2.5 rounded-full border text-sm font-bold transition-all cursor-pointer ${
                hasOffers
                  ? "bg-orange-50 border-[#fc8019] text-[#fc8019]"
                  : "bg-white border-gray-200 text-gray-600 hover:border-gray-400"
              }`}
            >
              {hasOffers && <Check className="w-3.5 h-3.5" />}
              Offers
            </button>

            {/* Less than 300 Pill */}
            <button
              onClick={() => setPriceRange(priceRange === "low" ? null : "low")}
              className={`flex items-center gap-1.5 px-4 py-2.5 rounded-full border text-sm font-bold transition-all cursor-pointer ${
                priceRange === "low"
                  ? "bg-orange-50 border-[#fc8019] text-[#fc8019]"
                  : "bg-white border-gray-200 text-gray-600 hover:border-gray-400"
              }`}
            >
              {priceRange === "low" && <Check className="w-3.5 h-3.5" />}
              Less than Rs. 300
            </button>

            {/* 300 - 600 Pill */}
            <button
              onClick={() => setPriceRange(priceRange === "mid" ? null : "mid")}
              className={`flex items-center gap-1.5 px-4 py-2.5 rounded-full border text-sm font-bold transition-all cursor-pointer ${
                priceRange === "mid"
                  ? "bg-orange-50 border-[#fc8019] text-[#fc8019]"
                  : "bg-white border-gray-200 text-gray-600 hover:border-gray-400"
              }`}
            >
              {priceRange === "mid" && <Check className="w-3.5 h-3.5" />}
              Rs. 300 - Rs. 600
            </button>

            {/* Clear All Filters */}
            {hasActiveFilters && (
              <button
                onClick={resetFilters}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-gray-500 hover:text-gray-800 transition-colors border border-dashed border-gray-300 hover:border-gray-500 rounded-lg cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset Filters
              </button>
            )}
          </div>

          {/* Restaurants Grid / Skeletons */}
          {loading ? (
            <RestaurantGridSkeleton count={8} />
          ) : processedRestaurants.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
              {processedRestaurants.map((restaurant) => (
                <RestaurantCard key={restaurant.id} restaurant={restaurant} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
              <svg 
                className="w-24 h-24 text-gray-200 mb-4" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={1.5} 
                  d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" 
                />
              </svg>
              <h3 className="text-lg font-bold text-gray-700 mb-1">No restaurants match</h3>
              <p className="text-gray-500 text-sm max-w-sm mb-6">
                Try widening your search, loosening your filters, or resetting to defaults.
              </p>
              <button
                onClick={resetFilters}
                className="px-6 py-2.5 text-sm font-bold text-white bg-[#fc8019] rounded-xl hover:bg-[#e17013] transition-colors shadow-md shadow-orange-500/10"
              >
                Reset All Filters
              </button>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
