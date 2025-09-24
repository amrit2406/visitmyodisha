import React from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { FaMapMarkerAlt, FaStar, FaClock, FaUsers, FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { tours } from "../../data/Tour2";

export default function TourDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  // Find the tour by ID
  const tour = tours.find(t => t.id === id);
  
  if (!tour) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Tour Not Found</h2>
          <button 
            onClick={() => navigate('/tours')}
            className="bg-[#00A1E8] text-white px-6 py-2 rounded-full hover:bg-[#007AB3] transition-colors"
          >
            Back to Tours
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Banner */}
      <div className="relative h-96 md:h-[500px] overflow-hidden">
        <img 
          src={tour.image} 
          alt={tour.title} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
        
        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16 text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <button 
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 mb-6 text-white hover:text-[#00A1E8] transition-colors"
            >
              <FaArrowLeft /> Back to Tours
            </button>
            
            {/* <div className="flex items-center gap-2 mb-2">
              <FaMapMarkerAlt className="text-[#ED1C24]" />
              <span className="text-sm md:text-base font-medium">{tour.location}</span>
            </div> */}
            
            <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-4">
              {tour.title}
            </h1>
            
            {/* <div className="flex flex-wrap gap-4 mt-6">
              <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                <FaStar className="text-[#EABF1D]" />
                <span>{tour.rating} Rating</span>
              </div>
              <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                <FaClock />
                <span>{tour.duration}</span>
              </div>
              <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                <FaUsers />
                <span>{tour.groupSize}</span>
              </div>
            </div> */}
          </motion.div>
        </div>
      </div>

      {/* About Section */}
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          {/* Left: Image */}
          <motion.div 
            className="md:w-1/2"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <img 
                src={tour.image} 
                alt={tour.title} 
                className="w-full h-auto object-cover"
              />
            </div>
          </motion.div>
          
          {/* Right: Content */}
          <motion.div 
            className="md:w-1/2"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">About {tour.title}</h2>
            <p className="text-gray-700 mb-8 leading-relaxed text-lg">
              {tour.description}
            </p>
            
            <button className="bg-gradient-to-r from-[#00A1E8] to-[#007AB3] text-white font-semibold py-3 px-8 rounded-full shadow-lg hover:from-[#007AB3] hover:to-[#005A8D] transition-all duration-300 transform hover:-translate-y-1">
              Book This Tour
            </button>
          </motion.div>
        </div>
      </div>

      {/* Details Section */}
      <div className="bg-white py-16 md:py-24 border-t border-gray-100">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-gray-900">Tour Details</h2>
            
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-700 leading-relaxed">
                {tour.details}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}