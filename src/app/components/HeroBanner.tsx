"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const HeroBanner = () => {
  const [currentImage, setCurrentImage] = useState(0);
  const [email, setEmail] = useState("");

  const images = ["/banner-1.png", "/banner-2.png"];

  // Auto-slide effect
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 2000);

    return () => clearInterval(interval);
  }, [images.length]);

  // Handle navigation arrows
  const prevSlide = () => {
    setCurrentImage((prev) => (prev - 1 + images.length) % images.length);
  };

  const nextSlide = () => {
    setCurrentImage((prev) => (prev + 1) % images.length);
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Email submitted:", email);
    setEmail("");
  };

  return (
    <div className="relative w-full h-[500px] overflow-hidden">
      {/* Background Image */}
      <Image
        src={images[currentImage]}
        alt={`Banner ${currentImage + 1}`}
        fill
        className="object-cover transition-opacity duration-500"
        priority
      />

      {/* Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-3 rounded-full"
      >
        <FaChevronLeft size={20} />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-3 rounded-full"
      >
        <FaChevronRight size={20} />
      </button>

      {/* Content Overlay */}
      <div className="absolute inset-0 bg-opacity-80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
          <div className="flex flex-col justify-center h-full max-w-2xl">
            <h1 className="text-6xl font-bold text-gray-800 mb-4 leading-tight">
              Fresh Vegetables
            </h1>
            <h2 className="text-6xl font-bold text-gray-800 mb-8 leading-tight">
              Big discount
            </h2>
            <p className="text-xl text-gray-600 mb-12">
              Save up to 50% off on your first order
            </p>

            {/* Email Subscription */}
            <form
              onSubmit={handleEmailSubmit}
              className="flex items-center max-w-md mb-12"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="flex-1 px-6 py-4 rounded-l-full border-0 focus:outline-none text-gray-700 bg-white"
                required
              />
              <button
                type="submit"
                className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-r-full font-semibold transition-colors"
              >
                Subscribe
              </button>
            </form>

            {/* Slide Indicators */}
            <div className="flex items-center space-x-3">
              {images.map((_, index) => (
                <div
                  key={index}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentImage ? "bg-green-500" : "bg-green-200"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroBanner;
