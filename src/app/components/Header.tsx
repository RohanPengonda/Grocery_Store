"use client";
import { useState } from "react";
import Image from "next/image";
import { TfiReload } from "react-icons/tfi";
import { FaRegHeart } from "react-icons/fa";
import { AiOutlineShoppingCart } from "react-icons/ai";
import { MdOutlineAccountCircle } from "react-icons/md";
import { IoIosArrowRoundForward } from "react-icons/io";

const Header = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Search query:", searchQuery);
    // Handle search functionality here
  };

  return (
    <header className="bg-white shadow-sm border-b border-gray-100 mb-5">
      <div className=" mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="flex items-center">
              <Image
                src="/nest.png"
                alt="logo.png"
                width={120}
                height={48}
                className="h-15 w-35"
              />
            </div>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-lg mx-8">
            <form onSubmit={handleSearch} className="relative">
              <input
                type="text"
                placeholder="Search for products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-12 px-4 py-2 pr-12 border-2 border-green-500 rounded-lg focus:outline-none focus:border-green-400 transition-colors"
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-green-800 hover:bg-green-600 text-white px-4 py-1.5 rounded-md transition-colors cursor-pointer"
              >
                Search
              </button>
            </form>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-6">
            {/* Become Vendor */}
            <button className="text-green-400 border border-gray-200 rounded p-2 hover:text-green-600 font-medium flex items-center space-x-1 transition-colors cursor-pointer">
              <span>Become Vendor</span>
              <IoIosArrowRoundForward className="w-5 h-5" />
            </button>

            {/* Action Icons */}
            <div className="flex items-center space-x-4">
              {/* Compare */}
              <div className="relative">
                <button className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 cursor-pointer">
                  <div className="relative">
                    <TfiReload className="w-6 h-6" />
                    <span className="absolute -top-4 -right-3 bg-green-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      0
                    </span>
                  </div>
                  <span className="font-medium">Compare</span>
                </button>
              </div>

              {/* Wishlist */}
              <div className="relative">
                <button className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors">
                  <div className="relative">
                    <FaRegHeart className="w-6 h-6" />
                    <span className="absolute -top-4 -right-3 bg-green-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      0
                    </span>
                  </div>
                  <span className="font-medium">Wishlist</span>
                </button>
              </div>

              {/* Cart */}
              <div className="relative">
                <button className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors">
                  <div className="relative">
                    <AiOutlineShoppingCart className="w-6 h-6" />
                    <span className="absolute -top-4 -right-3 bg-green-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      2
                    </span>
                  </div>
                  <span className="font-medium">Cart</span>
                </button>
              </div>

              {/* Account */}
              <div className="relative">
                <button className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors">
                  <MdOutlineAccountCircle className="w-6 h-6" />
                  <span className="font-medium">Account</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
