import React from "react";
import { motion } from "framer-motion";
import { FaStar, FaHeadset, FaGlobeAsia, FaUserTie, FaHeart, FaAward, FaShieldAlt } from "react-icons/fa";

const reasons = [
  {
    icon: FaAward,
    title: "Award-Winning Service",
    description: "Recognized for excellence in crafting unforgettable Odisha travel experiences that go beyond expectations.",
    color: "text-[#EABF1D]",
    bgColor: "bg-[#EABF1D]/10",
    borderColor: "border-[#EABF1D]/20"
  },
  {
    icon: FaHeadset,
    title: "24/7 Premium Support",
    description: "Our dedicated Odisha experts are available around the clock to ensure your journey is seamless and memorable.",
    color: "text-[#00A1E8]",
    bgColor: "bg-[#00A1E8]/10",
    borderColor: "border-[#00A1E8]/20"
  },
  {
    icon: FaGlobeAsia,
    title: "Deep Local Expertise",
    description: "With native guides and extensive knowledge, we reveal hidden gems and authentic experiences across Odisha.",
    color: "text-[#ED1C24]",
    bgColor: "bg-[#ED1C24]/10",
    borderColor: "border-[#ED1C24]/20"
  },
  {
    icon: FaUserTie,
    title: "Personalized Attention",
    description: "Every itinerary is meticulously designed to match your unique interests, pace, and travel style perfectly.",
    color: "text-[#EABF1D]",
    bgColor: "bg-[#EABF1D]/10",
    borderColor: "border-[#EABF1D]/20"
  },
  {
    icon: FaHeart,
    title: "Passionate Storytellers",
    description: "We don't just show you places—we share the stories, culture, and soul of Odisha with genuine passion.",
    color: "text-[#00A1E8]",
    bgColor: "bg-[#00A1E8]/10",
    borderColor: "border-[#00A1E8]/20"
  },
  {
    icon: FaShieldAlt,
    title: "Trusted & Reliable",
    description: "With thousands of satisfied travelers, we've built a reputation for reliability and exceptional service.",
    color: "text-[#ED1C24]",
    bgColor: "bg-[#ED1C24]/10",
    borderColor: "border-[#ED1C24]/20"
  }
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

export default function WhyChooseUs() {
  return (
    <section className="relative bg-gradient-to-br from-gray-50 to-white text-gray-800 py-20 px-6 sm:px-10 lg:px-20 overflow-hidden">
      {/* Background decorative elements */}
      <FloatingShape color="bg-[#EABF1D]" size="w-20 h-20" top="10%" left="5%" delay={0.2} rotation={45} />
      <FloatingShape color="bg-[#00A1E8]" size="w-12 h-12" top="15%" right="10%" delay={0.4} rotation={-30} />
      <FloatingShape color="bg-[#ED1C24]" size="w-16 h-16" bottom="15%" left="10%" delay={0.6} rotation={60} />
      <FloatingShape color="bg-[#EABF1D]" size="w-14 h-14" bottom="10%" right="8%" delay={0.8} rotation={-20} />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <div className="inline-flex items-center justify-center gap-3 bg-white px-6 py-2 rounded-full mb-6 border border-gray-200 shadow-sm">
            <FaStar className="text-[#EABF1D]" />
            <span className="text-sm font-medium text-gray-600">Why Choose Us</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight text-gray-900">
            Why Explore Odisha With Us?
          </h2>

          <motion.div
            className="h-1.5 w-20 bg-[#00A1E8] mx-auto mt-5 rounded-full"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          ></motion.div>

          <p className="mt-6 text-lg md:text-xl text-gray-500 font-light max-w-3xl mx-auto">
            We combine local expertise, personalized service, and genuine passion to create
            immersive journeys that reveal the true heart of Odisha.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.15 } },
          }}
        >
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              variants={{
                hidden: { opacity: 0, y: 40 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.7 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className={`group relative bg-white rounded-2xl p-8 shadow-lg border ${reason.borderColor}
                hover:shadow-xl transition-all duration-500 ease-out overflow-hidden`}
            >
              {/* Hover effect overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/0 to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              {/* Icon container */}
              <motion.div
                whileHover={{ rotate: [0, -5, 5, 0] }}
                transition={{ duration: 0.5 }}
                className={`relative flex items-center justify-center w-16 h-16 rounded-2xl ${reason.bgColor} mb-6`}
              >
                <reason.icon className={`text-2xl ${reason.color} drop-shadow-md`} />
              </motion.div>

              {/* Title */}
              <h3 className="text-xl font-bold mb-4 tracking-tight text-gray-900">
                {reason.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 text-base leading-relaxed mb-6">
                {reason.description}
              </p>

              {/* Decorative accent line */}
              <div className={`h-1 w-12 rounded-full ${reason.bgColor} group-hover:w-16 transition-all duration-500`}></div>

              {/* Corner accents */}
              <div className={`absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 ${reason.borderColor} rounded-tr-2xl`}></div>
              <div className={`absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 ${reason.borderColor} rounded-bl-2xl`}></div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-16 pt-8 border-t border-gray-200"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          viewport={{ once: true }}
        >
          <p className="text-gray-500 mb-6">Ready to experience the difference?</p>
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="bg-gradient-to-r from-[#00A1E8] to-[#0080C6] text-white font-semibold px-8 py-4 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
          >
            Start Your Odisha Journey
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
