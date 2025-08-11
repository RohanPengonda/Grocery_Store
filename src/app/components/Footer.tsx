"use client";

import React from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";
import Image from "next/image";

const Footer = () => {
  return (
    <footer className="bg-slate-700 text-slate-300 pt-10 pb-6">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Logo & About */}
        <div>
          <Image
            src="/nest.png"
            alt="Logo"
            width={150}
            height={40}
            className="mb-4"
          />
          <p className="text-sm leading-6">
            Your one-stop shop for fresh groceries, snacks, and daily
            essentials.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#" className="hover:text-white">
                Home
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white">
                Shop
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white">
                About Us
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white">
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Customer Service */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">
            Customer Service
          </h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#" className="hover:text-white">
                FAQ
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white">
                Shipping & Returns
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white">
                Terms & Conditions
              </a>
            </li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Follow Us</h3>
          <div className="flex gap-3">
            <a
              href="#"
              className="p-2 bg-slate-800 rounded-full hover:bg-slate-700"
            >
              <FaFacebookF />
            </a>
            <a
              href="#"
              className="p-2 bg-slate-800 rounded-full hover:bg-slate-700"
            >
              <FaTwitter />
            </a>
            <a
              href="#"
              className="p-2 bg-slate-800 rounded-full hover:bg-slate-700"
            >
              <FaInstagram />
            </a>
            <a
              href="#"
              className="p-2 bg-slate-800 rounded-full hover:bg-slate-700"
            >
              <FaLinkedinIn />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mt-8 border-t border-slate-700 pt-4 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} FreshMart. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
