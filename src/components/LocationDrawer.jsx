"use client";

import React, { useState } from "react";
import { useLocation } from "@/context/LocationContext";
import { cities } from "@/data/mockData";
import { X, MapPin, Search } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function LocationDrawer() {
  const { showLocationDrawer, setShowLocationDrawer, selectedCity, changeLocation } = useLocation();
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCities = cities.filter((city) =>
    city.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <AnimatePresence>
      {showLocationDrawer && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowLocationDrawer(false)}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs cursor-pointer"
          />

          {/* Drawer container */}
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 left-0 z-50 w-full max-w-md bg-white shadow-2xl flex flex-col h-full"
          >
            {/* Header */}
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <button
                onClick={() => setShowLocationDrawer(false)}
                className="p-1 rounded-full hover:bg-gray-100 transition-colors text-gray-500 hover:text-gray-800"
              >
                <X className="w-6 h-6" />
              </button>
              <h2 className="text-lg font-bold text-gray-800 flex-1 ml-4">Select Location</h2>
            </div>

            {/* Content */}
            <div className="p-6 flex-1 overflow-y-auto custom-scrollbar flex flex-col gap-6">
              {/* Search bar */}
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search for area, street name..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#fc8019] focus:border-transparent transition-all text-sm font-medium"
                />
              </div>

              {/* Popular Cities list */}
              <div className="flex flex-col gap-3">
                <span className="text-xs font-bold text-gray-400 tracking-wider uppercase">
                  Popular Cities
                </span>
                <div className="flex flex-col border border-gray-100 rounded-xl overflow-hidden divide-y divide-gray-100">
                  {filteredCities.map((city) => {
                    const isSelected = city === selectedCity;
                    return (
                      <button
                        key={city}
                        onClick={() => changeLocation(city)}
                        className={`flex items-center gap-4 px-5 py-4 w-full text-left transition-colors ${
                          isSelected
                            ? "bg-orange-50/50 text-[#fc8019]"
                            : "hover:bg-gray-50 text-gray-700"
                        }`}
                      >
                        <MapPin className={`w-5 h-5 ${isSelected ? "text-[#fc8019]" : "text-gray-400"}`} />
                        <span className="font-semibold text-sm">{city}</span>
                        {isSelected && (
                          <span className="ml-auto text-xs bg-orange-100 text-[#fc8019] px-2 py-0.5 rounded-full font-bold">
                            Current
                          </span>
                        )}
                      </button>
                    );
                  })}
                  {filteredCities.length === 0 && (
                    <div className="p-6 text-center text-gray-400 text-sm">
                      No cities found matching your search.
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
