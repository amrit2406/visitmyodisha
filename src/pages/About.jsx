import React from "react";
import {
  FaCrown,
  FaMapMarkerAlt,
  FaAward,
  FaLeaf,
  FaUsers,
  FaHeart,
  FaGlobeAsia,
  FaHandshake
} from "react-icons/fa";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import WhyChooseUs from "../components/home/Why";
import TravelGuides from "../components/home/TravelGuides";
import Faq2 from "../components/home/Faq 2";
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

export default function AboutPage() {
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
            <FaHeart className="w-4 h-4 text-[#ED1C24]" />
            ESTABLISHED 2010
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6"
          >
            About <span className="text-[#00A1E8]">VisitMyOdisha</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed"
          >
            Crafting unforgettable journeys through the heart of incredible Odisha, 
            blending authentic experiences with luxury and personalized care.
          </motion.p>
          
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: "100px", opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="h-1.5 bg-[#EABF1D] rounded-full mx-auto mt-8"
          ></motion.div>
        </div>
      </section>

      {/* Our Story & Stats */}
      <section className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
          className="relative"
        >
          <div className="absolute -top-6 -left-6 w-24 h-24 bg-[#EABF1D]/20 rounded-lg transform rotate-12 z-0"></div>
          <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[#00A1E8]/20 rounded-lg transform -rotate-12 z-0"></div>
          <img
            src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
            alt="Odisha landscape with temples"
            className="rounded-2xl shadow-xl object-cover w-full h-80 md:h-96 border-4 border-white relative z-10"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
          <div className="h-1.5 w-20 bg-[#00A1E8] rounded-full mb-8"></div>
          <p className="text-gray-600 text-lg mb-6 leading-relaxed">
            Founded over a decade ago in Bhubaneswar, VisitMyOdisha grew from a deep passion 
            for sharing the incredible beauty and rich heritage of our home state. Our team 
            consists of local experts who love to reveal hidden gems, vibrant tribal cultures, 
            ancient temples, and pristine natural landscapes that make Odisha truly special.
          </p>

          <div className="grid grid-cols-3 gap-6 mt-12">
            <motion.div 
              className="text-center p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition-all"
              whileHover={{ y: -5 }}
            >
              <span className="text-3xl font-bold text-[#00A1E8] block">12+</span>
              <span className="block text-gray-600 text-sm mt-1">Years Experience</span>
            </motion.div>
            <motion.div 
              className="text-center p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition-all"
              whileHover={{ y: -5 }}
            >
              <span className="text-3xl font-bold text-[#EABF1D] block">2500+</span>
              <span className="block text-gray-600 text-sm mt-1">Happy Travelers</span>
            </motion.div>
            <motion.div 
              className="text-center p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition-all"
              whileHover={{ y: -5 }}
            >
              <FaAward className="text-[#ED1C24] text-2xl mx-auto mb-2" />
              <span className="block text-gray-600 text-sm">Award Winning</span>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Mission & Vision */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="grid md:grid-cols-2 gap-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100 transform transition-all duration-300 hover:-translate-y-2"
          >
            <div className="w-16 h-16 rounded-full bg-[#00A1E8]/10 flex items-center justify-center mb-6">
              <FaCrown className="text-[#00A1E8] text-2xl" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
            <p className="text-gray-600 leading-relaxed">
              To create memorable, authentic, and responsible travel experiences that 
              connect visitors with the vibrant soul and rich heritage of Odisha.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100 transform transition-all duration-300 hover:-translate-y-2"
          >
            <div className="w-16 h-16 rounded-full bg-[#EABF1D]/10 flex items-center justify-center mb-6">
              <FaMapMarkerAlt className="text-[#EABF1D] text-2xl" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
            <p className="text-gray-600 leading-relaxed">
              To be the leading curator of Odisha travel experiences, inspiring discovery 
              and deep appreciation for our state's cultural treasures and natural beauty.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values Section */}
      <section className="max-w-7xl mx-auto px-6 py-20 mb-10 bg-gradient-to-r from-[#00A1E8]/5 to-[#EABF1D]/5 rounded-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Values</h2>
          <div className="h-1.5 w-20 bg-[#ED1C24] rounded-full mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: <FaLeaf className="text-3xl" />, title: "Sustainable Tourism", color: "text-[#EABF1D]" },
            { icon: <FaUsers className="text-3xl" />, title: "Community Focus", color: "text-[#00A1E8]" },
            { icon: <FaGlobeAsia className="text-3xl" />, title: "Authentic Experiences", color: "text-[#ED1C24]" },
            { icon: <FaHandshake className="text-3xl" />, title: "Trust & Reliability", color: "text-[#00A1E8]" }
          ].map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl shadow-md p-6 text-center transform transition-all duration-300 hover:shadow-xl"
            >
              <div className={`w-16 h-16 rounded-full ${value.color.replace('text', 'bg')}/10 flex items-center justify-center mb-4 mx-auto`}>
                {value.icon}
              </div>
              <h3 className={`text-lg font-semibold ${value.color} mb-2`}>{value.title}</h3>
              <p className="text-gray-600 text-sm">
                {value.title === "Sustainable Tourism" && "We prioritize eco-friendly practices and minimize environmental impact"}
                {value.title === "Community Focus" && "Supporting local communities and preserving cultural heritage"}
                {value.title === "Authentic Experiences" && "Genuine interactions and immersive cultural experiences"}
                {value.title === "Trust & Reliability" && "Building lasting relationships based on trust and quality service"}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why Choose Us Components */}
      <WhyChooseUs />
      <TravelGuides />
      <Faq2 />

      {/* CTA Section */}
      <section className="max-w-4xl mx-auto px-6 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-[#00A1E8] to-[#0080C6] rounded-2xl shadow-xl p-10 md:p-16 text-white"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Explore Incredible Odisha?
          </h2>
          <p className="text-lg md:text-xl font-light mb-8 max-w-2xl mx-auto">
            Join thousands of happy travelers who've discovered the magic of Odisha with our expertly crafted journeys.
          </p>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link
              to="/contact"
              className="inline-block bg-white text-[#00A1E8] px-8 py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all"
            >
              Plan Your Odisha Adventure
            </Link>
          </motion.div>
        </motion.div>
      </section>

      <WhatsAppFloatingButton />
    </main>
  );
}