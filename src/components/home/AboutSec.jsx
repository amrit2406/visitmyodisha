import React from "react";
import { motion } from "framer-motion";
import { FaBuilding, FaPlane, FaSmile, FaMapMarkerAlt, FaHeart, FaAward } from "react-icons/fa";
import { useMediaQuery } from "react-responsive";

export default function AboutSection() {
  const isMobile = useMediaQuery({ maxWidth: 768 });

  // Floating decorative elements
  const FloatingShape = ({ color, size, top, left, right, bottom, delay, rotation }) => (
    <motion.div
      initial={{ opacity: 0, scale: 0, rotate: 0 }}
      animate={{ opacity: 1, scale: 1, rotate: rotation }}
      transition={{ duration: 1, delay }}
      className={`absolute ${color} ${size} rounded-full`}
      style={{ top, left, right, bottom }}
    />
  );

  return (
    <section className="relative bg-gradient-to-br from-gray-50 to-white py-20 px-6 sm:px-10 lg:px-20 overflow-hidden">
      {/* Background decorative elements */}
      <FloatingShape 
        color="bg-[#EABF1D]/20" 
        size="w-40 h-40" 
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
        size="w-32 h-32" 
        bottom="20%" 
        left="15%" 
        delay={0.6} 
        rotation={60} 
      />

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 items-center gap-16 lg:gap-24 relative z-10">
        
        {/* Left: Image & Decorative Elements */}
        <motion.div
          className="relative order-2 lg:order-1"
          initial={{ opacity: 0, x: isMobile ? 0 : -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div
            className="w-full h-96 md:h-[500px] overflow-hidden rounded-3xl shadow-2xl relative"
            whileHover={{ y: -5 }}
            transition={{ duration: 0.3 }}
          >
            <img 
              src="https://img.freepik.com/free-photo/travel-concept-with-baggage_23-2149153260.jpg?t=st=1758373344~exp=1758376944~hmac=a5adb21c69604793b508aa45f984f31f254b106382fd4db3a277234387b68aa7&w=1480" 
              alt="Beautiful Odisha landscape with temples and nature"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            
            {/* Image badge */}
            <motion.div 
              className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 bg-white rounded-xl shadow-lg px-6 py-3 flex items-center gap-2"
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <FaMapMarkerAlt className="text-[#00A1E8]" />
              <span className="font-semibold text-gray-800">Exploring Odisha Since 2010</span>
            </motion.div>
          </motion.div>
          
          {/* Decorative shapes */}
          <motion.div 
            className="absolute -top-6 -left-6 w-24 h-24 rounded-full bg-[#EABF1D] opacity-20 z-0"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ delay: 0.3 }}
          ></motion.div>
          <motion.div 
            className="absolute -bottom-6 -right-6 w-20 h-20 rounded-full bg-[#ED1C24] opacity-20 z-0"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ delay: 0.5 }}
          ></motion.div>
        </motion.div>

        {/* Right: Text Content */}
        <motion.div
          className="order-1 lg:order-2"
          initial={{ opacity: 0, x: isMobile ? 0 : 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <div className="mb-2">
            <span className="text-[#00A1E8] font-semibold tracking-wider uppercase text-sm">
              About VisitMyOdisha
            </span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-6">
            Crafting Unforgettable{" "}
            <span className="text-[#EABF1D]">Odisha</span> Journeys
          </h2>
          
          <motion.div
            className="h-1.5 w-20 bg-[#00A1E8] rounded-full mb-8"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.6 }}
          ></motion.div>
          
          <p className="text-lg text-gray-700 mb-6 leading-relaxed">
            With over a decade of experience, we are your premier choice for curated adventures across the mesmerizing landscapes of <span className="text-[#ED1C24] font-medium">Incredible Odisha</span>.
          </p>
          
          <p className="text-gray-600 mb-8 leading-relaxed">
            Our passion lies in revealing the soul of this beautiful state, from the pristine beaches of Puri to the ancient temples of Bhubaneswar, and the vibrant tribal cultures across the region. We promise not just a trip, but an <b className="text-[#EABF1D]">authentic, luxurious, and personalized</b> experience that will create cherished memories for a lifetime.
          </p>
          
          {/* Feature list */}
          <motion.div 
            className="grid gap-4 mb-10"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.1 }
              }
            }}
          >
            {[
              { icon: <FaHeart className="text-[#ED1C24]" />, text: "Passionate Local Guides" },
              { icon: <FaAward className="text-[#EABF1D]" />, text: "Award-Winning Experiences" },
              { icon: <FaMapMarkerAlt className="text-[#00A1E8]" />, text: "Off-the-Beaten-Path Destinations" }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                className="flex items-center gap-4"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
              >
                <div className="text-xl">{item.icon}</div>
                <span className="text-gray-700">{item.text}</span>
              </motion.div>
            ))}
          </motion.div>
          
          {/* Stats */}
          <motion.div
            className="grid grid-cols-2 md:grid-cols-3 gap-6 mt-12 pt-8 border-t border-gray-200"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.2 }
              }
            }}
          >
            {[
              { icon: <FaBuilding className="text-2xl" />, value: "12+", label: "Years Experience", color: "text-[#00A1E8]" },
              { icon: <FaPlane className="text-2xl" />, value: "2500+", label: "Happy Travelers", color: "text-[#EABF1D]" },
              { icon: <FaSmile className="text-2xl" />, value: "98%", label: "Satisfaction Rate", color: "text-[#ED1C24]" }
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                className="flex flex-col items-center text-center p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                whileHover={{ y: -5 }}
              >
                <div className={`mb-2 ${stat.color}`}>{stat.icon}</div>
                <span className="text-2xl font-bold text-gray-900">{stat.value}</span>
                <span className="text-sm text-gray-600 mt-1">{stat.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}