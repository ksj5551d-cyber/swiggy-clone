"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

const LocationContext = createContext();

export function LocationProvider({ children }) {
  const [selectedCity, setSelectedCity] = useState("Bangalore");
  const [selectedAddress, setSelectedAddress] = useState("Koramangala 4th Block, Bengaluru, Karnataka");
  const [showLocationDrawer, setShowLocationDrawer] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    const savedCity = localStorage.getItem("swiggy_city");
    const savedAddress = localStorage.getItem("swiggy_address");
    if (savedCity) setSelectedCity(savedCity);
    if (savedAddress) setSelectedAddress(savedAddress);
  }, []);

  const changeLocation = (city, address) => {
    setSelectedCity(city);
    const mockAddresses = {
      "Bangalore": "Koramangala 4th Block, Bengaluru, Karnataka",
      "Mumbai": "Bandra West, Link Road, Mumbai, Maharashtra",
      "Delhi NCR": "Connaught Place, Block E, New Delhi, Delhi",
      "Hyderabad": "Jubilee Hills, Road No. 36, Hyderabad, Telangana",
      "Pune": "Koregaon Park, Lane 6, Pune, Maharashtra",
      "Chennai": "Adyar, Gandhi Nagar, Chennai, Tamil Nadu",
      "Kolkata": "Salt Lake Sector 5, Kolkata, West Bengal",
      "Ahmedabad": "C G Road, Navrangpura, Ahmedabad, Gujarat"
    };

    const finalAddress = address || mockAddresses[city] || `${city}, India`;
    setSelectedAddress(finalAddress);
    localStorage.setItem("swiggy_city", city);
    localStorage.setItem("swiggy_address", finalAddress);
    setShowLocationDrawer(false);
  };

  return (
    <LocationContext.Provider
      value={{
        selectedCity,
        selectedAddress,
        showLocationDrawer,
        setShowLocationDrawer,
        changeLocation
      }}
    >
      {children}
    </LocationContext.Provider>
  );
}

export function useLocation() {
  const context = useContext(LocationContext);
  if (!context) {
    throw new Error("useLocation must be used within a LocationProvider");
  }
  return context;
}
