"use client";

import React, { useState, useEffect, useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { MenuSkeleton } from "@/components/SkeletonLoader";
import { restaurants } from "@/data/mockData";
import { useCart } from "@/context/CartContext";
import { 
  Star, 
  Search, 
  Tag, 
  ChevronDown, 
  ChevronUp, 
  Plus, 
  Minus, 
  ShoppingBag,
  ArrowLeft
} from "lucide-react";
import Link from "next/link";

export default function RestaurantMenuPage() {
  const { id } = useParams();
  const router = useRouter();
  const { addToCart, removeFromCart, getItemQuantity, cartItems, cartTotal, totalItemsCount } = useCart();
  
  const [loading, setLoading] = useState(true);
  const [restaurant, setRestaurant] = useState(null);
  const [vegOnly, setVegOnly] = useState(false);
  const [menuSearchQuery, setMenuSearchQuery] = useState("");
  const [expandedCategories, setExpandedCategories] = useState({});

  // Fetch restaurant
  useEffect(() => {
    setLoading(true);
    const found = restaurants.find((r) => r.id === id);
    if (found) {
      setRestaurant(found);
      // Expand all categories by default
      const categoriesState = {};
      found.menu.forEach((cat) => {
        categoriesState[cat.category] = true;
      });
      setExpandedCategories(categoriesState);
    }
    // Artificial small delay for loader feel
    const timer = setTimeout(() => {
      setLoading(false);
    }, 600);
    return () => clearTimeout(timer);
  }, [id]);

  const toggleCategory = (categoryName) => {
    setExpandedCategories((prev) => ({
      ...prev,
      [categoryName]: !prev[categoryName],
    }));
  };

  // Filter menu items based on vegOnly and search query
  const filteredMenu = useMemo(() => {
    if (!restaurant) return [];

    return restaurant.menu.map((cat) => {
      const items = cat.items.filter((item) => {
        const matchesVeg = !vegOnly || item.isVeg;
        const matchesSearch =
          item.name.toLowerCase().includes(menuSearchQuery.toLowerCase()) ||
          (item.description &&
            item.description.toLowerCase().includes(menuSearchQuery.toLowerCase()));
        return matchesVeg && matchesSearch;
      });

      return {
        ...cat,
        items,
      };
    }).filter((cat) => cat.items.length > 0);
  }, [restaurant, vegOnly, menuSearchQuery]);

  if (loading) {
    return (
      <div className="flex flex-col min-h-screen">
        <Header />
        <MenuSkeleton />
        <Footer />
      </div>
    );
  }

  if (!restaurant) {
    return (
      <div className="flex flex-col min-h-screen">
        <Header />
        <div className="flex-grow flex flex-col items-center justify-center py-20 px-4">
          <h2 className="text-xl font-bold text-gray-800 mb-2">Restaurant Not Found</h2>
          <p className="text-gray-500 mb-6">The restaurant you are looking for does not exist or has closed.</p>
          <button
            onClick={() => router.push("/")}
            className="bg-[#fc8019] text-white px-6 py-2.5 rounded-xl font-bold hover:bg-[#e17013]"
          >
            Back to Home
          </button>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen relative">
      <Header />

      <main className="flex-grow max-w-[800px] w-full mx-auto px-4 py-8 pb-32">
        {/* Breadcrumb & Back Arrow */}
        <div className="flex items-center gap-3 text-xs text-gray-400 font-semibold mb-6">
          <button 
            onClick={() => router.back()}
            className="flex items-center gap-1 hover:text-gray-700 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back
          </button>
          <span>/</span>
          <Link href="/" className="hover:text-gray-700">Home</Link>
          <span>/</span>
          <span className="text-gray-600">{restaurant.location}</span>
          <span>/</span>
          <span className="text-gray-800 font-bold">{restaurant.name}</span>
        </div>

        {/* Restaurant Header Info Card */}
        <div className="border-b border-dashed border-gray-200 pb-6 mb-6">
          <div className="flex justify-between items-start gap-4">
            <div>
              <h1 className="text-xl sm:text-2xl font-black text-gray-800 tracking-tight">
                {restaurant.name}
              </h1>
              <p className="text-sm font-semibold text-gray-500 mt-1">
                {restaurant.cuisines.join(", ")}
              </p>
              <p className="text-xs text-gray-400 font-bold mt-0.5 uppercase tracking-wide">
                {restaurant.location} • {restaurant.distance}
              </p>
            </div>
            
            {/* Rating Box */}
            <div className="border border-gray-100 rounded-xl p-2.5 text-center bg-white shadow-xs flex flex-col items-center">
              <div className="flex items-center gap-1 text-green-600 font-bold text-sm border-b border-gray-100 pb-1.5 w-full justify-center">
                <Star className="w-4 h-4 fill-current text-green-600" />
                <span>{restaurant.rating}</span>
              </div>
              <span className="text-[10px] text-gray-400 font-bold mt-1.5 uppercase">
                {restaurant.votes} ratings
              </span>
            </div>
          </div>

          {/* Delivery & Cost banner */}
          <div className="flex items-center gap-6 mt-4 pt-4 border-t border-gray-100 text-sm font-bold text-gray-700">
            <span className="flex items-center gap-1.5">
              🚚 {restaurant.deliveryTime}
            </span>
            <span className="text-gray-300">|</span>
            <span className="flex items-center gap-1.5">
              💳 ₹{restaurant.costForTwo} for two
            </span>
          </div>
        </div>

        {/* Offers Section */}
        {restaurant.offer && (
          <div className="mb-8">
            <h3 className="text-sm font-extrabold text-gray-800 uppercase tracking-wider mb-3">
              Deals for you
            </h3>
            <div className="flex gap-4 overflow-x-auto no-scrollbar">
              <div className="border border-gray-200 rounded-xl p-4 flex items-center gap-3 bg-gradient-to-br from-orange-50/20 to-white min-w-[240px] flex-shrink-0">
                <Tag className="w-5 h-5 text-orange-500 flex-shrink-0" />
                <div>
                  <p className="font-bold text-gray-800 text-sm">{restaurant.offer}</p>
                  <p className="text-xs text-gray-400 font-semibold mt-0.5">USE CODE: {restaurant.offerCode}</p>
                </div>
              </div>
              <div className="border border-gray-200 rounded-xl p-4 flex items-center gap-3 bg-gradient-to-br from-orange-50/20 to-white min-w-[240px] flex-shrink-0">
                <Tag className="w-5 h-5 text-orange-500 flex-shrink-0" />
                <div>
                  <p className="font-bold text-gray-800 text-sm">Free Delivery</p>
                  <p className="text-xs text-gray-400 font-semibold mt-0.5">On orders above ₹199</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Controls: Veg Selector & Search Menu */}
        <div className="flex flex-wrap items-center justify-between gap-4 py-4 border-b border-gray-100 mb-6 bg-white sticky top-[80px] z-10">
          {/* Veg Only Toggle */}
          <label className="flex items-center gap-2.5 cursor-pointer select-none">
            <div className="relative">
              <input
                type="checkbox"
                checked={vegOnly}
                onChange={() => setVegOnly(!vegOnly)}
                className="sr-only"
              />
              <div className={`w-10 h-5 rounded-full transition-colors ${vegOnly ? "bg-green-600" : "bg-gray-200"}`} />
              <div className={`absolute top-0.5 left-0.5 bg-white w-4 h-4 rounded-full shadow-xs transition-transform ${vegOnly ? "translate-x-5" : ""}`} />
            </div>
            <span className="text-sm font-bold text-gray-700">Veg Only</span>
          </label>

          {/* Search in Menu */}
          <div className="relative w-full sm:w-[280px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search in menu..."
              value={menuSearchQuery}
              onChange={(e) => setMenuSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs font-semibold focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#fc8019] focus:border-transparent transition-all"
            />
          </div>
        </div>

        {/* Menu Categories Accordion */}
        <div className="flex flex-col gap-6">
          {filteredMenu.map((cat) => {
            const isExpanded = expandedCategories[cat.category] !== false;
            return (
              <div key={cat.category} className="border-b border-gray-100 pb-6">
                {/* Category Header */}
                <button
                  onClick={() => toggleCategory(cat.category)}
                  className="flex items-center justify-between w-full text-left py-2 focus:outline-none group cursor-pointer"
                >
                  <h2 className="text-lg font-black text-gray-800 tracking-tight group-hover:text-[#fc8019] transition-colors">
                    {cat.category} ({cat.items.length})
                  </h2>
                  {isExpanded ? (
                    <ChevronUp className="w-5 h-5 text-gray-500" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-500" />
                  )}
                </button>

                {/* Category Items List */}
                {isExpanded && (
                  <div className="flex flex-col mt-4 divide-y divide-gray-100">
                    {cat.items.map((item) => {
                      const qty = getItemQuantity(item.id);
                      return (
                        <div
                          key={item.id}
                          className="flex justify-between items-start gap-4 py-6 text-left"
                        >
                          {/* Item Details */}
                          <div className="flex-1 flex flex-col gap-1.5">
                            {/* Veg / Non Veg Indicator */}
                            <div className={`w-4.5 h-4.5 border-2 rounded-xs flex items-center justify-center flex-shrink-0 ${item.isVeg ? "border-green-600" : "border-red-600"}`}>
                              <div className={`w-2.5 h-2.5 rounded-full ${item.isVeg ? "bg-green-600" : "bg-red-600"}`} />
                            </div>
                            
                            {/* Bestseller Badge */}
                            {item.bestseller && (
                              <span className="text-[10px] text-amber-600 font-black tracking-wide uppercase flex items-center gap-1">
                                ⭐ Bestseller
                              </span>
                            )}
                            
                            <h3 className="font-bold text-gray-800 text-base">{item.name}</h3>
                            <p className="text-sm font-semibold text-gray-700">₹{item.price}</p>
                            
                            {item.description && (
                              <p className="text-xs text-gray-400 font-medium leading-relaxed max-w-[500px] mt-1.5">
                                {item.description}
                              </p>
                            )}
                          </div>

                          {/* Item Image and Add Button Container */}
                          <div className="relative flex-shrink-0">
                            {item.image ? (
                              <div className="w-[118px] h-[96px] rounded-xl overflow-hidden shadow-xs bg-gray-50">
                                <img
                                  src={item.image}
                                  alt={item.name}
                                  className="w-full h-full object-cover"
                                  loading="lazy"
                                />
                              </div>
                            ) : (
                              <div className="w-[118px] h-[96px] rounded-xl bg-gray-50 border border-dashed border-gray-200 flex items-center justify-center text-xs text-gray-400 font-bold">
                                No Image
                              </div>
                            )}

                            {/* Floating Add / Quantity selector */}
                            <div className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 z-10">
                              {qty > 0 ? (
                                <div className="flex items-center justify-between w-[96px] h-[34px] bg-white border border-[#fc8019] rounded-lg shadow-md font-bold text-[#fc8019] overflow-hidden">
                                  <button
                                    onClick={() => removeFromCart(item.id)}
                                    className="px-2.5 py-1 hover:bg-orange-50 transition-colors cursor-pointer"
                                  >
                                    <Minus className="w-3.5 h-3.5" />
                                  </button>
                                  <span className="text-sm font-extrabold">{qty}</span>
                                  <button
                                    onClick={() => addToCart(item, restaurant)}
                                    className="px-2.5 py-1 hover:bg-orange-50 transition-colors cursor-pointer"
                                  >
                                    <Plus className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              ) : (
                                <button
                                  onClick={() => addToCart(item, restaurant)}
                                  className="flex items-center justify-center w-[96px] h-[34px] bg-white border border-gray-200 text-green-600 font-extrabold rounded-lg shadow-md hover:shadow-lg transition-all text-sm tracking-wide uppercase active:scale-95 cursor-pointer hover:border-green-400"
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
                )}
              </div>
            );
          })}
          {filteredMenu.length === 0 && (
            <div className="p-12 text-center text-gray-400 text-sm">
              No items match your filters or search.
            </div>
          )}
        </div>
      </main>

      {/* Floating Bottom Cart Bar */}
      {totalItemsCount > 0 && (
        <div className="fixed bottom-0 left-0 right-0 z-40 bg-green-600 text-white shadow-2xl p-4 flex items-center justify-between animate-in slide-in-from-bottom duration-250 max-w-[800px] mx-auto sm:rounded-t-2xl">
          <div className="flex items-center gap-3">
            <div className="bg-green-700 p-2 rounded-xl">
              <ShoppingBag className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="font-extrabold text-sm leading-none">
                {totalItemsCount} {totalItemsCount === 1 ? "Item" : "Items"} Added
              </p>
              <p className="text-xs text-white/80 font-bold mt-1">
                From {restaurant.name} | ₹{cartTotal}
              </p>
            </div>
          </div>
          <Link
            href="/cart"
            className="flex items-center gap-1 bg-white text-green-700 px-5 py-2.5 rounded-xl font-black text-sm uppercase tracking-wider hover:bg-green-50 shadow-xs active:scale-[0.98] transition-all"
          >
            View Cart
          </Link>
        </div>
      )}

      <Footer />
    </div>
  );
}
