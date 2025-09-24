import React from "react";
import { motion } from "framer-motion";
import { FaMapMarkerAlt, FaStar, FaClock, FaUsers, FaArrowRight } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { tours } from "../../data/Tour";

export default function PremiumToursSection() {
  const navigate = useNavigate();
  
  // Duplicating tours to create enough slides for smooth looping
  const duplicatedTours = [...tours, ...tours, ...tours];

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
        staggerChildren: 0.2
      } 
    }
  };

  return (
    <section className="bg-gradient-to-br from-gray-50 to-white py-20 px-6 sm:px-10 lg:px-20">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={headerVariants}
          viewport={{ once: true, amount: 0.2 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight leading-tight">
            Popular <span className="text-[#00A1E8]">Destination</span>
          </h2>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-gray-600 font-light">
            Embark on a voyage of discovery with our curated premium tours, crafted for the discerning traveler seeking authenticity and luxury.
          </p>
          <div className="flex items-center justify-center gap-4 mt-6">
            <div className="h-0.5 w-16 bg-[#00A1E8] rounded-full"></div>
            <div className="w-2 h-2 rounded-full bg-[#00A1E8] animate-pulse"></div>
            <div className="h-0.5 w-16 bg-[#00A1E8] rounded-full"></div>
          </div>
        </motion.div>

        {/* Carousel */}
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          loop={true}
          loopedSlides={tours.length}
          breakpoints={{
            640: { slidesPerView: 1.2 },
            768: { slidesPerView: 2.2 },
            1024: { slidesPerView: 3.2 },
            1280: { slidesPerView: 4 },
          }}
          className="premium-tours-swiper"
        >
          {duplicatedTours.map((tour, index) => (
            <SwiperSlide key={`${tour.title}-${index}`}>
              <motion.div
                initial="hidden"
                whileInView="visible"
                variants={cardVariants}
                viewport={{ once: true, amount: 0.2 }}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 h-full flex flex-col border border-gray-100"
              >
                {/* Image with Badge */}
                <div className="relative overflow-hidden">
                  <img
                    src={tour.image}
                    alt={tour.title}
                    className="w-full h-56 object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                  
                  {/* Location & Title */}
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    {/* <div className="flex items-center gap-2 mb-1">
                      <FaMapMarkerAlt className="text-[#ED1C24] text-sm" />
                      <span className="text-xs font-semibold tracking-wide">{tour.location}</span>
                    </div> */}
                    <h3 className="text-2xl font-bold leading-tight">
                      {tour.title}
                    </h3>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-1">
                  <p className="text-gray-600 text-sm mb-6 line-clamp-3 flex-1">
                    {tour.description}
                  </p>

                  {/* <div className="flex items-center justify-between text-gray-500 text-sm mb-4">
                    <div className="flex items-center gap-1">
                      <FaStar className="text-[#EABF1D]" />
                      <span>{tour.rating}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <FaClock />
                      <span>{tour.duration}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <FaUsers />
                      <span>{tour.groupSize}</span>
                    </div>
                  </div> */}

                  {/* Button */}
                  <button
                    onClick={() => navigate(`/packages/${tour.id}`)}
                    className="w-full bg-gradient-to-r from-[#00A1E8] to-[#007AB3] text-white font-semibold py-3 px-6 rounded-full shadow-lg hover:from-[#007AB3] hover:to-[#005A8D] transition-all duration-300 transform hover:-translate-y-1"
                  >
                    <span className="flex items-center justify-center gap-2">
                      View Details
                      <FaArrowRight className="text-xs" />
                    </span>
                  </button>
                </div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Custom Swiper Styles */}
        <style jsx>{`
          .premium-tours-swiper .swiper-pagination-bullet {
            background-color: #00A1E8;
            opacity: 0.4;
          }
          .premium-tours-swiper .swiper-pagination-bullet-active {
            background-color: #00A1E8;
            opacity: 1;
          }
          .premium-tours-swiper .swiper-button-next,
          .premium-tours-swiper .swiper-button-prev {
            color: #00A1E8;
            transition: color 0.3s;
          }
          .premium-tours-swiper .swiper-button-next:hover,
          .premium-tours-swiper .swiper-button-prev:hover {
            color: #007AB3;
          }
        `}</style>
      </div>
    </section>
  );
}