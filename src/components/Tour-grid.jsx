import React from "react";
import { motion } from "framer-motion";
import { FaArrowRight, FaMapMarkerAlt, FaStar, FaClock, FaUsers } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { tours } from "../data/Tour";

export default function PremiumToursSection() {
  const navigate = useNavigate();

  const headerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        duration: 0.6, 
        ease: "easeOut",
        staggerChildren: 0.1
      } 
    }
  };

  return (
    <section className="bg-white py-20 px-6 sm:px-10 lg:px-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        {/* <motion.div
          initial="hidden"
          whileInView="visible"
          variants={headerVariants}
          viewport={{ once: true, amount: 0.2 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight mb-4 text-gray-900">
            Exclusive <span className="text-[#00A1E8]">Journeys</span>
          </h2>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-gray-600 font-light">
            Embark on a voyage of discovery with our curated premium tours, crafted for the discerning traveler seeking authenticity and luxury.
          </p>
          <div className="flex items-center justify-center gap-4 mt-6">
            <div className="h-0.5 w-16 bg-[#00A1E8] rounded-full"></div>
            <div className="w-2 h-2 rounded-full bg-[#00A1E8] animate-pulse"></div>
            <div className="h-0.5 w-16 bg-[#00A1E8] rounded-full"></div>
          </div>
        </motion.div> */}

        {/* Grid Layout */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          variants={cardVariants}
          viewport={{ once: true, amount: 0.1 }}
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {tours.map((tour, index) => (
            <motion.div
              key={tour.id}
              variants={cardVariants}
              whileHover={{ y: -6, boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)" }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-500 transform h-full flex flex-col border border-gray-100"
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <img
                  src={tour.image}
                  alt={tour.title}
                  className="w-full h-56 object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>

                {/* Title and Rating */}
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-xl font-bold text-white leading-tight mb-2 drop-shadow-sm">
                    {tour.title}
                  </h3>
                  <div className="flex items-center gap-1 text-sm font-medium text-white drop-shadow-sm">
                    <FaStar className="text-[#EABF1D] text-sm" />
                    <span>{tour.rating}</span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-1">
                <p className="text-gray-600 text-sm mb-6 line-clamp-3 flex-1">
                  {tour.description}
                </p>

                <div className="flex items-center justify-between text-gray-500 text-sm mb-4">
                  <div className="flex items-center gap-1">
                    <FaMapMarkerAlt className="text-gray-400" />
                    <span>{tour.location}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <FaClock className="text-gray-400" />
                    <span>{tour.duration}</span>
                  </div>
                </div>

                <button
                  onClick={() => navigate(`/packages/${tour.id}`)}
                  className="w-full bg-gradient-to-r from-[#00A1E8] to-[#007AB3] text-white font-semibold py-3 px-6 rounded-full shadow-lg hover:from-[#007AB3] hover:to-[#005A8D] hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                >
                  <span className="flex items-center justify-center gap-2">
                    View Details
                    <FaArrowRight className="text-xs" />
                  </span>
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}