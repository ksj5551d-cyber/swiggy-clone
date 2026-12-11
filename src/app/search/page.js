"use client";

import React, { useState, useMemo, useSyncExternalStore, Suspense } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { restaurants, foodCategories } from "@/data/mockData";
import { useCart } from "@/context/CartContext";
import { useLocation } from "@/context/LocationContext";
import {
  Search,
  X,
  Star,
  ArrowRight,
  ArrowLeft,
  Clock,
  Plus,
  Minus,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
  Check,
  RotateCcw,
  Tag,
} from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

const RECENT_SEARCHES_KEY = "swiggy_recent_searches";
const MAX_RECENT_SEARCHES = 6;
const EMPTY_RECENT = [];
const recentListeners = new Set();
let cachedRecentRaw = null;
let cachedRecentList = EMPTY_RECENT;

function getRecentSnapshot() {
  if (typeof window === "undefined") return EMPTY_RECENT;
  try {
    const raw = localStorage.getItem(RECENT_SEARCHES_KEY);
    if (raw === cachedRecentRaw) return cachedRecentList;
    cachedRecentRaw = raw;
    if (!raw) {
      cachedRecentList = EMPTY_RECENT;
      return cachedRecentList;
    }
    const parsed = JSON.parse(raw);
    cachedRecentList = Array.isArray(parsed) ? parsed : EMPTY_RECENT;
    return cachedRecentList;
  } catch {
    return EMPTY_RECENT;
  }
}

function subscribeRecentSearches(callback) {
  recentListeners.add(callback);
  const onStorage = (e) => {
    if (e.key === RECENT_SEARCHES_KEY) callback();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    recentListeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

function writeRecentSearches(nextList) {
  try {
    if (nextList.length === 0) {
      localStorage.removeItem(RECENT_SEARCHES_KEY);
      cachedRecentRaw = null;
      cachedRecentList = EMPTY_RECENT;
    } else {
      const raw = JSON.stringify(nextList);
      localStorage.setItem(RECENT_SEARCHES_KEY, raw);
      cachedRecentRaw = raw;
      cachedRecentList = nextList;
    }
  } catch {
    // Ignore storage quota errors
  }
  recentListeners.forEach((cb) => cb());
}
const TRENDING_TAGS = [
  "Biryani",
  "Pizza",
  "Burger",
  "Paneer",
  "Cake",
  "Noodles",
  "Subway",
  "Chicken",
];

function parseDeliveryMinutes(deliveryTime) {
  return parseInt(deliveryTime?.split(" ")[0], 10) || 99;
}

// Token-aware matcher so plural/compound category labels like "Burgers" or "Cakes & Bakery" match cleanly
function matchesQuery(text, query) {
  if (!text || !query) return false;
  const normalizedText = text.toLowerCase();
  const normalizedQuery = query.trim().toLowerCase();

  if (normalizedText.includes(normalizedQuery)) return true;

  const tokens = normalizedQuery
    .split(/[\s&,/]+/)
    .map((t) => t.trim())
    .filter((t) => t.length >= 3);

  if (tokens.length === 0) return false;

  return tokens.some((token) => {
    if (normalizedText.includes(token)) return true;
    // Handle simple trailing plural 's' (e.g., "burgers" -> "burger", "cakes" -> "cake")
    if (token.endsWith("s") && token.length > 3) {
      return normalizedText.includes(token.slice(0, -1));
    }
    return false;
  });
}

function FilterPill({ active, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full border text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
        active
          ? "bg-orange-50 border-[#fc8019] text-[#fc8019]"
          : "bg-white border-gray-200 text-gray-600 hover:border-gray-400"
      }`}
    >
      {active && <Check className="w-3.5 h-3.5" />}
      {children}
    </button>
  );
}

function VegIndicator({ isVeg, size = "sm" }) {
  const outer = size === "md" ? "w-4 h-4" : "w-3.5 h-3.5";
  const inner = size === "md" ? "w-2 h-2" : "w-1.5 h-1.5";
  return (
    <div
      className={`${outer} border rounded-xs flex items-center justify-center flex-shrink-0 ${
        isVeg ? "border-green-600" : "border-red-600"
      }`}
      title={isVeg ? "Vegetarian" : "Non-Vegetarian"}
    >
      <div className={`${inner} rounded-full ${isVeg ? "bg-green-600" : "bg-red-600"}`} />
    </div>
  );
}

function SearchPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { selectedCity } = useLocation();
  const {
    addToCart,
    removeFromCart,
    getItemQuantity,
    cartRestaurant,
    cartTotal,
    totalItemsCount,
  } = useCart();

  const urlQuery = searchParams.get("q") || "";
  const [searchQuery, setSearchQuery] = useState(urlQuery);
  const [prevUrlQuery, setPrevUrlQuery] = useState(urlQuery);
  const [activeTab, setActiveTab] = useState("all"); // 'all' | 'restaurants' | 'dishes'
  const [vegOnly, setVegOnly] = useState(false);
  const [ratedFourPlus, setRatedFourPlus] = useState(false);
  const [fastDeliveryOnly, setFastDeliveryOnly] = useState(false);
  const [bestsellerOnly, setBestsellerOnly] = useState(false);
  const [sortBy, setSortBy] = useState("relevance");

  const recentSearches = useSyncExternalStore(
    subscribeRecentSearches,
    getRecentSnapshot,
    () => EMPTY_RECENT
  );

  // Sync input when URL search param changes externally (e.g. clicking Header Search link)
  if (urlQuery !== prevUrlQuery) {
    setPrevUrlQuery(urlQuery);
    setSearchQuery(urlQuery);
  }

  const updateQuery = (value) => {
    setSearchQuery(value);
    const trimmed = value.trim();
    const target = trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : "/search";
    setPrevUrlQuery(trimmed);
    router.replace(target, { scroll: false });
  };

  const saveRecentSearch = (term) => {
    const cleaned = term.trim();
    if (!cleaned) return;
    const current = getRecentSnapshot();
    const updated = [
      cleaned,
      ...current.filter((item) => item.toLowerCase() !== cleaned.toLowerCase()),
    ].slice(0, MAX_RECENT_SEARCHES);
    writeRecentSearches(updated);
  };

  const removeRecentSearch = (term, e) => {
    e.stopPropagation();
    const updated = getRecentSnapshot().filter((item) => item !== term);
    writeRecentSearches(updated);
  };

  const clearAllRecent = () => {
    writeRecentSearches([]);
  };

  const handleSelectSuggestion = (term) => {
    updateQuery(term);
    saveRecentSearch(term);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && searchQuery.trim()) {
      saveRecentSearch(searchQuery);
    } else if (e.key === "Escape") {
      updateQuery("");
    }
  };

  const resetFilters = () => {
    setVegOnly(false);
    setRatedFourPlus(false);
    setFastDeliveryOnly(false);
    setBestsellerOnly(false);
    setSortBy("relevance");
  };

  const hasActiveFilters =
    vegOnly ||
    ratedFourPlus ||
    fastDeliveryOnly ||
    bestsellerOnly ||
    sortBy !== "relevance";

  // Global search, filter & sort logic
  const { matchedRestaurants, matchedDishes } = useMemo(() => {
    const query = searchQuery.trim();
    if (!query) return { matchedRestaurants: [], matchedDishes: [] };

    let restaurantResults = restaurants.filter((r) => {
      const textMatch =
        matchesQuery(r.name, query) ||
        matchesQuery(r.location, query) ||
        r.cuisines.some((c) => matchesQuery(c, query));

      if (!textMatch) return false;
      if (vegOnly && !r.isVeg) return false;
      if (ratedFourPlus && r.rating < 4.0) return false;
      if (fastDeliveryOnly && parseDeliveryMinutes(r.deliveryTime) > 25) return false;
      return true;
    });

    let dishResults = [];
    restaurants.forEach((r) => {
      if (fastDeliveryOnly && parseDeliveryMinutes(r.deliveryTime) > 25) return;

      const restaurantMatchesQuery =
        matchesQuery(r.name, query) ||
        r.cuisines.some((c) => matchesQuery(c, query));

      r.menu.forEach((category) => {
        category.items.forEach((item) => {
          const itemMatchesQuery =
            matchesQuery(item.name, query) ||
            matchesQuery(item.description, query) ||
            matchesQuery(category.category, query) ||
            restaurantMatchesQuery;

          if (!itemMatchesQuery) return;
          if (vegOnly && !item.isVeg) return;
          if (ratedFourPlus && (item.rating || r.rating) < 4.0) return;
          if (bestsellerOnly && !item.bestseller) return;

          dishResults.push({
            ...item,
            categoryName: category.category,
            restaurant: r, // Preserve full restaurant object (including offer & offerCode) for CartContext
          });
        });
      });
    });

    if (sortBy === "rating") {
      restaurantResults = [...restaurantResults].sort((a, b) => b.rating - a.rating);
      dishResults = [...dishResults].sort(
        (a, b) => (b.rating || b.restaurant.rating) - (a.rating || a.restaurant.rating)
      );
    } else if (sortBy === "speed") {
      restaurantResults = [...restaurantResults].sort(
        (a, b) =>
          parseDeliveryMinutes(a.deliveryTime) - parseDeliveryMinutes(b.deliveryTime)
      );
      dishResults = [...dishResults].sort(
        (a, b) =>
          parseDeliveryMinutes(a.restaurant.deliveryTime) -
          parseDeliveryMinutes(b.restaurant.deliveryTime)
      );
    } else if (sortBy === "priceLtoH") {
      restaurantResults = [...restaurantResults].sort(
        (a, b) => a.costForTwo - b.costForTwo
      );
      dishResults = [...dishResults].sort((a, b) => a.price - b.price);
    } else if (sortBy === "priceHtoL") {
      restaurantResults = [...restaurantResults].sort(
        (a, b) => b.costForTwo - a.costForTwo
      );
      dishResults = [...dishResults].sort((a, b) => b.price - a.price);
    }

    return { matchedRestaurants: restaurantResults, matchedDishes: dishResults };
  }, [searchQuery, vegOnly, ratedFourPlus, fastDeliveryOnly, bestsellerOnly, sortBy]);

  const isSearching = searchQuery.trim().length > 0;
  const totalResults = matchedRestaurants.length + matchedDishes.length;
  const showRestaurants =
    (activeTab === "all" || activeTab === "restaurants") &&
    matchedRestaurants.length > 0;
  const showDishes =
    (activeTab === "all" || activeTab === "dishes") && matchedDishes.length > 0;

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header />

      <main
        className={`flex-grow max-w-[860px] w-full mx-auto px-4 pt-6 ${
          totalItemsCount > 0 ? "pb-32" : "pb-20"
        }`}
      >
        {/* Sticky Search Bar */}
        <div className="sticky top-[80px] bg-white/95 backdrop-blur-xs pt-2 pb-4 z-20 border-b border-gray-100">
          <div className="relative flex items-center">
            <button
              type="button"
              onClick={() => router.back()}
              aria-label="Go back"
              className="absolute left-3 p-1.5 rounded-full text-gray-500 hover:text-gray-800 hover:bg-gray-100 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>

            <input
              type="text"
              placeholder={`Search for restaurants and food in ${selectedCity}...`}
              value={searchQuery}
              onChange={(e) => updateQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              className="w-full pl-11 pr-12 py-3.5 bg-gray-50 border border-gray-200 rounded-2xl text-sm font-semibold text-gray-800 placeholder:text-gray-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#fc8019] focus:border-transparent transition-all shadow-2xs"
              autoFocus
            />

            {isSearching ? (
              <button
                type="button"
                onClick={() => updateQuery("")}
                aria-label="Clear search"
                className="absolute right-3.5 p-1.5 rounded-full bg-gray-200/80 hover:bg-gray-300 text-gray-600 transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            ) : (
              <Search className="absolute right-4 w-5 h-5 text-gray-400 pointer-events-none" />
            )}
          </div>

          {/* Tabs & Filter Strip when Searching */}
          {isSearching && (
            <div className="mt-4 flex flex-col gap-3">
              {/* Tabs */}
              <div className="flex items-center gap-2">
                {[
                  { id: "all", label: `All (${totalResults})` },
                  { id: "dishes", label: `Dishes (${matchedDishes.length})` },
                  {
                    id: "restaurants",
                    label: `Restaurants (${matchedRestaurants.length})`,
                  },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-4 py-2 rounded-xl text-xs font-extrabold tracking-wide transition-all cursor-pointer ${
                      activeTab === tab.id
                        ? "bg-[#282c3f] text-white shadow-xs"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Filter & Sort Pills */}
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                <div className="relative flex-shrink-0">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    aria-label="Sort search results"
                    className="appearance-none pl-3.5 pr-8 py-2 bg-white border border-gray-200 rounded-full text-xs font-bold text-gray-700 hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-[#fc8019] cursor-pointer"
                  >
                    <option value="relevance">Sort: Relevance</option>
                    <option value="rating">Rating: High to Low</option>
                    <option value="speed">Fastest Delivery</option>
                    <option value="priceLtoH">Price: Low to High</option>
                    <option value="priceHtoL">Price: High to Low</option>
                  </select>
                  <SlidersHorizontal className="w-3.5 h-3.5 text-gray-500 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>

                <FilterPill active={vegOnly} onClick={() => setVegOnly((v) => !v)}>
                  <span className="w-2.5 h-2.5 rounded-full bg-green-600 inline-block" />
                  Veg Only
                </FilterPill>

                <FilterPill
                  active={ratedFourPlus}
                  onClick={() => setRatedFourPlus((v) => !v)}
                >
                  Ratings 4.0+
                </FilterPill>

                <FilterPill
                  active={fastDeliveryOnly}
                  onClick={() => setFastDeliveryOnly((v) => !v)}
                >
                  Fast Delivery
                </FilterPill>

                {activeTab !== "restaurants" && (
                  <FilterPill
                    active={bestsellerOnly}
                    onClick={() => setBestsellerOnly((v) => !v)}
                  >
                    Bestseller
                  </FilterPill>
                )}

                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="flex items-center gap-1 px-3 py-2 text-xs font-bold text-gray-500 hover:text-gray-800 border border-dashed border-gray-300 rounded-full whitespace-nowrap cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    Reset
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Content Area */}
        {!isSearching ? (
          <div className="mt-8 flex flex-col gap-10">
            {/* Recent Searches */}
            {recentSearches.length > 0 && (
              <section className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold text-gray-500 uppercase tracking-wider">
                    Recent Searches
                  </span>
                  <button
                    type="button"
                    onClick={clearAllRecent}
                    className="text-xs font-bold text-[#fc8019] hover:text-[#e17013] cursor-pointer"
                  >
                    Clear All
                  </button>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {recentSearches.map((term) => (
                    <div
                      key={term}
                      onClick={() => handleSelectSuggestion(term)}
                      className="flex items-center gap-2 pl-3 pr-2 py-2 bg-gray-50 hover:bg-orange-50/40 border border-gray-200 hover:border-orange-200 rounded-xl text-xs font-bold text-gray-700 cursor-pointer transition-colors group"
                    >
                      <Clock className="w-3.5 h-3.5 text-gray-400 group-hover:text-[#fc8019]" />
                      <span>{term}</span>
                      <button
                        type="button"
                        onClick={(e) => removeRecentSearch(term, e)}
                        aria-label={`Remove ${term} from recent searches`}
                        className="p-0.5 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-200/70"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Popular Cuisines */}
            <section className="flex flex-col gap-4">
              <h2 className="text-base sm:text-lg font-black text-gray-800 tracking-tight">
                Popular Cuisines
              </h2>
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-y-6 gap-x-4">
                {foodCategories.map((category) => (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => handleSelectSuggestion(category.name)}
                    className="flex flex-col items-center gap-2 group cursor-pointer focus:outline-none"
                  >
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden border border-gray-100 group-hover:scale-105 group-hover:ring-2 group-hover:ring-[#fc8019] transition-all duration-200 shadow-xs">
                      <img
                        src={category.image}
                        alt={category.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span className="text-xs font-bold text-gray-600 group-hover:text-[#fc8019] transition-colors text-center leading-tight">
                      {category.name}
                    </span>
                  </button>
                ))}
              </div>
            </section>

            {/* Trending Searches */}
            <section className="flex flex-col gap-3">
              <span className="text-xs font-extrabold text-gray-500 uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#fc8019]" />
                Trending Near You
              </span>
              <div className="flex flex-wrap gap-2.5">
                {TRENDING_TAGS.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => handleSelectSuggestion(tag)}
                    className="px-4 py-2 border border-gray-200 hover:border-[#fc8019] rounded-full text-xs font-bold text-gray-600 hover:text-[#fc8019] hover:bg-orange-50/30 transition-all cursor-pointer"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </section>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="mt-6 flex flex-col gap-8"
            >
              {/* Matched Restaurants */}
              {showRestaurants && (
                <section className="flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold text-gray-400 uppercase tracking-wider">
                      Restaurants ({matchedRestaurants.length})
                    </span>
                    {activeTab === "all" && matchedRestaurants.length > 3 && (
                      <button
                        type="button"
                        onClick={() => setActiveTab("restaurants")}
                        className="text-xs font-bold text-[#fc8019] hover:underline cursor-pointer"
                      >
                        See all
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {(activeTab === "all"
                      ? matchedRestaurants.slice(0, 4)
                      : matchedRestaurants
                    ).map((restaurant) => (
                      <Link
                        key={restaurant.id}
                        href={`/restaurant/${restaurant.id}`}
                        onClick={() => saveRecentSearch(searchQuery)}
                        className="flex items-center gap-4 p-3.5 rounded-2xl border border-gray-100 bg-white hover:border-orange-200 hover:shadow-md transition-all group cursor-pointer"
                      >
                        <div className="relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 bg-gray-100">
                          <img
                            src={restaurant.image}
                            alt={restaurant.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          {restaurant.offer && (
                            <span className="absolute bottom-0 inset-x-0 bg-black/75 text-white text-[9px] font-black text-center py-0.5 px-1 truncate uppercase">
                              {restaurant.offer}
                            </span>
                          )}
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-1.5">
                            <h3 className="font-bold text-gray-800 text-sm group-hover:text-[#fc8019] transition-colors truncate">
                              {restaurant.name}
                            </h3>
                            {restaurant.isVeg && (
                              <span className="text-[9px] font-black text-green-700 bg-green-50 border border-green-200 px-1.5 py-0.5 rounded-md flex-shrink-0">
                                PURE VEG
                              </span>
                            )}
                          </div>

                          <div className="flex items-center gap-1.5 mt-1 text-xs font-bold text-gray-600">
                            <span className="flex items-center justify-center bg-green-600 text-white rounded-full p-0.5 w-4 h-4">
                              <Star className="w-2.5 h-2.5 fill-current" />
                            </span>
                            <span>{restaurant.rating}</span>
                            <span className="text-gray-300">•</span>
                            <span>{restaurant.deliveryTime}</span>
                            <span className="text-gray-300">•</span>
                            <span>₹{restaurant.costForTwo} for two</span>
                          </div>

                          <p className="text-xs text-gray-400 font-medium truncate mt-1">
                            {restaurant.cuisines.join(", ")}
                          </p>
                          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wide mt-0.5">
                            {restaurant.location} • {restaurant.distance}
                          </p>
                        </div>

                        <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-[#fc8019] group-hover:translate-x-0.5 transition-all flex-shrink-0" />
                      </Link>
                    ))}
                  </div>
                </section>
              )}

              {/* Matched Dishes */}
              {showDishes && (
                <section className="flex flex-col gap-3">
                  <span className="text-xs font-extrabold text-gray-400 uppercase tracking-wider">
                    Dishes ({matchedDishes.length})
                  </span>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {matchedDishes.map((dish) => {
                      const qty = getItemQuantity(dish.id);
                      return (
                        <div
                          key={dish.id}
                          className="bg-white rounded-2xl border border-gray-100 p-4 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between gap-3"
                        >
                          {/* Restaurant Strip */}
                          <Link
                            href={`/restaurant/${dish.restaurant.id}`}
                            onClick={() => saveRecentSearch(searchQuery)}
                            className="flex items-center justify-between pb-2.5 border-b border-dashed border-gray-100 group"
                          >
                            <div className="min-w-0">
                              <p className="text-xs font-extrabold text-gray-700 group-hover:text-[#fc8019] transition-colors truncate">
                                By {dish.restaurant.name}
                              </p>
                              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-gray-400 mt-0.5">
                                <Star className="w-3 h-3 fill-green-600 text-green-600" />
                                <span className="text-gray-600 font-bold">
                                  {dish.restaurant.rating}
                                </span>
                                <span>•</span>
                                <span>{dish.restaurant.deliveryTime}</span>
                                {dish.restaurant.offer && (
                                  <>
                                    <span>•</span>
                                    <span className="text-[#fc8019] font-bold flex items-center gap-0.5 truncate">
                                      <Tag className="w-2.5 h-2.5" />
                                      {dish.restaurant.offerCode}
                                    </span>
                                  </>
                                )}
                              </div>
                            </div>
                            <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-[#fc8019] group-hover:translate-x-0.5 transition-all flex-shrink-0" />
                          </Link>

                          {/* Dish Body */}
                          <div className="flex justify-between items-start gap-3">
                            <div className="flex-1 min-w-0 flex flex-col gap-1">
                              <div className="flex items-center gap-2">
                                <VegIndicator isVeg={dish.isVeg} />
                                {dish.bestseller && (
                                  <span className="text-[10px] text-amber-600 font-black uppercase tracking-wide">
                                    ★ Bestseller
                                  </span>
                                )}
                              </div>

                              <h4 className="font-bold text-gray-800 text-sm leading-snug">
                                {dish.name}
                              </h4>

                              <div className="flex items-center gap-2">
                                <span className="text-sm font-extrabold text-gray-800">
                                  ₹{dish.price}
                                </span>
                                {dish.rating && (
                                  <span className="text-[11px] font-bold text-green-700 bg-green-50 px-1.5 py-0.5 rounded-md flex items-center gap-0.5">
                                    <Star className="w-2.5 h-2.5 fill-current" />
                                    {dish.rating}
                                  </span>
                                )}
                              </div>

                              {dish.description && (
                                <p className="text-[11px] text-gray-400 font-medium leading-relaxed line-clamp-2 mt-0.5">
                                  {dish.description}
                                </p>
                              )}
                            </div>

                            {/* Dish Image & Add Button */}
                            <div className="relative flex-shrink-0 pb-3">
                              {dish.image ? (
                                <img
                                  src={dish.image}
                                  alt={dish.name}
                                  className="w-[104px] h-[86px] object-cover rounded-xl shadow-xs bg-gray-50"
                                  loading="lazy"
                                />
                              ) : (
                                <div className="w-[104px] h-[86px] bg-gray-50 border border-dashed border-gray-200 rounded-xl flex items-center justify-center text-[10px] text-gray-400 font-bold">
                                  No Image
                                </div>
                              )}

                              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 z-10">
                                {qty > 0 ? (
                                  <div className="flex items-center justify-between w-[86px] h-[30px] bg-white border border-[#fc8019] rounded-lg shadow-md font-bold text-[#fc8019] overflow-hidden text-xs">
                                    <button
                                      type="button"
                                      onClick={() => removeFromCart(dish.id)}
                                      aria-label={`Remove one ${dish.name}`}
                                      className="px-2 py-1 hover:bg-orange-50 cursor-pointer"
                                    >
                                      <Minus className="w-3 h-3" />
                                    </button>
                                    <span className="font-extrabold">{qty}</span>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        saveRecentSearch(searchQuery);
                                        addToCart(dish, dish.restaurant);
                                      }}
                                      aria-label={`Add one more ${dish.name}`}
                                      className="px-2 py-1 hover:bg-orange-50 cursor-pointer"
                                    >
                                      <Plus className="w-3 h-3" />
                                    </button>
                                  </div>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      saveRecentSearch(searchQuery);
                                      addToCart(dish, dish.restaurant);
                                    }}
                                    className="flex items-center justify-center w-[86px] h-[30px] bg-white border border-gray-200 text-green-600 font-extrabold rounded-lg shadow-md hover:shadow-lg transition-all text-xs tracking-wide uppercase active:scale-95 cursor-pointer hover:border-green-400"
                                  >
                                    Add
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              )}

              {/* Empty State */}
              {!showRestaurants && !showDishes && (
                <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
                  <div className="w-16 h-16 rounded-full bg-orange-50 text-[#fc8019] flex items-center justify-center mb-4">
                    <Search className="w-7 h-7" />
                  </div>
                  <h3 className="text-base font-extrabold text-gray-800">
                    No {activeTab === "all" ? "restaurants or dishes" : activeTab} found for &ldquo;{searchQuery}&rdquo;
                  </h3>
                  <p className="text-gray-400 text-xs mt-1.5 max-w-sm leading-relaxed font-medium">
                    {hasActiveFilters
                      ? "Try clearing your active filters or switching tabs to see more results."
                      : "Try checking your spelling or search for popular items like Biryani, Pizza, or Paneer."}
                  </p>
                  <div className="flex items-center gap-3 mt-5">
                    {hasActiveFilters && (
                      <button
                        type="button"
                        onClick={resetFilters}
                        className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold rounded-xl transition-colors cursor-pointer"
                      >
                        Reset Filters
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        resetFilters();
                        setActiveTab("all");
                        updateQuery("");
                      }}
                      className="px-4 py-2 bg-[#fc8019] hover:bg-[#e17013] text-white text-xs font-bold rounded-xl transition-colors cursor-pointer"
                    >
                      Browse Popular Cuisines
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        )}
      </main>

      {/* Floating Bottom Cart Bar */}
      {totalItemsCount > 0 && (
        <div className="fixed bottom-0 left-0 right-0 z-40 bg-green-600 text-white shadow-2xl p-4 flex items-center justify-between max-w-[860px] mx-auto sm:rounded-t-2xl">
          <div className="flex items-center gap-3">
            <div className="bg-green-700 p-2 rounded-xl">
              <ShoppingBag className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="font-extrabold text-sm leading-none">
                {totalItemsCount} {totalItemsCount === 1 ? "Item" : "Items"} Added
              </p>
              <p className="text-xs text-white/85 font-bold mt-1">
                {cartRestaurant?.name ? `From ${cartRestaurant.name} | ` : ""}₹{cartTotal}
              </p>
            </div>
          </div>
          <Link
            href="/cart"
            className="flex items-center gap-1 bg-white text-green-700 px-5 py-2.5 rounded-xl font-black text-xs sm:text-sm uppercase tracking-wider hover:bg-green-50 shadow-xs active:scale-[0.98] transition-all"
          >
            View Cart
          </Link>
        </div>
      )}

      <Footer />
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="flex flex-col min-h-screen bg-white">
          <Header />
          <main className="flex-grow max-w-[860px] w-full mx-auto px-4 py-8">
            <div className="h-12 bg-gray-100 rounded-2xl animate-pulse" />
          </main>
          <Footer />
        </div>
      }
    >
      <SearchPageContent />
    </Suspense>
  );
}
