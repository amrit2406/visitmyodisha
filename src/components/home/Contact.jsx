import React, { useState } from "react";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaComments, FaPaperPlane, FaClock, FaWhatsapp, FaUser, FaGlobe } from "react-icons/fa";
import { motion } from "framer-motion";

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

export default function ContactUsSection() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState({ name: false, email: false, message: false });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFocus = (field) => {
    setFocused({ ...focused, [field]: true });
  };

  const handleBlur = (field) => {
    if (!formData[field]) setFocused({ ...focused, [field]: false });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section className="relative py-20 px-6 sm:px-10 lg:px-20 bg-gradient-to-br from-gray-50 to-white overflow-hidden">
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

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 bg-white shadow-md backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium text-gray-800 mb-6 border border-gray-200">
            <FaComments className="w-4 h-4 text-[#00A1E8]" />
            Contact Us
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Get in <span className="text-[#ED1C24]">Touch</span>
          </h2>
          
          <div className="h-1.5 w-20 bg-[#EABF1D] mx-auto mt-6 rounded-full"></div>
          
          <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto">
            Our Odisha travel experts are ready to help you plan your perfect journey. 
            Reach out to us with your questions or custom tour requests.
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left: Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex flex-col justify-center space-y-10 order-2 lg:order-1"
          >
            <div className="space-y-6 md:space-y-8">
              <h3 className="text-3xl font-bold text-gray-900">
                Connect with Our <span className="text-[#00A1E8]">Odisha Experts</span>
              </h3>
              
              <p className="text-gray-600 leading-relaxed text-lg">
                We're passionate about Odisha and dedicated to creating unforgettable travel experiences. 
                Let us help you discover the soul of this beautiful state.
              </p>
              
              <div className="space-y-6 mt-8">
                {/* Office Address */}
                <motion.div 
                  className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 transition-all duration-300 hover:shadow-xl"
                  whileHover={{ y: -5 }}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-full bg-[#EABF1D]/10 flex items-center justify-center flex-shrink-0">
                      <FaMapMarkerAlt className="text-2xl text-[#EABF1D]" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-xl text-gray-900">Our Office</h4>
                      <p className="text-gray-600 mt-2">
                        Bhubaneswar, Odisha 
                      </p>
                    </div>
                  </div>
                </motion.div>
                
                {/* Phone Numbers */}
                <motion.div 
                  className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 transition-all duration-300 hover:shadow-xl"
                  whileHover={{ y: -5 }}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-full bg-[#00A1E8]/10 flex items-center justify-center flex-shrink-0">
                      <FaPhoneAlt className="text-2xl text-[#00A1E8]" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-xl text-gray-900">Call Us</h4>
                      <a href="tel:+911234567890" className="text-gray-700 mt-2 hover:text-[#00A1E8] transition-colors block">
                        +91 123456789
                      </a>
                      {/* <a href="tel:+918456840041" className="text-gray-700 mt-1 hover:text-[#00A1E8] transition-colors block">
                        +91 8456840041
                      </a> */}
                      <div className="flex items-center text-gray-500 text-sm mt-2">
                        <FaClock className="mr-2 text-[#EABF1D]" />
                        <span>Mon-Sat: 9am-7pm</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
                
                {/* Email */}
                <motion.div 
                  className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 transition-all duration-300 hover:shadow-xl"
                  whileHover={{ y: -5 }}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-full bg-[#ED1C24]/10 flex items-center justify-center flex-shrink-0">
                      <FaEnvelope className="text-2xl text-[#ED1C24]" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-xl text-gray-900">Email Us</h4>
                      <a href="mailto:info@visitmyodisha.com" className="text-gray-700 mt-2 hover:text-[#ED1C24] transition-colors block">
                        info@visitmyodisha.com
                      </a>
                      <div className="text-gray-500 text-sm mt-2">
                        Response within 24 hours
                      </div>
                    </div>
                  </div>
                </motion.div>
                
                {/* WhatsApp */}
                <motion.div 
                  className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 transition-all duration-300 hover:shadow-xl"
                  whileHover={{ y: -5 }}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                      <FaWhatsapp className="text-2xl text-green-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-xl text-gray-900">WhatsApp</h4>
                      <a href="https://wa.me/911234567890" className="text-gray-700 mt-2 hover:text-green-600 transition-colors block">
                        +91 1234567890
                      </a>
                      <div className="text-gray-500 text-sm mt-2">
                        Available 24/7 for quick queries
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
          
          {/* Right: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            viewport={{ once: true }}
            className="relative p-8 md:p-10 rounded-3xl shadow-xl order-1 lg:order-2 bg-white border border-gray-100"
          >
            <div className="absolute -top-3 -right-3 w-24 h-24 bg-[#00A1E8]/10 rounded-full blur-xl"></div>
            <div className="absolute -bottom-3 -left-3 w-20 h-20 bg-[#EABF1D]/10 rounded-full blur-xl"></div>
            
            <form onSubmit={handleSubmit} className="relative z-10 flex flex-col gap-8">
              <h3 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
                Send Us a <span className="text-[#00A1E8]">Message</span>
              </h3>
              
              <p className="text-gray-600">
                Fill out the form below and our Odisha travel experts will get back to you within 24 hours.
              </p>
              
              {submitted && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-green-100 text-green-800 p-4 rounded-lg text-center font-semibold flex items-center justify-center gap-2 border border-green-200"
                >
                  <FaPaperPlane className="text-green-600" />
                  <span>Thank you! Your message has been received.</span>
                </motion.div>
              )}
              
              <div className="space-y-6">
                {/* Name Field */}
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <FaUser className="text-gray-400" />
                  </div>
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-200 focus:border-[#00A1E8] focus:ring-2 focus:ring-[#00A1E8]/20 outline-none transition-all duration-300 bg-gray-50 focus:bg-white"
                  />
                </div>
                
                {/* Email Field */}
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <FaEnvelope className="text-gray-400" />
                  </div>
                  <input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-200 focus:border-[#00A1E8] focus:ring-2 focus:ring-[#00A1E8]/20 outline-none transition-all duration-300 bg-gray-50 focus:bg-white"
                  />
                </div>
                
                {/* Message Field */}
                <div className="relative">
                  <div className="absolute top-4 left-4 pointer-events-none">
                    <FaComments className="text-gray-400" />
                  </div>
                  <textarea
                    name="message"
                    placeholder="Tell us about your Odisha travel plans or questions..."
                    required
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-200 focus:border-[#00A1E8] focus:ring-2 focus:ring-[#00A1E8]/20 outline-none transition-all duration-300 resize-none bg-gray-50 focus:bg-white"
                  />
                </div>
              </div>
              
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-gradient-to-r from-[#00A1E8] to-[#0080C6] text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2"
              >
                <span>Send Message</span>
                <FaPaperPlane />
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}