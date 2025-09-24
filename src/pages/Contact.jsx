import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaPaperPlane,
  FaClock,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6"; // Using the new Twitter icon for a modern feel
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

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState({
    name: false,
    email: false,
    message: false,
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleFocus = (field) => setFocused({ ...focused, [field]: true });

  const handleBlur = (field) => {
    if (!form[field]) setFocused({ ...focused, [field]: false });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <main className="bg-white min-h-screen relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-gray-50 to-white overflow-hidden">
        {/* Decorative elements */}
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
            className="inline-block bg-white shadow-md backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium text-gray-800 mb-6 border border-gray-200"
          >
            GET IN TOUCH
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6"
          >
            Contact <span className="text-[#00A1E8]">VisitMyOdisha</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed"
          >
            Reach out for custom trips, inquiries, and support. Our team is here to make your journey seamless and memorable.
          </motion.p>
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: "100px", opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="h-1.5 bg-[#EABF1D] rounded-full mx-auto mt-8"
          ></motion.div>
        </div>
      </section>

      {/* Info + Form Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info Panel */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-8"
          >
            <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
              <h2 className="text-3xl font-bold text-gray-900 mb-8">
                Contact Information
              </h2>
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#EABF1D]/10 flex items-center justify-center flex-shrink-0">
                    <FaMapMarkerAlt className="text-[#EABF1D] text-xl" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg">
                      Our Location
                    </h3>
                    <p className="text-gray-600 mt-1">
                      Bhubaneswar, Odisha 
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#00A1E8]/10 flex items-center justify-center flex-shrink-0">
                    <FaPhoneAlt className="text-[#00A1E8] text-xl" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg">
                      Phone Number
                    </h3>
                    <p className="text-gray-600 mt-1">+91 1234567890</p>
                    {/* <p className="text-gray-600 mt-1">+91 8456840041</p> */}
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#ED1C24]/10 flex items-center justify-center flex-shrink-0">
                    <FaEnvelope className="text-[#ED1C24] text-xl" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg">
                      Email Address
                    </h3>
                    <p className="text-gray-600 mt-1">
                      info@visitmoyodisha.com
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-10 pt-8 border-t border-gray-100">
                <h3 className="font-bold text-gray-900 text-lg mb-4">
                  Follow Us
                </h3>
                <div className="flex gap-4">
                  <a
                    href="#"
                    className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-gray-700 hover:bg-[#00A1E8] hover:text-white transition-all duration-300 transform hover:scale-110"
                    aria-label="Facebook"
                  >
                    <FaFacebookF className="text-xl" />
                  </a>
                  <a
                    href="#"
                    className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-gray-700 hover:bg-[#EABF1D] hover:text-white transition-all duration-300 transform hover:scale-110"
                    aria-label="Instagram"
                  >
                    <FaInstagram className="text-xl" />
                  </a>
                  <a
                    href="#"
                    className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-gray-700 hover:bg-[#ED1C24] hover:text-white transition-all duration-300 transform hover:scale-110"
                    aria-label="Twitter"
                  >
                    <FaXTwitter className="text-xl" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-100px" }}
            className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Send Us a Message
            </h2>
            <p className="text-gray-600 mb-8">
              Have questions? We'd love to hear from you.
            </p>

            {submitted && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="bg-green-100 text-green-800 text-center font-semibold p-4 rounded-lg mb-6 flex items-center justify-center gap-2"
              >
                <FaPaperPlane />
                <span>Thank you! We'll be in touch soon.</span>
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="relative">
                <input
                  type="text"
                  name="name"
                  placeholder=" "
                  required
                  value={form.name}
                  onChange={handleChange}
                  onFocus={() => handleFocus("name")}
                  onBlur={() => handleBlur("name")}
                  className="w-full px-4 pt-6 pb-2 rounded-lg border border-gray-300 focus:border-[#00A1E8] focus:ring-2 focus:ring-[#00A1E8]/20 transition outline-none bg-gray-50 text-sm"
                />
                <label
                  className={`absolute left-4 transition-all duration-300 ${
                    focused.name || form.name ? "text-[#00A1E8] text-xs top-2" : "text-gray-500 top-4"
                  }`}
                >
                  Your Name
                </label>
              </div>

              <div className="relative">
                <input
                  type="email"
                  name="email"
                  placeholder=" "
                  required
                  value={form.email}
                  onChange={handleChange}
                  onFocus={() => handleFocus("email")}
                  onBlur={() => handleBlur("email")}
                  className="w-full px-4 pt-6 pb-2 rounded-lg border border-gray-300 focus:border-[#EABF1D] focus:ring-2 focus:ring-[#EABF1D]/20 transition outline-none bg-gray-50 text-sm"
                />
                <label
                  className={`absolute left-4 transition-all duration-300 ${
                    focused.email || form.email ? "text-[#EABF1D] text-xs top-2" : "text-gray-500 top-4"
                  }`}
                >
                  Your Email
                </label>
              </div>

              <div className="relative">
                <textarea
                  name="message"
                  placeholder=" "
                  required
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  onFocus={() => handleFocus("message")}
                  onBlur={() => handleBlur("message")}
                  className="w-full px-4 pt-6 pb-2 rounded-lg border border-gray-300 focus:border-[#ED1C24] focus:ring-2 focus:ring-[#ED1C24]/20 transition outline-none resize-none bg-gray-50 text-sm"
                />
                <label
                  className={`absolute left-4 transition-all duration-300 ${
                    focused.message || form.message ? "text-[#ED1C24] text-xs top-2" : "text-gray-500 top-4"
                  }`}
                >
                  Your Message
                </label>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full bg-gradient-to-r from-[#00A1E8] to-[#0080C6] text-white font-semibold py-4 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2"
              >
                <span>Send Message</span>
                <FaPaperPlane />
              </motion.button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Map Section */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Find Us on the Map
            </h2>
            <div className="h-1.5 w-20 bg-[#ED1C24] rounded-full mx-auto"></div>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-100px" }}
            className="rounded-xl overflow-hidden shadow-lg h-96"
          >
            {/* <iframe
              title="Office Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3742.6623667468694!2d85.84566357497477!3d20.27091928151479!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a1909e4a053c151%3A0xc3f9479e0f6f4d36!2sEastern%20India%20Travels!5e0!3m2!1sen!2sin!4v1719597792770!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe> */}
          </motion.div>
        </div>
      </section>
      
      <WhatsAppFloatingButton />
    </main>
  );
}