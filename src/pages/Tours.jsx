import React from "react";
import { motion } from "framer-motion";
import { FaMapMarkerAlt, FaCalendarAlt, FaUserFriends, FaRupeeSign, FaStar, FaCheck, FaArrowRight, FaLeaf, FaUsers, FaShieldAlt, FaMagic, FaPlaneDeparture } from "react-icons/fa";
import PopularTours from "../components/home/PopularTours";
import PopularTours2 from "../components/home/PopularTours2";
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

const whyTravelWithUs = [
  {
    icon: <FaUsers className="text-[#00A1E8] text-xl" />,
    title: "Local Expert Guides",
    description: "Knowledgeable local guides who bring destinations to life with authentic insights."
  },
  {
    icon: <FaLeaf className="text-[#ED1C24] text-xl" />,
    title: "Meticulously Curated",
    description: "Thoughtfully designed itineraries that balance adventure, culture, and relaxation."
  },
  {
    icon: <FaShieldAlt className="text-[#EABF1D] text-xl" />,
    title: "24/7 Traveler Support",
    description: "Round-the-clock assistance to ensure your journey is safe and seamless."
  },
  {
    icon: <FaMagic className="text-[#00A1E8] text-xl" />,
    title: "Customizable Experiences",
    description: "Tailor-made journeys that match your interests, pace, and preferences."
  }
];

export default function ToursPage() {
  return (
    <main className="bg-white min-h-screen relative overflow-hidden">
      {/* Page Hero */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-gray-50 to-white overflow-hidden">
        {/* Decorative elements */}
        <FloatingShape 
          color="bg-[#ED1C24]/20" 
          size="w-32 h-32" 
          top="10%" 
          left="5%" 
          delay={0.2} 
          rotation={45} 
        />
        <FloatingShape 
          color="bg-[#EABF1D]/20" 
          size="w-24 h-24" 
          top="15%" 
          right="10%" 
          delay={0.4} 
          rotation={-30} 
        />
        <FloatingShape 
          color="bg-[#00A1E8]/20" 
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
            FEATURED TOURS
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6"
          >
            Our <span className="text-[#00A1E8]">Featured Tours & Packages</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed"
          >
            Explore handpicked journeys across Eastern India, each designed for unforgettable experiences filled with adventure, discovery, and comfort.
          </motion.p>
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: "100px", opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="h-1.5 bg-[#EABF1D] rounded-full mx-auto mt-8"
          ></motion.div>
        </div>
      </section>

      <PopularTours showHeading={false}/>
      <PopularTours2 />

      {/* Why Travel With Us */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="inline-block bg-white shadow-md backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium text-gray-800 mb-6 border border-gray-200"
          >
            <FaPlaneDeparture className="inline-block mr-2 text-[#00A1E8]" />
            WHY CHOOSE US
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
          >
            Why Travel With VisitMyOdisha?
          </motion.h2>
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            whileInView={{ width: "80px", opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="w-20 h-1.5 bg-[#ED1C24] rounded-full mx-auto"
          ></motion.div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-100px" }}
            className="order-2 lg:order-1"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {whyTravelWithUs.map((item, index) => (
                <motion.div 
                  key={index} 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true, margin: "-50px" }}
                  whileHover={{ scale: 1.05, boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)" }}
                  className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"
                >
                  <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mb-4">
                    {item.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-100px" }}
            className="order-1 lg:order-2 flex justify-center"
          >
            <div className="relative">
              <div className="absolute top-0 left-0 w-32 h-32 bg-[#EABF1D] rounded-full filter blur-xl opacity-20 transform -translate-x-1/2 -translate-y-1/2 z-0"></div>
              <div className="absolute bottom-0 right-0 w-40 h-40 bg-[#00A1E8] rounded-full filter blur-xl opacity-20 transform translate-x-1/2 translate-y-1/2 z-0"></div>
              <img
                src="https://images.unsplash.com/photo-1549488344-93c17a4d538f?auto=format&fit=crop&w=800&q=80"
                alt="Why Choose Us"
                className="w-full h-96 object-cover rounded-3xl shadow-2xl relative z-10 border-4 border-white"
              />
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="absolute -bottom-4 right-8 bg-[#ED1C24] text-white text-sm font-bold px-4 py-2 rounded-lg shadow-lg"
              >
                Your Adventure Awaits
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
      <WhatsAppFloatingButton />
    </main>
  );
}