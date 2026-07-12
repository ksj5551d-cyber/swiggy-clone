"use client";

import React from "react";

export function RestaurantCardSkeleton() {
  return (
    <div className="flex flex-col gap-3 animate-pulse">
      {/* Thumbnail */}
      <div className="w-full aspect-[4/3] rounded-2xl bg-gray-200" />
      
      {/* Title */}
      <div className="h-5 bg-gray-200 rounded-md w-3/4" />
      
      {/* Rating & time line */}
      <div className="flex gap-2">
        <div className="h-4 bg-gray-200 rounded-md w-1/4" />
        <div className="h-4 bg-gray-200 rounded-md w-1/4" />
      </div>
      
      {/* Cuisines */}
      <div className="h-3.5 bg-gray-200 rounded-md w-5/6" />
      
      {/* Location */}
      <div className="h-3.5 bg-gray-200 rounded-md w-1/2" />
    </div>
  );
}

export function RestaurantGridSkeleton({ count = 8 }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
      {Array.from({ length: count }).map((_, i) => (
        <RestaurantCardSkeleton key={i} />
      ))}
    </div>
  );
}

export function MenuSkeleton() {
  return (
    <div className="max-w-[800px] mx-auto py-8 px-4 flex flex-col gap-8 animate-pulse">
      {/* Header skeleton */}
      <div className="flex flex-col gap-3 pb-8 border-b border-gray-100">
        <div className="h-8 bg-gray-200 rounded-md w-1/2" />
        <div className="flex gap-3">
          <div className="h-4 bg-gray-200 rounded-md w-24" />
          <div className="h-4 bg-gray-200 rounded-md w-16" />
        </div>
      </div>
      
      {/* Menu items skeletons */}
      <div className="flex flex-col gap-6">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="flex justify-between items-start gap-4 pb-6 border-b border-gray-100">
            <div className="flex flex-col gap-2 flex-1">
              <div className="h-5 bg-gray-200 rounded-md w-1/3" />
              <div className="h-4 bg-gray-200 rounded-md w-16" />
              <div className="h-3.5 bg-gray-200 rounded-md w-3/4" />
            </div>
            <div className="w-[118px] h-[96px] bg-gray-200 rounded-xl" />
          </div>
        ))}
      </div>
    </div>
  );
}
