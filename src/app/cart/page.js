"use client";

import React, { useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useCart } from "@/context/CartContext";
import { useLocation } from "@/context/LocationContext";
import { 
  ShoppingBag, 
  MapPin, 
  CreditCard, 
  Ticket, 
  Plus, 
  Minus, 
  CheckCircle2, 
  ChevronRight,
  Sparkles
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function CartPage() {
  const router = useRouter();
  const { cartItems, cartRestaurant, updateQuantity, clearCart, cartTotal, totalItemsCount } = useCart();
  const { selectedCity, selectedAddress, setShowLocationDrawer } = useLocation();

  // Coupon state
  const [couponCode, setCouponCode] = useState("");
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [couponError, setCouponError] = useState("");
  const [appliedCouponName, setAppliedCouponName] = useState("");

  // Payment state
  const [paymentMethod, setPaymentMethod] = useState("card"); // card, cod, upi
  const [orderProcessing, setOrderProcessing] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [activeStep, setActiveStep] = useState(0); // 0: Order Confirmed, 1: Prep, 2: Dispatched, 3: Delivered

  // Pricing calculations
  const deliveryFee = totalItemsCount > 0 ? 39 : 0;
  const platformFee = totalItemsCount > 0 ? 5 : 0;
  const gstCharges = totalItemsCount > 0 ? Math.round(cartTotal * 0.05) : 0; // 5% GST

  const handleApplyCoupon = () => {
    setCouponError("");
    const code = couponCode.trim().toUpperCase();
    if (!code) return;

    // Check if the restaurant supports the offer code
    const validCodes = ["WELCOME50", "TRYNEW", "STEALDEAL", "ANDHRASPECIAL", "WELCOME", "PARTY", "SUBWAY50", "FREEDEL"];
    
    if (cartRestaurant && cartRestaurant.offerCode === code) {
      applyCouponLogic(code);
    } else if (validCodes.includes(code)) {
      applyCouponLogic(code);
    } else {
      setCouponError("Invalid coupon code for this restaurant");
    }
  };

  const applyCouponLogic = (code) => {
    let discount = 0;
    if (code === "WELCOME50" || code === "WELCOME") {
      discount = Math.min(Math.round(cartTotal * 0.5), 100); // 50% up to 100
    } else if (code === "TRYNEW" || code === "PARTY") {
      discount = Math.min(Math.round(cartTotal * 0.2), 80); // 20% up to 80
    } else if (code === "STEALDEAL" || code === "SUBWAY50") {
      discount = Math.min(Math.round(cartTotal * 0.4), 80); // 40% up to 80
    } else if (code === "ANDHRASPECIAL") {
      discount = cartTotal >= 399 ? 100 : 0;
      if (discount === 0) {
        setCouponError("Min order value for this coupon is ₹399");
        return;
      }
    } else {
      discount = 30; // default flat 30
    }
    setAppliedDiscount(discount);
    setAppliedCouponName(code);
    setCouponError("");
  };

  const handleRemoveCoupon = () => {
    setAppliedDiscount(0);
    setAppliedCouponName("");
    setCouponCode("");
  };

  // Re-calculate coupon discount if cart total changes
  useEffect(() => {
    if (appliedCouponName) {
      applyCouponLogic(appliedCouponName);
    }
  }, [cartTotal]);

  const totalPayable = cartTotal + deliveryFee + platformFee + gstCharges - appliedDiscount;

  const handlePlaceOrder = () => {
    setOrderProcessing(true);
    // Simulate order placement steps
    setTimeout(() => {
      setOrderProcessing(false);
      setOrderPlaced(true);
      clearCart();
    }, 2000);
  };

  // Simulate order tracking updates
  useEffect(() => {
    if (orderPlaced && activeStep < 3) {
      const timer = setInterval(() => {
        setActiveStep((prev) => {
          if (prev >= 3) {
            clearInterval(timer);
            return 3;
          }
          return prev + 1;
        });
      }, 4000);
      return () => clearInterval(timer);
    }
  }, [orderPlaced, activeStep]);

  if (orderPlaced) {
    return (
      <div className="flex flex-col min-h-screen bg-gray-50">
        <Header />
        <main className="flex-grow max-w-[600px] w-full mx-auto px-4 py-16 flex flex-col items-center">
          <div className="bg-white rounded-3xl p-8 shadow-xl w-full text-center flex flex-col items-center gap-6 border border-gray-100">
            <div className="bg-green-100 p-4 rounded-full text-green-600 animate-bounce">
              <CheckCircle2 className="w-16 h-16" />
            </div>
            <div>
              <h2 className="text-2xl font-black text-gray-800 tracking-tight">Order Placed Successfully!</h2>
              <p className="text-gray-500 text-sm font-semibold mt-1">Thank you for ordering from {cartRestaurant?.name || "Swiggy"}.</p>
            </div>

            {/* Tracking progress */}
            <div className="w-full flex flex-col gap-6 bg-gray-50 p-6 rounded-2xl border border-gray-100 text-left my-4">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Live Order Status</span>
              
              <div className="flex flex-col gap-6">
                {[
                  { title: "Order Confirmed", desc: "We have received your order request." },
                  { title: "Food Preparing", desc: "Chef is wrapping up your delicious meal." },
                  { title: "Out for Delivery", desc: "Delivery partner is on the way to your door." },
                  { title: "Delivered", desc: "Enjoy your fresh and delicious meal!" }
                ].map((step, idx) => {
                  const isDone = idx <= activeStep;
                  const isCurrent = idx === activeStep;
                  return (
                    <div key={idx} className="flex gap-4 items-start relative">
                      {/* Left line connection */}
                      {idx < 3 && (
                        <div className={`absolute left-2.5 top-6 w-0.5 h-10 -ml-[1px] ${idx < activeStep ? "bg-green-500" : "bg-gray-200"}`} />
                      )}
                      
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 z-10 ${
                        isDone 
                          ? "bg-green-500 border-green-500 text-white" 
                          : "bg-white border-gray-300 text-gray-300"
                      }`}>
                        {isDone && <span className="text-[10px]">✓</span>}
                      </div>
                      
                      <div>
                        <p className={`font-bold text-sm leading-none ${isCurrent ? "text-green-600" : isDone ? "text-gray-700" : "text-gray-400"}`}>
                          {step.title}
                        </p>
                        <p className="text-xs text-gray-400 font-medium mt-1 leading-relaxed">{step.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <button
              onClick={() => router.push("/")}
              className="w-full bg-[#fc8019] text-white py-3.5 rounded-xl font-bold hover:bg-[#e17013] transition-colors shadow-md shadow-orange-500/10 active:scale-[0.98]"
            >
              Order Something Else
            </button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (totalItemsCount === 0) {
    return (
      <div className="flex flex-col min-h-screen bg-white">
        <Header />
        <main className="flex-grow flex flex-col items-center justify-center py-20 px-4 text-center">
          <div className="w-[200px] h-[200px] bg-orange-50/50 rounded-full flex items-center justify-center text-orange-500/10 mb-8 border border-orange-100/50 animate-pulse">
            <ShoppingBag className="w-24 h-24 text-[#fc8019]" />
          </div>
          <h2 className="text-2xl font-black text-gray-800 tracking-tight">Your cart is empty</h2>
          <p className="text-gray-400 text-sm max-w-xs mt-2 font-semibold leading-relaxed">
            You can go back to the home page to explore delicious cuisines from top-rated restaurants.
          </p>
          <button
            onClick={() => router.push("/")}
            className="mt-8 bg-[#fc8019] text-white px-8 py-3 rounded-xl font-extrabold text-sm tracking-wider uppercase hover:bg-[#e17013] transition-colors shadow-md shadow-orange-500/10 active:scale-95 cursor-pointer"
          >
            See Restaurants Near You
          </button>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Header />

      <main className="flex-grow max-w-[1200px] w-full mx-auto px-4 py-8 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Columns - Delivery Address & Payment Method */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            
            {/* Delivery Address Box */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
              <div className="flex justify-between items-start gap-4 mb-4">
                <div className="flex items-center gap-3">
                  <div className="bg-orange-100 text-[#fc8019] p-2.5 rounded-xl">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-gray-800">Delivery Address</h2>
                    <p className="text-xs font-semibold text-gray-400 mt-0.5">Where should we deliver your food?</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowLocationDrawer(true)}
                  className="text-[#fc8019] hover:text-[#e17013] text-sm font-bold border-b border-[#fc8019] pb-0.5"
                >
                  CHANGE
                </button>
              </div>

              <div className="bg-gray-50 border border-gray-100 rounded-2xl p-4 flex flex-col gap-1">
                <p className="font-bold text-sm text-gray-800">Selected Location ({selectedCity})</p>
                <p className="text-xs text-gray-500 leading-relaxed font-semibold">{selectedAddress}</p>
              </div>
            </div>

            {/* Payment Method Box */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-orange-100 text-[#fc8019] p-2.5 rounded-xl">
                  <CreditCard className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-gray-800">Choose Payment Method</h2>
                  <p className="text-xs font-semibold text-gray-400 mt-0.5">Select a secure payment channel to place order</p>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                {[
                  { id: "card", title: "Credit / Debit Card", desc: "Pay securely with Visa, Mastercard, or RuPay." },
                  { id: "upi", title: "UPI (Paytm, PhonePe, GPay)", desc: "Instant transfer using your preferred UPI app." },
                  { id: "cod", title: "Cash on Delivery (COD)", desc: "Pay in cash or digital scan upon delivery." }
                ].map((item) => {
                  const isChecked = paymentMethod === item.id;
                  return (
                    <label
                      key={item.id}
                      onClick={() => setPaymentMethod(item.id)}
                      className={`flex gap-4 p-4 border rounded-2xl cursor-pointer transition-all ${
                        isChecked
                          ? "border-[#fc8019] bg-orange-50/20"
                          : "border-gray-100 hover:bg-gray-50"
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        value={item.id}
                        checked={isChecked}
                        readOnly
                        className="accent-[#fc8019] mt-0.5"
                      />
                      <div>
                        <p className="font-bold text-sm text-gray-800 leading-none">{item.title}</p>
                        <p className="text-xs text-gray-400 font-medium mt-1 leading-relaxed">{item.desc}</p>
                      </div>
                    </label>
                  );
                })}
              </div>

              {/* Secure pay button */}
              <div className="mt-8 border-t border-gray-100 pt-6">
                <button
                  onClick={handlePlaceOrder}
                  disabled={orderProcessing}
                  className="w-full bg-green-600 text-white py-4 rounded-2xl font-black text-sm tracking-wider uppercase hover:bg-green-700 transition-colors shadow-md shadow-green-500/10 active:scale-[0.98] disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {orderProcessing ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Processing Payment...</span>
                    </>
                  ) : (
                    <span>PLACE ORDER (₹{totalPayable})</span>
                  )}
                </button>
              </div>
            </div>

          </div>

          {/* Right Column - Cart Summary */}
          <div className="flex flex-col gap-6">
            
            {/* Restaurant Detail & Menu Items */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
              {/* Restaurant info card */}
              <div className="bg-gray-50 px-6 py-5 border-b border-gray-100 flex items-center gap-3">
                <img 
                  src={cartRestaurant?.image} 
                  alt={cartRestaurant?.name} 
                  className="w-12 h-12 object-cover rounded-xl shadow-xs"
                />
                <div>
                  <h3 className="font-bold text-gray-800 text-sm leading-tight">{cartRestaurant?.name}</h3>
                  <p className="text-xs text-gray-400 font-bold uppercase mt-0.5">{cartRestaurant?.location}</p>
                </div>
              </div>

              {/* Items List */}
              <div className="px-6 py-4 divide-y divide-gray-100 flex flex-col max-h-[300px] overflow-y-auto custom-scrollbar">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex justify-between items-center py-3.5 gap-4">
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                      <div className={`w-3.5 h-3.5 border rounded-xs flex items-center justify-center flex-shrink-0 ${item.isVeg ? "border-green-600" : "border-red-600"}`}>
                        <div className={`w-1.5 h-1.5 rounded-full ${item.isVeg ? "bg-green-600" : "bg-red-600"}`} />
                      </div>
                      <span className="text-xs font-bold text-gray-700 truncate leading-none">{item.name}</span>
                    </div>

                    {/* Quantity controls */}
                    <div className="flex items-center gap-2.5 bg-gray-100 rounded-lg p-1">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-1 hover:bg-white rounded-md transition-colors text-gray-500 hover:text-gray-800"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-xs font-bold text-gray-800 w-4 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-1 hover:bg-white rounded-md transition-colors text-gray-500 hover:text-gray-800"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <span className="text-xs font-bold text-gray-700">₹{item.price * item.quantity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Coupon Code Section */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center gap-2 text-gray-800 font-bold mb-4">
                <Ticket className="w-5 h-5 text-orange-500" />
                <span className="text-sm">Apply Coupon Code</span>
              </div>

              {appliedCouponName ? (
                <div className="bg-green-50 border border-green-100 rounded-2xl p-4 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-green-700">
                    <Sparkles className="w-4 h-4 text-green-600 animate-spin" />
                    <div>
                      <p className="font-extrabold text-xs">COUPON APPLIED: {appliedCouponName}</p>
                      <p className="text-[10px] text-green-600/80 font-bold mt-0.5">Saved ₹{appliedDiscount} on this order!</p>
                    </div>
                  </div>
                  <button
                    onClick={handleRemoveCoupon}
                    className="text-xs font-bold text-red-500 hover:text-red-700"
                  >
                    REMOVE
                  </button>
                </div>
              ) : (
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Enter Coupon (e.g. WELCOME50)"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-xs font-bold focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#fc8019]"
                  />
                  <button
                    onClick={handleApplyCoupon}
                    className="bg-[#fc8019] text-white px-4 py-2 rounded-xl text-xs font-extrabold hover:bg-[#e17013]"
                  >
                    APPLY
                  </button>
                </div>
              )}
              {couponError && (
                <p className="text-red-500 text-[10px] font-bold mt-2 pl-1">⚠️ {couponError}</p>
              )}
              {/* Show restaurant coupon hint */}
              {!appliedCouponName && cartRestaurant?.offer && (
                <p className="text-gray-400 text-[10px] font-semibold mt-3 pl-1 leading-normal">
                  💡 Hint: This restaurant offers <span className="font-bold text-[#fc8019]">{cartRestaurant.offer}</span>. Try entering <span className="font-bold text-gray-600">{cartRestaurant.offerCode}</span>!
                </p>
              )}
            </div>

            {/* Bill Details Box */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex flex-col gap-4 text-sm font-semibold text-gray-500">
              <h3 className="text-gray-800 font-bold border-b border-gray-100 pb-3 text-sm">Bill Details</h3>
              
              <div className="flex justify-between items-center">
                <span>Item Total</span>
                <span className="text-gray-700 font-bold">₹{cartTotal}</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Delivery Fee</span>
                <span className="text-gray-700 font-bold">₹{deliveryFee}</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Platform Fee</span>
                <span className="text-gray-700 font-bold">₹{platformFee}</span>
              </div>
              <div className="flex justify-between items-center">
                <span>GST & Restaurant Charges</span>
                <span className="text-gray-700 font-bold">₹{gstCharges}</span>
              </div>
              {appliedDiscount > 0 && (
                <div className="flex justify-between items-center text-green-600">
                  <span>Coupon Discount ({appliedCouponName})</span>
                  <span className="font-bold">-₹{appliedDiscount}</span>
                </div>
              )}

              <div className="border-t border-gray-100 pt-4 flex justify-between items-center text-gray-800 font-extrabold text-base">
                <span>TO PAY</span>
                <span className="text-green-600">₹{totalPayable}</span>
              </div>
            </div>

          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
