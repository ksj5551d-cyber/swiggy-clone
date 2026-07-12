"use client";

import React from "react";
import Link from "next/link";
import { Star } from "lucide-react";

export default function RestaurantCard({ restaurant }) {
  const { id, name, image, rating, deliveryTime, cuisines, location, offer, costForTwo } = restaurant;

  return (
    <Link 
      href={`/restaurant/${id}`} 
      className="flex flex-col gap-3 group cursor-pointer transition-all duration-200"
    >
      {/* Image container */}
      <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-xs">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 ease-out"
          loading="lazy"
        />
        {/* Dark overlay at bottom for offer text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent flex items-end p-4">
          {offer && (
            <span className="text-white font-extrabold text-lg sm:text-xl tracking-tight leading-none uppercase">
              {offer}
            </span>
          )}
        </div>
      </div>

      {/* Info container */}
      <div className="flex flex-col px-1">
        <h3 className="font-bold text-gray-800 text-base sm:text-lg truncate group-hover:text-[#fc8019] transition-colors">
          {name}
        </h3>
        
        {/* Rating and delivery time */}
        <div className="flex items-center gap-1.5 mt-1">
          <div className="flex items-center justify-center bg-green-600 text-white rounded-full p-0.5 w-5 h-5">
            <Star className="w-3 h-3 fill-current" />
          </div>
          <span className="text-sm font-bold text-gray-700">{rating}</span>
          <span className="text-gray-400 text-sm">•</span>
          <span className="text-sm font-bold text-gray-700">{deliveryTime}</span>
        </div>

        {/* Cuisines */}
        <p className="text-gray-500 text-sm font-medium truncate mt-1">
          {cuisines.join(", ")}
        </p>

        {/* Location & Cost */}
        <div className="flex justify-between items-center mt-0.5 text-xs text-gray-400 font-semibold uppercase">
          <span>{location}</span>
          <span>₹{costForTwo} FOR TWO</span>
        </div>
      </div>
    </Link>
  );
}
