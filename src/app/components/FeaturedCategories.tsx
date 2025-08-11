"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import categories from "../data/category_data.json"; // Import JSON

type Category = {
  title: string;
  items: string;
  img: string;
  bg: string;
};

const FeaturedCategories = () => {
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const cardWidth = 176;
    const scrollAmount = cardWidth * 2;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <section className="relative mx-auto px-4 py-6">
      {/* Header + Arrows */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-3xl font-extrabold text-slate-800">
          Featured Categories
        </h2>
        <div className="flex gap-2">
          <button
            aria-label="Scroll left"
            onClick={() => scroll("left")}
            className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center hover:shadow-md"
          >
            <FaChevronLeft />
          </button>
          <button
            aria-label="Scroll right"
            onClick={() => scroll("right")}
            className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center hover:shadow-md"
          >
            <FaChevronRight />
          </button>
        </div>
      </div>

      {/* Scrollable row without scrollbar */}
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-hidden py-2 -mx-1 px-1"
        role="list"
      >
        {categories.map((cat: Category, idx: number) => (
          <article
            role="listitem"
            key={idx}
            className={`min-w-[120px] md:min-w-[180px] h-50 flex-shrink-0 rounded-2xl p-4 ${cat.bg} shadow-sm hover:shadow-lg transition cursor-pointer`}
          >
            <div className="w-full flex flex-col items-center">
              <div className="relative w-20 h-20 md:w-24 md:h-24 mb-3">
                <Image
                  src={cat.img}
                  alt={cat.title}
                  fill
                  className="object-contain"
                  priority={idx < 3}
                />
              </div>
              <h3 className="text-center text-md md:text-lg font-semibold text-slate-800">
                {cat.title}
              </h3>
              <p className="text-center text-sm text-slate-500 mt-1">
                {cat.items}
              </p>
            </div>
          </article>
        ))}
      </div>

      <Image
        src="/dummy_banner.png"
        className="w-full h-full"
        alt="banner"
        width={300}
        height={300}
      />
    </section>
  );
};

export default FeaturedCategories;
