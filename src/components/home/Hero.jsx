import React from "react";
import { motion } from "framer-motion";
import {
  FaPlaneDeparture,
  FaCompass,
  FaGem,
  FaCrown,
  FaMapMarkerAlt,
  FaUsers,
  FaStar,
} from "react-icons/fa";
import { Link } from "react-router-dom";

// Decorative elements
const DecorativeShape = ({
  color,
  size = "w-4 h-4",
  top,
  left,
  right,
  bottom,
  delay = 0,
  shape = "rounded-full",
}) => (
  <motion.div
    initial={{ opacity: 0, scale: 0 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.5, delay }}
    className={`absolute ${color} ${size} ${shape}`}
    style={{ top, left, right, bottom }}
  />
);

const FeaturePill = ({ icon: Icon, text, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay }}
    className="flex items-center gap-2 bg-white/90 px-4 py-2 rounded-full shadow-md backdrop-blur-sm"
  >
    <Icon className="text-[#00A1E8]" />
    <span className="text-gray-800 font-medium text-sm">{text}</span>
  </motion.div>
);

export default function HeroSection() {
  return (
    <section className="relative py-16 md:py-24 flex items-center justify-center overflow-hidden min-h-screen">
      {/* Background image with overlay */}
      <div className="absolute inset-0 z-0">
        <img
          // src="https://images.unsplash.com/photo-1718696070531-7c34bee582db?q=80&w=978&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          // src="https://images.unsplash.com/photo-1597637245553-f7a31ebb6a32?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          src="https://images.unsplash.com/photo-1627470646544-43edeabd1b5a?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Beautiful Odisha landscape with sun temple"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/50"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Logo/Brand name */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-6 relative bg-[url('/images/odisha-scenic.jpg')] bg-cover bg-center p-6 rounded-lg shadow-2xl overflow-hidden"
        >
          {/* Blur Overlay */}
          <div className="absolute inset-0 bg-gray/10 backdrop-blur-md rounded-lg"></div>

          <h1 className="relative text-5xl md:text-6xl font-bold text-white drop-shadow-xl">
            <span className="text-black"># </span>
            <span className="text-[#ED1C24]">VISIT</span>
            <span className="text-[#EABF1D]">MY</span>
            <span className="text-[#00A1E8]">ODISHA</span>
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="mb-8 flex flex-wrap justify-center gap-3"
        >
          <FeaturePill icon={FaCrown} text="Luxury Experiences" delay={0.2} />
          <FeaturePill icon={FaGem} text="Curated Journeys" delay={0.3} />
          <FeaturePill
            icon={FaMapMarkerAlt}
            text="Odisha Specialists"
            delay={0.4}
          />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6"
        >
          Discover The Soul of{" "}
          {/* <span className="text-[#EABF1D]">Incredible Odisha</span> */}
          <span className="text-[#EABF1D]">Incredible Odisha</span>
        </motion.h2>

        <motion.div
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: "120px", opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="h-1 bg-[#00A1E8] rounded-full mb-8 mx-auto"
        ></motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="max-w-3xl mx-auto text-lg md:text-xl text-white leading-relaxed mb-10"
        >
          Experience the rich cultural heritage, pristine beaches, ancient
          temples, and vibrant tribal traditions of Odisha with our expertly
          crafted tours.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
        >
          <motion.div whileHover={{ y: -3 }} whileTap={{ scale: 0.98 }}>
            <Link
              to="/booking"
              className="group relative flex items-center gap-3 px-8 py-4 bg-[#00A1E8] text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all duration-300"
            >
              <FaPlaneDeparture className="text-xl group-hover:rotate-12 transition-transform duration-300" />
              <span className="text-lg">Begin Your Journey</span>
            </Link>
          </motion.div>
          <motion.div whileHover={{ y: -3 }} whileTap={{ scale: 0.98 }}>
            <Link
              to="/destination"
              className="group flex items-center gap-3 px-8 py-4 bg-white/10 text-white font-semibold rounded-lg border border-white/20 shadow-md hover:bg-white/20 backdrop-blur-sm transition-all duration-300"
            >
              <FaCompass className="text-xl group-hover:rotate-180 transition-transform duration-500" />
              <span className="text-lg">Explore Destinations</span>
            </Link>
          </motion.div>
        </motion.div>

        {/* Stats */}
        {/* <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center"
        >
          <div className="bg-white/10 p-4 rounded-lg backdrop-blur-sm border border-white/10">
            <div className="text-2xl md:text-3xl font-bold text-[#ED1C24]">500+</div>
            <div className="text-white text-sm md:text-base">Happy Travelers</div>
          </div>
          <div className="bg-white/10 p-4 rounded-lg backdrop-blur-sm border border-white/10">
            <div className="text-2xl md:text-3xl font-bold text-[#00A1E8]">25+</div>
            <div className="text-white text-sm md:text-base">Tour Packages</div>
          </div>
          <div className="bg-white/10 p-4 rounded-lg backdrop-blur-sm border border-white/10">
            <div className="text-2xl md:text-3xl font-bold text-[#EABF1D]">12</div>
            <div className="text-white text-sm md:text-base">Years Experience</div>
          </div>
          <div className="bg-white/10 p-4 rounded-lg backdrop-blur-sm border border-white/10">
            <div className="text-2xl md:text-3xl font-bold text-[#00A1E8]">4.9</div>
            <div className="text-white text-sm md:text-base flex items-center justify-center gap-1">
              <FaStar className="text-[#EABF1D]" /> Google Rating
            </div>
          </div>
        </motion.div> */}
      </div>

      {/* Decorative elements */}
      <DecorativeShape color="bg-[#EABF1D]" top="10%" left="5%" delay={0.2} />
      <DecorativeShape
        color="bg-[#00A1E8]"
        top="15%"
        right="10%"
        size="w-3 h-3"
        delay={0.4}
      />
      <DecorativeShape
        color="bg-[#ED1C24]"
        bottom="20%"
        left="15%"
        size="w-3 h-3"
        delay={0.6}
      />
      <DecorativeShape
        color="bg-[#EABF1D]"
        bottom="10%"
        right="5%"
        delay={0.8}
      />
      <DecorativeShape
        color="bg-[#00A1E8]"
        top="40%"
        left="12%"
        size="w-2 h-2"
        delay={1.0}
      />
    </section>
  );
}
