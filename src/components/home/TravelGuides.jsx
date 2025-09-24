import React from "react";
import { motion } from "framer-motion";
import {
  CheckCircle,
  ArrowRight,
  Sparkles,
  CloudSun,
  Calendar,
  MapPin,
  Sun,
  // Celebration,
  Navigation
} from "lucide-react";
import { Link } from "react-router-dom";

function TravelGuides() {
  const features = [
    {
      icon: Sun,
      title: "WEATHER",
      description: "Odisha enjoys a tropical climate with distinct seasons. The best time to visit is from October to March when the weather is pleasant for exploring temples, beaches, and wildlife sanctuaries. Summers (April-June) are hot but perfect for beach activities, while monsoon (July-September) brings lush greenery to the region.",
      color: "text-[#EABF1D]",
      borderColor: "border-[#EABF1D]",
      bgColor: "bg-[#EABF1D]/10",
      delay: 0.1,
    },
    {
      icon: Calendar,
      title: "FESTIVALS & EVENTS",
      description: "Experience Odisha's vibrant cultural tapestry through its festivals. The famous Rath Yatra in Puri attracts millions, while Durga Puja, Konark Dance Festival, and tribal festivals like Chhau offer unique cultural experiences. We'll time your visit to coincide with these spectacular events for an authentic Odisha experience.",
      color: "text-[#ED1C24]",
      borderColor: "border-[#ED1C24]",
      bgColor: "bg-[#ED1C24]/10",
      delay: 0.2,
    },
    {
      icon: Navigation,
      title: "TRAVEL ACCESS",
      description: "Odisha is well-connected by air, rail, and road. Biju Patnaik International Airport in Bhubaneswar serves domestic and international flights. An extensive rail network connects major cities, while well-maintained roads make road trips enjoyable. We handle all logistics for seamless travel across the state.",
      color: "text-[#00A1E8]",
      borderColor: "border-[#00A1E8]",
      bgColor: "bg-[#00A1E8]/10",
      delay: 0.3,
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: [0.4, 0, 0.2, 1],
      },
    },
  };

  const titleVariants = {
    hidden: { opacity: 0, y: -30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.4, 0, 0.2, 1],
      },
    },
  };

  // Floating decorative elements
  const FloatingShape = ({ color, size, top, left, right, bottom, delay, rotation }) => (
    <motion.div
      initial={{ opacity: 0, scale: 0, rotate: 0 }}
      animate={{ opacity: 0.4, scale: 1, rotate: rotation }}
      transition={{ duration: 1.5, delay, repeat: Infinity, repeatType: "reverse", repeatDelay: 2 }}
      className={`absolute ${color} ${size} rounded-full`}
      style={{ top, left, right, bottom }}
    />
  );

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-gray-50 to-white overflow-hidden">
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

      <div className="relative px-6 lg:px-8 py-20">
        <div className="max-w-7xl mx-auto">
          {/* Header Section */}
          <motion.div
            variants={titleVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="text-center mb-20"
          >
            <div className="inline-flex items-center gap-2 bg-white shadow-md backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium text-gray-800 mb-6 border border-gray-200">
              <Sparkles className="w-4 h-4 text-[#EABF1D]" />
              Odisha Travel Insights
            </div>

            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Essential <span className="text-[#00A1E8]">Travel Guide</span> for<br />
              Exploring <span className="text-[#ED1C24]">Incredible Odisha</span>
            </h2>

            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Everything you need to know about weather, festivals, and travel logistics to make your Odisha journey unforgettable.
            </p>
          </motion.div>

          {/* Features Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10"
          >
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="group relative"
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Card */}
                  <div className={`relative bg-white rounded-2xl p-8 shadow-lg border-t border-l border-r border-b-4 ${feature.borderColor} hover:shadow-xl transition-all duration-500 overflow-hidden h-full flex flex-col`}>
                    
                    {/* Icon */}
                    <motion.div
                      className={`relative w-16 h-16 ${feature.bgColor} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                      whileHover={{ rotate: 5 }}
                    >
                      <IconComponent className={`w-8 h-8 ${feature.color}`} />
                    </motion.div>

                    {/* Title */}
                    <h3 className={`text-xl font-bold mb-4 ${feature.color}`}>
                      {feature.title}
                    </h3>

                    {/* Description */}
                    <p className="text-gray-600 leading-relaxed mb-6 flex-grow">
                      {feature.description}
                    </p>

                    {/* Decorative elements */}
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className={`w-2 h-2 ${feature.bgColor} rounded-full animate-pulse`} />
                    </div>

                    {/* Corner accents */}
                    <div className={`absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 ${feature.borderColor} rounded-tr-2xl`}></div>
                    <div className={`absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 ${feature.borderColor} rounded-bl-2xl`}></div>
                  </div>

                  {/* Floating badge */}
                  <motion.div
                    className="absolute -top-3 -right-3 bg-white rounded-full p-2 shadow-lg border border-gray-100 opacity-0 group-hover:opacity-100 transition-all duration-300"
                    initial={{ scale: 0, rotate: -180 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    transition={{ delay: feature.delay + 0.5, duration: 0.6 }}
                    viewport={{ once: true }}
                  >
                    <CheckCircle className="w-4 h-4 text-green-500" />
                  </motion.div>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Bottom CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-center mt-20"
          >
            <div className="bg-gradient-to-r from-[#00A1E8] to-[#0080C6] rounded-2xl p-8 md:p-12 text-white relative overflow-hidden">
              
              {/* Background pattern */}
              <div className="absolute inset-0 bg-[radial-gradient(circle,_rgba(255,255,255,0.1)_1px,_transparent_1px)] bg-[length:20px_20px] opacity-30" />

              <div className="relative">
                <h3 className="text-2xl md:text-4xl font-bold mb-4">
                  Ready to Explore Odisha with Us?
                </h3>
                <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
                  Join thousands of happy travelers who've discovered the beauty of Odisha with our customized and unforgettable journeys.
                </p>

                <motion.button
                  className="bg-white text-[#00A1E8] px-8 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2 group mx-auto"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link to="/contact">Plan Your Odisha Trip</Link>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default TravelGuides;