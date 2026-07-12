"use client";

import React from "react";
import Link from "next/link";

export default function Footer() {
  const companyLinks = ["About", "Careers", "Team", "Swiggy One", "Swiggy Instamart", "Swiggy Genie"];
  const contactLinks = ["Help & Support", "Partner with us", "Ride with us"];
  const deliverCities = ["Bangalore", "Mumbai", "Delhi", "Hyderabad", "Pune", "Chennai", "Kolkata", "Noida"];

  return (
    <footer className="w-full bg-[#02060c] text-white/60 py-16 px-4 border-t border-gray-900 mt-auto">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
        {/* Col 1 */}
        <div className="flex flex-col gap-4">
          <Link href="/" className="flex items-center gap-2 group w-fit">
            <svg 
              className="w-8 h-8 text-[#fc8019] fill-current group-hover:rotate-6 transition-transform" 
              viewBox="0 0 512 512"
            >
              <path d="M448 96c0-35.3-28.7-64-64-64H128C92.7 32 64 60.7 64 96v320c0 35.3 28.7 64 64 64h256c35.3 0 64-28.7 64-64V96zM176 160h160c8.8 0 16 7.2 16 16s-7.2 16-16 16H176c-8.8 0-16-7.2-16-16s7.2-16 16-16zm160 128H176c-8.8 0-16-7.2-16-16s7.2-16 16-16h160c8.8 0 16 7.2 16 16s-7.2 16-16 16zm0 96H176c-8.8 0-16-7.2-16-16s7.2-16 16-16h160c8.8 0 16 7.2 16 16s-7.2 16-16 16zM256 128c-35.3 0-64 28.7-64 64s28.7 64 64 64 64-28.7 64-64-28.7-64-64-64zm0 96c-17.7 0-32-14.3-32-32s14.3-32 32-32 32 14.3 32 32-14.3 32-32 32z" className="text-orange-500" />
            </svg>
            <span className="text-xl font-black text-white tracking-tight">swiggy</span>
          </Link>
          <p className="text-xs text-white/40 leading-relaxed font-semibold">
            © 2026 Bundl Technologies Pvt. Ltd
          </p>
          <p className="text-xs leading-relaxed max-w-[200px]">
            This is a premium, developer-crafted Swiggy Clone website built using Next.js.
          </p>
        </div>

        {/* Col 2 */}
        <div className="flex flex-col gap-3">
          <span className="text-white font-bold text-sm uppercase tracking-wider">Company</span>
          <div className="flex flex-col gap-2.5 text-sm">
            {companyLinks.map((link) => (
              <Link key={link} href="#" className="hover:text-white transition-colors">
                {link}
              </Link>
            ))}
          </div>
        </div>

        {/* Col 3 */}
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <span className="text-white font-bold text-sm uppercase tracking-wider">Contact Us</span>
            <div className="flex flex-col gap-2.5 text-sm">
              {contactLinks.map((link) => (
                <Link key={link} href="#" className="hover:text-white transition-colors">
                  {link}
                </Link>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <span className="text-white font-bold text-sm uppercase tracking-wider">Legal</span>
            <div className="flex flex-col gap-2.5 text-sm">
              {["Terms & Conditions", "Cookie Policy", "Privacy Policy"].map((link) => (
                <Link key={link} href="#" className="hover:text-white transition-colors">
                  {link}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Col 4 */}
        <div className="flex flex-col gap-3">
          <span className="text-white font-bold text-sm uppercase tracking-wider">We Deliver To</span>
          <div className="grid grid-cols-2 gap-x-2 gap-y-2.5 text-sm">
            {deliverCities.map((city) => (
              <Link key={city} href="#" className="hover:text-white transition-colors">
                {city}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
