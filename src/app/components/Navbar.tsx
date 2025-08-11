"use client";

import React from "react";
import { IoGrid, IoFlame, IoHeadset, IoMenu } from "react-icons/io5";

interface NavItem {
  label: string;
  href: string;
}

const Navbar = () => {
  const navItems: NavItem[] = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Shop", href: "/shop" },
    { label: "Vendors", href: "/vendors" },
    { label: "Mega Menu", href: "/mega-menu" },
    { label: "Blogs", href: "/blogs" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <nav className="border bg-white border-b border-gray-200 shadow-sm">
      <div className=" mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          {/* Browse Categories Button */}
          <div className="flex items-center space-x-4 gap-10">
            <button className="bg-green-800 hover:bg-green-600 text-white px-6 py-3 rounded-lg flex items-center space-x-2 transition-colors">
              <IoGrid className="w-5 h-5" />
              <span className="font-medium">Browse All Categories</span>
            </button>
            <div className="flex items-center text-green-800">
              <IoFlame className="w-5 h-5" />
              <a href="/deals" className="font-medium text-gray-700">
                Hot Deals
              </a>
            </div>

            {/* Hot Deals */}

            {/* Navigation Items */}
            <div className="hidden md:flex items-center space-x-8 gap-5">
              {navItems.map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  className="text-gray-700 hover:text-green-600 font-medium transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          {/* Support Center */}
          <div className="flex items-center space-x-3">
            <IoHeadset className="w-7 h-7 text-green-700" />
            <div>
              <div className="text-green-700 font-bold text-lg">017XXXXXXX</div>
              <div className="text-gray-500 text-sm">24/7 Support Center</div>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button className="text-gray-700 hover:text-green-600">
              <IoMenu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
