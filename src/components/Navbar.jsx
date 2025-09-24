import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Menu,
  X,
  Facebook,
  Instagram,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  // { name: "Tours & Packages", href: "/tours" },
  { name: "Destination", href: "/destination" },
  { name: "Gallery", href: "/gallery" },
  { name: "Blogs", href: "/blog" },
  { name: "Contact", href: "/contact" },
  {
    name: "Book Now",
    href: "/booking",
    style:
      "bg-[#00A1E8] text-white px-6 py-2 rounded-full font-semibold shadow-md hover:bg-[#008ac2] transition",
  },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      {/* 🔹 Topbar */}
      <div className="hidden md:block w-full bg-[#00A1E8] text-white text-sm py-2 px-6 fixed top-0 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          {/* Left: Contact Info */}
          <div className="flex flex-wrap gap-6 items-center">
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4" />
              <span>info@visitmyodisha.com</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4" />
              <span>+91 1234567890</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              <span>Bhubaneswar, Odisha </span>
            </div>
          </div>

          {/* Right: Social Media */}
          <div className="flex gap-4">
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gray-200 transition"
            >
              <Facebook className="w-5 h-5" />
            </a>
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gray-200 transition"
            >
              <Instagram className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>

      {/* 🔹 Main Navbar */}
      <nav className="fixed w-full z-40 bg-white shadow-md mt-0 md:mt-8">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center h-22">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <img
              src={logo}
              alt="Eastern India Travels Logo"
              className="w-52 h-16 object-contain"
            />
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8 items-center">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className={
                  link.style
                    ? link.style
                    : "text-gray-700 font-medium hover:text-[#00A1E8] transition"
                }
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden focus:outline-none"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              <X className="text-black text-3xl" />
            ) : (
              <Menu className="text-black text-3xl" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-white shadow-xl py-6 px-6 rounded-b-lg"
          >
            <div className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className={
                    link.style
                      ? link.style + " w-fit"
                      : "text-gray-800 font-medium hover:text-[#00A1E8] transition"
                  }
                  onClick={() => setMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </nav>

      {/* Spacer to prevent content overlap */}
      <div className="md:h-28 h-20"></div>
    </>
  );
}
