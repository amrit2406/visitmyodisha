import React, { useState } from "react";
import {
  FaUser,
  FaCalendarAlt,
  FaUserFriends,
  FaPhoneAlt,
  FaEnvelope,
  FaInfoCircle,
  FaPaperPlane,
  FaCheckCircle,
  FaWhatsapp,
  FaTicketAlt,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import WhatsAppFloatingButton from "../components/WhatsAppFloatButton";

// Floating decorative elements
const FloatingShape = ({ color, size, top, left, right, bottom, delay, rotation }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0, rotate: 0 }}
    animate={{ opacity: 0.3, scale: 1, rotate: rotation }}
    transition={{ duration: 1.5, delay, repeat: Infinity, repeatType: "reverse", repeatDelay: 2 }}
    className={`absolute ${color} ${size} rounded-full`}
    style={{ top, left, right, bottom }}
  />
);

export default function BookingPage() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    tour: "",
    start: "",
    travelers: 1,
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Build WhatsApp message
    const message = `Hello VisitMyOdisha,%0A
*New Booking Request*%0A
------------------------%0A
👤 Name: ${form.name}%0A
📞 Phone: ${form.phone}%0A
📧 Email: ${form.email}%0A
🗺️ Tour: ${form.tour}%0A
📅 Start Date: ${form.start}%0A
👥 Travelers: ${form.travelers}%0A
📝 Message: ${form.message || "N/A"}`;

    // WhatsApp number in international format (no +, no spaces)
    const whatsappNumber = "919337124745"; // +91 9337124745

    // Redirect to WhatsApp
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, "_blank");

    // Reset form
    setForm({
      name: "",
      phone: "",
      email: "",
      tour: "",
      start: "",
      travelers: 1,
      message: "",
    });
  };

  return (
    <main className="bg-white min-h-screen relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-gray-50 to-white overflow-hidden">
        {/* Background decorative elements */}
        <FloatingShape 
          color="bg-[#EABF1D]/20" 
          size="w-32 h-32" 
          top="10%" 
          left="5%" 
          delay={0.2} 
          rotation={45} 
        />
        <FloatingShape 
          color="bg-[#00A1E8]/20" 
          size="w-24 h-24" 
          top="15%" 
          right="10%" 
          delay={0.4} 
          rotation={-30} 
        />
        <FloatingShape 
          color="bg-[#ED1C24]/20" 
          size="w-28 h-28" 
          bottom="20%" 
          left="15%" 
          delay={0.6} 
          rotation={60} 
        />

        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 bg-white shadow-md backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium text-gray-800 mb-6 border border-gray-200"
          >
            <FaTicketAlt className="w-4 h-4 text-[#00A1E8]" />
            EASY ONLINE BOOKING
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6"
          >
            Plan Your <span className="text-[#00A1E8]">Odisha Adventure</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed"
          >
            Fill out the form below and let us craft the perfect, personalized journey for you.
          </motion.p>
          
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: "100px", opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="h-1.5 bg-[#EABF1D] rounded-full mx-auto mt-8"
          ></motion.div>
        </div>
      </section>

      {/* Booking Form Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Booking Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-100px" }}
            className="lg:col-span-2"
          >
            <div className="bg-white rounded-2xl shadow-lg p-8 md:p-10 border border-gray-100">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Book Your Adventure</h2>
              <p className="text-gray-600 mb-8">Fill in the details below to start your journey</p>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name + Phone */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                  <div className="flex flex-col">
                    <label className="text-sm font-medium text-gray-800 mb-2 flex items-center gap-1">
                      <FaUser className="text-[#00A1E8]" /> Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      className="w-full px-3 sm:px-4 py-3 rounded-lg border border-gray-300 focus:border-[#00A1E8] focus:ring-2 focus:ring-[#00A1E8]/20 outline-none bg-gray-50 text-sm sm:text-base"
                    />
                  </div>

                  <div className="flex flex-col">
                    <label className="text-sm font-medium text-gray-800 mb-2 flex items-center gap-1">
                      <FaPhoneAlt className="text-[#00A1E8]" /> Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={form.phone}
                      onChange={handleChange}
                      className="w-full px-3 sm:px-4 py-3 rounded-lg border border-gray-300 focus:border-[#00A1E8] focus:ring-2 focus:ring-[#00A1E8]/20 outline-none bg-gray-50 text-sm sm:text-base"
                    />
                  </div>
                </div>

                {/* Email + Tour */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                  <div className="flex flex-col">
                    <label className="text-sm font-medium text-gray-800 mb-2 flex items-center gap-1">
                      <FaEnvelope className="text-[#EABF1D]" /> Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      className="w-full px-3 sm:px-4 py-3 rounded-lg border border-gray-300 focus:border-[#EABF1D] focus:ring-2 focus:ring-[#EABF1D]/20 outline-none bg-gray-50 text-sm sm:text-base"
                    />
                  </div>

                  <div className="flex flex-col">
                    <label className="text-sm font-medium text-gray-800 mb-2 flex items-center gap-1">
                      <FaTicketAlt className="text-[#EABF1D]" /> Tour / Package
                    </label>
                    <input
                      type="text"
                      name="tour"
                      required
                      value={form.tour}
                      onChange={handleChange}
                      className="w-full px-3 sm:px-4 py-3 rounded-lg border border-gray-300 focus:border-[#EABF1D] focus:ring-2 focus:ring-[#EABF1D]/20 outline-none bg-gray-50 text-sm sm:text-base"
                    />
                  </div>
                </div>

                {/* Start Date + Travelers */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                  <div className="flex flex-col">
                    <label className="text-sm font-medium text-gray-800 mb-2 flex items-center gap-1">
                      <FaCalendarAlt className="text-[#ED1C24]" /> Start Date
                    </label>
                    <input
                      type="date"
                      name="start"
                      required
                      value={form.start}
                      onChange={handleChange}
                      className="w-full px-3 sm:px-4 py-3 rounded-lg border border-gray-300 focus:border-[#ED1C24] focus:ring-2 focus:ring-[#ED1C24]/20 outline-none bg-gray-50 text-sm sm:text-base"
                    />
                  </div>

                  <div className="flex flex-col">
                    <label className="text-sm font-medium text-gray-800 mb-2 flex items-center gap-1">
                      <FaUserFriends className="text-[#ED1C24]" /> Travelers
                    </label>
                    <input
                      type="number"
                      min="1"
                      name="travelers"
                      required
                      value={form.travelers}
                      onChange={handleChange}
                      className="w-full px-3 sm:px-4 py-3 rounded-lg border border-gray-300 focus:border-[#ED1C24] focus:ring-2 focus:ring-[#ED1C24]/20 outline-none bg-gray-50 text-sm sm:text-base"
                    />
                  </div>
                </div>

                {/* Message */}
                <div className="flex flex-col">
                  <label className="text-sm font-medium text-gray-800 mb-2">Additional Details</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    className="w-full px-3 sm:px-4 py-3 rounded-lg border border-gray-300 focus:border-gray-500 focus:ring-2 focus:ring-gray-300 outline-none resize-none bg-gray-50 text-sm sm:text-base"
                    rows="4"
                  />
                </div>

                {/* Submit Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full bg-gradient-to-r from-[#00A1E8] to-[#0080C6] text-white font-semibold py-3 sm:py-4 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 text-sm sm:text-base"
                >
                  <span>Send Booking Request</span>
                  <FaPaperPlane />
                </motion.button>
              </form>
            </div>
          </motion.div>

          {/* Booking Assistance/Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true, margin: "-100px" }}
            className="lg:col-span-1"
          >
            <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 h-full border border-gray-100">
              <div className="flex flex-col items-center text-center mb-6 sm:mb-8">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#EABF1D]/10 flex items-center justify-center mb-4">
                  <FaInfoCircle className="text-[#EABF1D] text-xl sm:text-2xl" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900">Need Assistance?</h3>
                <p className="text-gray-600 mt-2 text-sm sm:text-base">Our dedicated team is ready to help you!</p>
              </div>

              {/* Contact Options */}
              <div className="space-y-5 sm:space-y-6">
                {/* Call */}
                <div className="bg-gray-50 rounded-xl p-4 sm:p-5 shadow-sm">
                  <div className="flex items-center gap-3 mb-2 sm:mb-3">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#00A1E8]/10 flex items-center justify-center">
                      <FaPhoneAlt className="text-[#00A1E8] text-sm sm:text-base" />
                    </div>
                    <h4 className="font-bold text-gray-900 text-sm sm:text-base">Call Us</h4>
                  </div>
                  <p className="text-gray-900 font-medium text-sm sm:text-base">+91 9337124745</p>
                  <p className="text-gray-600 text-xs sm:text-sm mt-1">Mon-Sat: 9am-7pm IST</p>
                </div>

                {/* WhatsApp */}
                <div className="bg-gray-50 rounded-xl p-4 sm:p-5 shadow-sm">
                  <div className="flex items-center gap-3 mb-2 sm:mb-3">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#ED1C24]/10 flex items-center justify-center">
                      <FaWhatsapp className="text-[#ED1C24] text-sm sm:text-base" />
                    </div>
                    <h4 className="font-bold text-gray-900 text-sm sm:text-base">WhatsApp</h4>
                  </div>
                  <p className="text-gray-900 font-medium text-sm sm:text-base">+91 9337124745</p>
                  <p className="text-gray-600 text-xs sm:text-sm mt-1">Available 24/7 for quick replies</p>
                </div>

                {/* Email */}
                <div className="bg-gray-50 rounded-xl p-4 sm:p-5 shadow-sm">
                  <div className="flex items-center gap-3 mb-2 sm:mb-3">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#EABF1D]/10 flex items-center justify-center">
                      <FaEnvelope className="text-[#EABF1D] text-sm sm:text-base" />
                    </div>
                    <h4 className="font-bold text-gray-900 text-sm sm:text-base">Email Us</h4>
                  </div>
                  <p className="text-gray-900 font-medium text-sm sm:text-base break-words">
                    info@visitmoyodisha.com
                  </p>
                  <p className="text-gray-600 text-xs sm:text-sm mt-1">Response within 24 hours</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust & CTA Section */}
      <section className="max-w-4xl mx-auto px-6 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-[#EABF1D] to-[#ED1C24] rounded-2xl shadow-xl p-10 md:p-16 text-white"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Your Trusted Partner for Travel
          </h2>
          <p className="text-lg md:text-xl font-light mb-8 max-w-2xl mx-auto">
            We are committed to providing you with a safe, reliable, and authentic travel experience.
          </p>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link
              to="/about"
              className="inline-block bg-white text-[#ED1C24] px-8 py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all"
            >
              Learn More About Us
            </Link>
          </motion.div>
        </motion.div>
      </section>
      
      <WhatsAppFloatingButton />
    </main>
  );
}