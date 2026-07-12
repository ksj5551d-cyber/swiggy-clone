"use client";

import React, { useRef } from "react";
import { foodCategories } from "@/data/mockData";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function CategoryCarousel({ selectedCategory, onSelectCategory }) {
  const scrollRef = useRef(null);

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

  return (
    <div className="w-full py-8 border-b border-gray-100">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl sm:text-2xl font-black text-gray-800 tracking-tight">
          What's on your mind?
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
        className="flex gap-6 sm:gap-8 overflow-x-auto no-scrollbar scroll-smooth pb-2"
      >
        {foodCategories.map((category) => {
          const isSelected = selectedCategory === category.name;
          return (
            <button
              key={category.id}
              onClick={() => onSelectCategory(isSelected ? null : category.name)}
              className="flex flex-col items-center gap-2 flex-shrink-0 focus:outline-none cursor-pointer group"
            >
              <div
                className={`w-[100px] h-[100px] sm:w-[120px] sm:h-[120px] rounded-full overflow-hidden transition-all duration-300 ${
                  isSelected 
                    ? "ring-4 ring-[#fc8019] scale-95" 
                    : "group-hover:scale-105"
                }`}
              >
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <span 
                className={`text-xs sm:text-sm font-bold transition-colors ${
                  isSelected ? "text-[#fc8019]" : "text-gray-600 group-hover:text-gray-900"
                }`}
              >
                {category.name}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
