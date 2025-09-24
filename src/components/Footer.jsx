import React, { useState } from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaWhatsapp,
  FaPaperPlane
} from "react-icons/fa";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Footer() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    number: "",
    arrival: "",
    departure: "",
    adults: "",
    children: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const phoneNumber = "919337124745";
    const message = encodeURIComponent(
      `Booking Request from VisitMyOdisha:
Name: ${form.name}
Email: ${form.email}
Phone: ${form.number}
Arrival: ${form.arrival}
Departure: ${form.departure}
Adults: ${form.adults}
Children: ${form.children}
Message: ${form.message}`
    );

    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    const whatsappUrl = isMobile
      ? `whatsapp://send?phone=${phoneNumber}&text=${message}`
      : `https://web.whatsapp.com/send?phone=${phoneNumber}&text=${message}`;

    window.open(whatsappUrl, "_blank");
    
    // Reset form
    setForm({
      name: "",
      email: "",
      number: "",
      arrival: "",
      departure: "",
      adults: "",
      children: "",
      message: "",
    });
  };

  return (
    <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-16 px-6 sm:px-10 lg:px-20 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-[#00A1E8] opacity-10 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-[#EABF1D] opacity-10 blur-3xl"></div>

      <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand Column */}
        <div className="space-y-6">
          <div>
            <h3 className="text-2xl font-bold mb-4">
              <span className="text-[#ED1C24]">Visit</span>
              <span className="text-[#EABF1D]">My</span>
              <span className="text-[#00A1E8]">Odisha</span>
            </h3>
            <p className="text-gray-400 mb-6">
              Creating unforgettable journeys through the beautiful landscapes and rich heritage of Odisha.
            </p>
            <address className="space-y-4 not-italic text-gray-400">
              <div className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-[#EABF1D] text-lg mt-1" />
                <span>
                  Bhubaneswar, Odisha 
                </span>
              </div>
              <div className="flex items-center gap-3">
                <FaEnvelope className="text-[#00A1E8] text-lg" />
                <a href="mailto:info@visitmyodisha.com" className="hover:text-[#00A1E8] transition">
                  info@visitmyodisha.com
                </a>
              </div>
              <div className="flex items-center gap-3">
                <FaPhoneAlt className="text-[#ED1C24] text-lg" />
                <a href="tel:+919337124745" className="hover:text-[#00A1E8] transition">
                  +91 1234567890
                </a>
              </div>
            </address>
          </div>

        </div>

        {/* Quick Links Column */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-6 border-b border-[#00A1E8] pb-2">Quick Links</h4>
          <ul className="space-y-3 text-gray-400">
            {[
              { name: "Home", href: "/" },
              { name: "About", href: "/about" },
              { name: "Tours", href: "/tours" },
              { name: "Gallery", href: "/gallery" },
              { name: "Destinations", href: "/destination" },
              { name: "Testimonials", href: "/testimonials" },
              { name: "Contact", href: "/contact" },
            ].map((link) => (
              <li key={link.name}>
                <Link
                  to={link.href}
                  className="hover:text-[#EABF1D] transition-colors duration-300"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Odisha Tours Column */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-6 border-b border-[#EABF1D] pb-2">Odisha Tours</h4>
          <ul className="space-y-3 text-gray-400">
            {[
              "Devotional Tours",
              "Tribal Culture Tours",
              "Wildlife & Adventure",
              "Beach Holidays",
              "Heritage Tours",
              "Senior Citizen Tours",
              "Customized Packages"
            ].map((tour) => (
              <li key={tour}>
                <Link
                  to={`/tours/${tour.toLowerCase().replace(/\s+/g, '-')}`}
                  className="hover:text-[#00A1E8] transition-colors duration-300"
                >
                  {tour}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Odisha Tours Column */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-6 border-b border-[#ED1C24] pb-2">Socail Media</h4>
          
          <div className="flex gap-4">
            <motion.a
              href="https://www.facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              whileHover={{ scale: 1.1, y: -2 }}
              className="bg-[#00A1E8] p-3 rounded-full text-white hover:bg-[#0080C6] transition"
            >
              <FaFacebookF className="text-lg" />
            </motion.a>
            <motion.a
              href="https://www.instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              whileHover={{ scale: 1.1, y: -2 }}
              className="bg-[#EABF1D] p-3 rounded-full text-white hover:bg-[#D4AF37] transition"
            >
              <FaInstagram className="text-lg" />
            </motion.a>
            <motion.a
              href="https://wa.me/911234567890"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              whileHover={{ scale: 1.1, y: -2 }}
              className="bg-green-500 p-3 rounded-full text-white hover:bg-green-600 transition"
            >
              <FaWhatsapp className="text-lg" />
            </motion.a>
          </div>
        </div>

      </div>

      {/* Bottom Copyright */}
      <div className="mt-12 pt-6 border-t border-gray-700 text-gray-400 text-center">
        <p>
          &copy; {new Date().getFullYear()} VisitMyOdisha. All rights reserved.
        </p>
        <p className="mt-2 text-sm">
          Crafted with ❤️ for Odisha tourism
        </p>
      </div>
    </footer>
  );
}