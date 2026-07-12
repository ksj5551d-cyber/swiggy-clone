"use client";

import React, { useRef } from "react";
import RestaurantCard from "./RestaurantCard";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useLocation } from "@/context/LocationContext";

export default function TopChainsCarousel({ restaurants }) {
  const scrollRef = useRef(null);
  const { selectedCity } = useLocation();

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount = clientWidth * 0.75;
      const targetScroll =
        direction === "left" ? scrollLeft - scrollAmount : scrollLeft + scrollAmount;

      scrollRef.current.scrollTo({
        left: targetScroll,
        behavior: "smooth",
      });
    }
  };

  const featured = restaurants.filter((r) => r.featured);

  if (featured.length === 0) return null;

  return (
    <div className="w-full py-8 border-b border-gray-100">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl sm:text-2xl font-black text-gray-800 tracking-tight">
          Top restaurant chains in {selectedCity}
        </h2>
        <div className="flex gap-2">
          <button
            onClick={() => scroll("left")}
            className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors text-gray-700 cursor-pointer active:scale-95"
            aria-label="Scroll left"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => scroll("right")}
            className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors text-gray-700 cursor-pointer active:scale-95"
            aria-label="Scroll right"
          >
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto no-scrollbar scroll-smooth pb-4"
      >
        {featured.map((restaurant) => (
          <div key={restaurant.id} className="w-[240px] sm:w-[280px] flex-shrink-0">
            <RestaurantCard restaurant={restaurant} />
          </div>
        ))}
      </div>
    </div>
  );
}
