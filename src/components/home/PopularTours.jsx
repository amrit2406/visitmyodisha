import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import { motion } from "framer-motion";
import "swiper/css";
import "swiper/css/navigation";
import { Phone, ArrowRight, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { tours } from "../../data/Odtour";

// Custom Swiper navigation icons
const SwiperNavButton = ({ direction, onClick }) => {
  const isNext = direction === "next";
  return (
    <button
      onClick={onClick}
      className={`absolute top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-white/70 backdrop-blur-sm shadow-md transition-all duration-300 transform ${
        isNext ? "-right-4 hover:translate-x-1" : "-left-4 hover:-translate-x-1"
      } hidden lg:block`}
    >
      {isNext ? (
        <ArrowRight size={20} className="text-[#00A1E8]" />
      ) : (
        <ArrowRight size={20} className="text-[#00A1E8] rotate-180" />
      )}
    </button>
  );
};

const PopularTours = ({ showHeading = true }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const duplicatedTours = [...tours.odisha, ...tours.odisha, ...tours.odisha];

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  const renderTourCard = (tour) => (
    <SwiperSlide key={tour.id}>
      <motion.div
        variants={itemVariants}
        whileHover={{ y: -6, boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)" }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="group relative my-6 rounded-2xl overflow-hidden bg-white shadow-xl border border-gray-100 transition-all duration-500"
      >
        {/* Image Section */}
        <div className="relative h-56 w-full overflow-hidden">
          <img
            src={tour.img}
            alt={tour.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        </div>

        {/* Content Section */}
        <div className="p-6">
          {/* Tour Name */}
          <h4 className="text-2xl font-bold tracking-tight text-gray-900 mb-2 group-hover:text-[#ED1C24] transition-colors duration-300">
            {tour.name}
          </h4>

          {/* Location A → B */}
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
            <MapPin size={16} className="text-[#EABF1D]" />
            <span>
              {tour.start} → {tour.end}
            </span>
          </div>

          {/* Days & Nights */}
          <div className="flex items-center gap-3 mb-4">
            <span className="bg-white text-[#ED1C24] text-xs font-semibold px-3 py-1 rounded-full border border-gray-200">
              {tour.days} Days
            </span>
            <span className="bg-white text-[#00A1E8] text-xs font-semibold px-3 py-1 rounded-full border border-gray-200">
              {tour.nights} Nights
            </span>
          </div>

          {/* Golden Divider */}
          <div className="w-16 h-1 bg-gradient-to-r from-[#EABF1D] to-[#EABF1D]/50 mb-4 rounded-full" />

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 mt-4">
            <a
              href="tel:+919337124745"
              className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-[#ED1C24] to-[#B6161D] text-white py-3 rounded-xl font-medium shadow-lg hover:from-[#B6161D] hover:to-[#891116] hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <Phone size={16} /> Call Now
            </a>

            <Link
              to={`/tour-package/${tour.id}`}
              className="flex-1 flex items-center justify-center gap-2 border-2 border-gray-200 text-gray-700 py-3 rounded-xl font-medium hover:border-[#00A1E8] hover:text-[#00A1E8] hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
            >
              Details <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </motion.div>
    </SwiperSlide>
  );

  return (
    <section className="bg-gradient-to-br from-gray-50 via-white to-gray-100 text-gray-900 py-20 px-6 sm:px-10 lg:px-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Heading (Optional) */}
        {showHeading && (
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={containerVariants}
            className="text-center mb-16"
          >
            <motion.h2
              variants={itemVariants}
              className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight drop-shadow-sm bg-gradient-to-r from-[#00A1E8] to-[#007AB3] bg-clip-text text-transparent"
            >
              Travel <span className="text-[#ED1C24]">Ideas</span>
            </motion.h2>
            <motion.p
              variants={itemVariants}
              className="mt-6 text-lg text-gray-600 font-light max-w-3xl mx-auto"
            >
              Discover handpicked travel experiences designed for comfort, culture, and unforgettable memories.
            </motion.p>
            <motion.div
              variants={itemVariants}
              className="h-1.5 w-28 bg-gradient-to-r from-[#EABF1D] to-[#ED1C24] mx-auto mt-4 rounded-full shadow-md"
            ></motion.div>
          </motion.div>
        )}

        {/* Odisha Tours */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          variants={containerVariants}
          className="relative"
        >
          <motion.h3
            variants={itemVariants}
            className="text-3xl md:text-4xl font-bold text-gray-800 mb-8 border-l-4 border-[#00A1E8] pl-4"
          >
            Mountains of Odisha
          </motion.h3>
          <Swiper
            modules={[Autoplay, Navigation]}
            spaceBetween={30}
            slidesPerView={1}
            loop={true}
            autoplay={{ delay: 3500, disableOnInteraction: false }}
            breakpoints={{
              640: { slidesPerView: 2, spaceBetween: 24 },
              1024: { slidesPerView: 3, spaceBetween: 32 },
              1280: { slidesPerView: 4, spaceBetween: 16 },
            }}
            // navigation={{
            //   nextEl: ".swiper-button-next-odisha",
            //   prevEl: ".swiper-button-prev-odisha",
            // }}
            className="tour-swiper"
          >
            {duplicatedTours.map(renderTourCard)}
          </Swiper>
          {/* <SwiperNavButton direction="prev" onClick={() => document.querySelector(".swiper-button-prev-odisha").click()} />
          <SwiperNavButton direction="next" onClick={() => document.querySelector(".swiper-button-next-odisha").click()} /> */}
        </motion.div>
        {/* Swiper Navigation Hidden Elements */}
        <div className="swiper-button-prev-odisha hidden"></div>
        <div className="swiper-button-next-odisha hidden"></div>
      </div>
    </section>
  );
};

export default PopularTours;