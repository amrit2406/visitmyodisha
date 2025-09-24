import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { FaQuoteLeft, FaStar, FaGoogle } from "react-icons/fa";
import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Manjunath Rao",
    time: "3 Days Ago",
    rating: 5,
    review: "We had an amazing 4-day trip with VisitMyOdisha. The itinerary was well-planned, covering all the important temples and beaches. Highly recommended!",
    initials: "MR",
    color: "bg-[#EABF1D]",
  },
  {
    name: "Mahesh Patil",
    time: "4 Days Ago",
    rating: 5,
    review: "It was a wonderful experience for us. All your arrangements were up to the mark. All hotels and transportation arrangements were excellent.",
    initials: "MP",
    color: "bg-[#00A1E8]",
  },
  {
    name: "Sanjay",
    time: "3 Weeks Ago",
    rating: 5,
    review: "Our trip was superb, well organized and timed. Thoroughly covered all the holy pilgrimage sites of Jagannath Puri, Konark, and other beautiful locations.",
    initials: "SA",
    color: "bg-[#ED1C24]",
  },
  {
    name: "Priya Sharma",
    time: "1 Week Ago",
    rating: 5,
    review: "Excellent service and support throughout the trip. Hotels and transportation were very comfortable and timely. Will definitely travel with them again.",
    initials: "PS",
    color: "bg-[#EABF1D]",
  },
  {
    name: "Rakesh Gupta",
    time: "2 Weeks Ago",
    rating: 5,
    review: "Amazing arrangements with proper planning. The staff was cooperative and made our Odisha journey hassle-free and memorable.",
    initials: "RG",
    color: "bg-[#00A1E8]",
  },
  {
    name: "Neha Verma",
    time: "5 Days Ago",
    rating: 5,
    review: "Great experience! All holy places were covered nicely with good accommodations and transport services. The guides were knowledgeable and friendly.",
    initials: "NV",
    color: "bg-[#ED1C24]",
  },
];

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

function Testimonials() {
  return (
    <div className="relative py-20 px-4 text-center bg-gradient-to-br from-gray-50 to-white overflow-hidden">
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

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-16"
        >
          <div className="inline-block bg-[#00A1E8] text-white text-sm font-medium px-4 py-2 rounded-full mb-6 shadow-md">
            HAPPY TRAVELERS
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            What Our <span className="text-[#ED1C24]">Travelers Say</span>
          </h2>
          <div className="h-1.5 w-20 bg-[#EABF1D] mx-auto mt-6 rounded-full"></div>
          <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto">
            Real experiences from travelers who explored Odisha with us
          </p>
        </motion.div>
        
        <motion.a
          href="https://www.google.com/search?q=VisitMyOdisha+Reviews"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center bg-white p-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 mb-12 border border-gray-200"
          whileHover={{ y: -3 }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
        >
          <FaGoogle className="text-[#00A1E8] text-xl mr-3" />
          <span className="font-semibold text-gray-800">Google Rating</span>
          <div className="ml-3 flex items-center">
            {[...Array(5)].map((_, i) => (
              <FaStar key={i} className="text-[#EABF1D]" />
            ))}
          </div>
          <span className="ml-3 text-gray-600">4.9 (100+ reviews)</span>
        </motion.a>
        
        <div className="relative">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={30}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            breakpoints={{
              640: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="pb-16"
          >
            {testimonials.map((testi, index) => (
              <SwiperSlide key={index}>
                <motion.div
                  className="bg-white border border-gray-200 rounded-2xl shadow-lg p-6 text-left h-full flex flex-col"
                  whileHover={{ y: -5 }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  {/* Quote icon */}
                  <div className="text-[#00A1E8] opacity-20 mb-4">
                    <FaQuoteLeft className="text-3xl" />
                  </div>
                  
                  {/* Rating */}
                  <div className="mb-4">
                    {[...Array(testi.rating)].map((_, i) => (
                      <span key={i} className="text-[#EABF1D] text-lg">
                        ★
                      </span>
                    ))}
                  </div>
                  
                  {/* Review text */}
                  <p className="text-gray-700 mb-6 flex-grow">{testi.review}</p>
                  
                  {/* Reviewer info */}
                  <div className="flex items-center mt-auto">
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold mr-4 ${testi.color}`}
                    >
                      {testi.initials}
                    </div>
                    <div>
                      <h5 className="font-bold text-gray-900">{testi.name}</h5>
                      <p className="text-sm text-gray-500">{testi.time}</p>
                    </div>
                  </div>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
          
          {/* Custom pagination */}
          <div className="swiper-pagination !bottom-0"></div>
        </div>

        {/* CTA Section */}
        <motion.div
          className="mt-16 bg-gradient-to-r from-[#00A1E8] to-[#0080C6] rounded-2xl p-8 text-white"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold mb-4">Ready to create your own Odisha story?</h3>
          <p className="mb-6 max-w-2xl mx-auto">Join our community of happy travelers and experience the magic of Odisha with us.</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-[#00A1E8] px-6 py-3 rounded-lg font-semibold shadow-md hover:shadow-lg transition-all"
          >
            Start Your Journey
          </motion.button>
        </motion.div>
      </div>

      {/* Decorative Quote Icons */}
      <div className="absolute top-20 left-10 text-[#00A1E8] opacity-10">
        <FaQuoteLeft className="text-6xl transform rotate-180" />
      </div>
      <div className="absolute bottom-20 right-10 text-[#ED1C24] opacity-10">
        <FaQuoteLeft className="text-6xl" />
      </div>
    </div>
  );
}

export default Testimonials;