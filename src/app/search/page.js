"use client";

import React, { useState, useMemo } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { restaurants, foodCategories } from "@/data/mockData";
import { useCart } from "@/context/CartContext";
import { Search, X, Star, ArrowRight, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function SearchPage() {
  const router = useRouter();
  const { addToCart, getItemQuantity, removeFromCart } = useCart();
  const [searchQuery, setSearchQuery] = useState("");

  const handlePopularSearch = (term) => {
    setSearchQuery(term);
  };

  // Global search filtering logic
  const searchResults = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return { matchedRestaurants: [], matchedDishes: [] };

    const matchedRestaurants = restaurants.filter(
      (r) =>
        r.name.toLowerCase().includes(query) ||
        r.cuisines.some((c) => c.toLowerCase().includes(query)) ||
        r.location.toLowerCase().includes(query)
    );

    const matchedDishes = [];
    restaurants.forEach((r) => {
      r.menu.forEach((category) => {
        category.items.forEach((item) => {
          if (
            item.name.toLowerCase().includes(query) ||
            (item.description && item.description.toLowerCase().includes(query))
          ) {
            matchedDishes.push({
              ...item,
              restaurant: {
                id: r.id,
                name: r.name,
                location: r.location,
                image: r.image
              }
            });
          }
        });
      });
    });

    return { matchedRestaurants, matchedDishes };
  }, [searchQuery]);

  const { matchedRestaurants, matchedDishes } = searchResults;
  const isSearching = searchQuery.trim().length > 0;

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header />

      <main className="flex-grow max-w-[800px] w-full mx-auto px-4 py-8 pb-20">
        
        {/* Search Input Box */}
        <div className="sticky top-[80px] bg-white pt-2 pb-4 z-10">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search for restaurants and food..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-12 py-4 bg-gray-50 border border-gray-200 rounded-2xl text-sm font-semibold focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#fc8019] focus:border-transparent transition-all"
              autoFocus
            />
            {isSearching && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-1 rounded-full bg-gray-200 hover:bg-gray-300 text-gray-600 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Dynamic Display */}
        {!isSearching ? (
          /* Popular Cuisines (Idle Search State) */
          <div className="mt-8 flex flex-col gap-6">
            <span className="text-sm font-extrabold text-gray-800 uppercase tracking-wider">
              Popular Cuisines
            </span>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-4">
              {foodCategories.slice(0, 5).map((category) => (
                <button
                  key={category.id}
                  onClick={() => handlePopularSearch(category.name)}
                  className="flex flex-col items-center gap-2 group cursor-pointer focus:outline-none"
                >
                  <div className="w-16 h-16 rounded-full overflow-hidden border border-gray-100 group-hover:scale-105 transition-transform duration-200 shadow-xs">
                    <img 
                      src={category.image} 
                      alt={category.name} 
                      className="w-full h-full object-cover" 
                    />
                  </div>
                  <span className="text-xs font-bold text-gray-600 group-hover:text-gray-900 transition-colors">
                    {category.name}
                  </span>
                </button>
              ))}
            </div>

            {/* Trending tags */}
            <div className="mt-4 flex flex-col gap-3">
              <span className="text-xs font-extrabold text-gray-400 uppercase tracking-wider">
                Trending Searches
              </span>
              <div className="flex flex-wrap gap-2">
                {["Biryani", "Pizza", "Burger", "Paneer", "Cake", "Subway"].map((tag) => (
                  <button
                    key={tag}
                    onClick={() => handlePopularSearch(tag)}
                    className="px-4 py-2 border border-gray-200 hover:border-orange-200 rounded-xl text-xs font-bold text-gray-600 hover:text-[#fc8019] hover:bg-orange-50/10 transition-colors cursor-pointer"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* Results State */
          <div className="mt-6 flex flex-col gap-8">
            
            {/* Matched Restaurants */}
            {matchedRestaurants.length > 0 && (
              <div className="flex flex-col gap-4">
                <span className="text-xs font-extrabold text-gray-400 uppercase tracking-wider">
                  Restaurants Matching "{searchQuery}"
                </span>
                <div className="flex flex-col gap-3 border border-gray-100 rounded-2xl overflow-hidden divide-y divide-gray-100 bg-white shadow-xs">
                  {matchedRestaurants.map((restaurant) => (
                    <Link
                      key={restaurant.id}
                      href={`/restaurant/${restaurant.id}`}
                      className="flex items-center gap-4 p-4 hover:bg-gray-50/50 transition-colors group cursor-pointer"
                    >
                      <img
                        src={restaurant.image}
                        alt={restaurant.name}
                        className="w-14 h-14 object-cover rounded-xl shadow-xs"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-gray-800 text-sm group-hover:text-[#fc8019] transition-colors truncate">
                          {restaurant.name}
                        </h4>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <div className="flex items-center justify-center bg-green-600 text-white rounded-full p-0.5 w-3.5 h-3.5">
                            <Star className="w-2 h-2 fill-current" />
                          </div>
                          <span className="text-[10px] font-extrabold text-gray-600">{restaurant.rating}</span>
                          <span className="text-gray-300 text-[10px]">•</span>
                          <span className="text-[10px] font-bold text-gray-500">{restaurant.deliveryTime}</span>
                        </div>
                        <p className="text-[10px] text-gray-400 font-semibold truncate mt-0.5">
                          {restaurant.cuisines.join(", ")}
                        </p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-[#fc8019] group-hover:translate-x-0.5 transition-all" />
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Matched Dishes */}
            {matchedDishes.length > 0 && (
              <div className="flex flex-col gap-4">
                <span className="text-xs font-extrabold text-gray-400 uppercase tracking-wider">
                  Dishes Matching "{searchQuery}"
                </span>
                <div className="flex flex-col gap-6">
                  {matchedDishes.map((dish) => {
                    const qty = getItemQuantity(dish.id);
                    return (
                      <div
                        key={dish.id}
                        className="bg-white rounded-2xl border border-gray-100 p-5 shadow-xs flex justify-between items-start gap-4"
                      >
                        {/* Dish Details */}
                        <div className="flex-grow flex flex-col gap-1.5">
                          {/* Served by Link */}
                          <Link 
                            href={`/restaurant/${dish.restaurant.id}`}
                            className="text-[10px] font-bold text-gray-400 hover:text-[#fc8019] transition-colors flex items-center gap-1 uppercase tracking-wider"
                          >
                            <span>From {dish.restaurant.name}</span>
                            <ArrowRight className="w-3 h-3" />
                          </Link>
                          
                          <div className="flex items-center gap-2">
                            <div className={`w-3.5 h-3.5 border rounded-xs flex items-center justify-center flex-shrink-0 ${dish.isVeg ? "border-green-600" : "border-red-600"}`}>
                              <div className={`w-1.5 h-1.5 rounded-full ${dish.isVeg ? "bg-green-600" : "bg-red-600"}`} />
                            </div>
                            <h4 className="font-bold text-gray-800 text-sm leading-none">{dish.name}</h4>
                          </div>

                          <p className="text-xs font-extrabold text-gray-700">₹{dish.price}</p>
                          
                          {dish.description && (
                            <p className="text-[11px] text-gray-400 font-medium leading-relaxed max-w-[400px]">
                              {dish.description}
                            </p>
                          )}
                        </div>

                        {/* Dish image and ADD */}
                        <div className="relative flex-shrink-0">
                          {dish.image ? (
                            <img
                              src={dish.image}
                              alt={dish.name}
                              className="w-[100px] h-[80px] object-cover rounded-xl shadow-xs"
                            />
                          ) : (
                            <div className="w-[100px] h-[80px] bg-gray-50 border border-dashed border-gray-200 rounded-xl flex items-center justify-center text-[10px] text-gray-400 font-bold">
                              No Image
                            </div>
                          )}

                          {/* Float quantity */}
                          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 z-10">
                            {qty > 0 ? (
                              <div className="flex items-center justify-between w-[80px] h-[28px] bg-white border border-[#fc8019] rounded-lg shadow-md font-bold text-[#fc8019] overflow-hidden text-xs">
                                <button
                                  onClick={() => removeFromCart(dish.id)}
                                  className="px-2 py-0.5 hover:bg-orange-50 cursor-pointer"
                                >
                                  <Minus className="w-3 h-3" />
                                </button>
                                <span className="font-extrabold">{qty}</span>
                                <button
                                  onClick={() => addToCart(dish, { id: dish.restaurant.id, name: dish.restaurant.name, image: dish.restaurant.image, location: dish.restaurant.location })}
                                  className="px-2 py-0.5 hover:bg-orange-50 cursor-pointer"
                                >
                                  <Plus className="w-3 h-3" />
                                </button>
                              </div>
                            ) : (
                              <button
                                onClick={() => addToCart(dish, { id: dish.restaurant.id, name: dish.restaurant.name, image: dish.restaurant.image, location: dish.restaurant.location })}
                                className="flex items-center justify-center w-[80px] h-[28px] bg-white border border-gray-200 text-green-600 font-bold rounded-lg shadow-md hover:shadow-lg transition-all text-xs tracking-wide uppercase active:scale-95 cursor-pointer hover:border-green-400"
                              >
                                Add
                              </button>
                            )}
                          </div>
                        </div>

                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* No matches */}
            {matchedRestaurants.length === 0 && matchedDishes.length === 0 && (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <p className="text-gray-400 text-sm font-semibold">
                  No restaurants or dishes found matching "{searchQuery}"
                </p>
                <p className="text-gray-400 text-xs mt-1">
                  Try checking your spelling or search for common foods like Biryani or Pizza.
                </p>
              </div>
            )}

          </div>
        )}

      </main>

      <Footer />
    </div>
  );
}
