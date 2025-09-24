import React, { useState } from "react";
import {
  Plus,
  Minus,
  MessageCircleQuestion,
  Plane,
  MapPin,
  Globe,
  Compass,
  Phone,
  Mail,
  MessageCircle
} from "lucide-react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const faqData = [
  {
    question: "What is the best time to visit Odisha?",
    answer: "The best time to visit Odisha is between October and March when the weather is pleasant for exploring temples, beaches, and wildlife sanctuaries. This period avoids the extreme summer heat and heavy monsoon rains, making it ideal for sightseeing and outdoor activities.",
    category: "Planning"
  },
  {
    question: "Do you offer customized Odisha tour packages?",
    answer: "Yes, we specialize in creating fully customized Odisha tours. Our team works closely with you to design itineraries that match your interests, whether you want to focus on temple architecture, beach relaxation, wildlife experiences, or cultural immersion.",
    category: "Services"
  },
  {
    question: "Are the tours suitable for senior citizens?",
    answer: "Absolutely! We design tours with comfort and accessibility in mind. We can arrange for vehicles with easy access, recommend hotels with elevator facilities, and create itineraries with adequate rest periods. Many of our senior travelers have enjoyed our Odisha tours immensely.",
    category: "Accessibility"
  },
  {
    question: "What are the must-visit places in Odisha?",
    answer: "Odisha offers diverse experiences. Must-visit places include the Sun Temple in Konark, Jagannath Temple in Puri, Chilika Lake (Asia's largest brackish water lake), tribal villages in Koraput, the Udayagiri and Khandagiri caves, and the beautiful beaches along the coast.",
    category: "Destinations"
  },
  {
    question: "How do I book a tour with VisitMyOdisha?",
    answer: "Booking is simple! You can contact us through our website form, WhatsApp, or phone. Our travel consultants will understand your preferences, suggest itineraries, and help you finalize your perfect Odisha journey. We require a small advance to confirm bookings.",
    category: "Booking"
  },
  {
    question: "What is included in your tour packages?",
    answer: "Our packages typically include accommodation, transportation within Odisha, guide services, entry fees to monuments, and breakfast. Specific inclusions vary by package, and we're transparent about what's included and what's not before you book.",
    category: "Services"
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

export default function FAQSection() {
  const [activeIndex, setActiveIndex] = useState(null);
  const [activeCategory, setActiveCategory] = useState("all");
  
  const toggleIndex = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  // Categories for filtering
  const categories = [
    { id: "all", name: "All Questions" },
    { id: "Planning", name: "Planning" },
    { id: "Services", name: "Services" },
    { id: "Destinations", name: "Destinations" },
    { id: "Booking", name: "Booking" },
    { id: "Accessibility", name: "Accessibility" }
  ];

  // Filter FAQs by category
  const filteredFaqs = activeCategory === "all" 
    ? faqData 
    : faqData.filter(faq => faq.category === activeCategory);

  return (
    <div className="relative bg-gradient-to-br from-gray-50 to-white min-h-screen font-sans p-6 sm:p-10 lg:p-20 overflow-hidden">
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

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-white shadow-md backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium text-gray-800 mb-6 border border-gray-200">
            <MessageCircleQuestion className="w-4 h-4 text-[#00A1E8]" />
            FAQ
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Frequently Asked <span className="text-[#ED1C24]">Questions</span>
          </h2>
          
          <div className="h-1.5 w-20 bg-[#EABF1D] mx-auto mt-6 rounded-full"></div>
          
          <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto">
            Find answers to common questions about exploring incredible Odisha with us. 
            Can't find what you're looking for? Contact us directly.
          </p>
        </motion.div>

        {/* Category Filters */}
        {/* <motion.div
          className="flex flex-wrap justify-center gap-3 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}
        >
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-5 py-2 rounded-full font-medium transition-all duration-300 ${
                activeCategory === category.id
                  ? "bg-[#00A1E8] text-white shadow-md"
                  : "bg-white text-gray-700 border border-gray-200 hover:bg-gray-50"
              }`}
            >
              {category.name}
            </button>
          ))}
        </motion.div> */}

        {/* FAQ Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredFaqs.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
            >
              <button
                className={`w-full flex justify-between items-center px-6 py-5 transition-colors duration-300 focus:outline-none ${
                  activeIndex === index
                    ? "bg-[#00A1E8] text-white"
                    : "text-gray-900 hover:bg-gray-50"
                }`}
                onClick={() => toggleIndex(index)}
              >
                <span className="text-lg font-semibold text-left pr-4">
                  {item.question}
                </span>
                {activeIndex === index ? 
                  <Minus className="flex-shrink-0 text-[#EABF1D]" /> : 
                  <Plus className="flex-shrink-0" />
                }
              </button>
              
              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-5 pt-2 bg-gray-50">
                      <p className="text-gray-700 leading-relaxed">
                        {item.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        {/* <motion.div
          className="mt-16 bg-gradient-to-r from-[#00A1E8] to-[#0080C6] rounded-2xl p-8 md:p-12 text-white text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl md:text-3xl font-bold mb-4">Still have questions?</h3>
          <p className="mb-6 max-w-2xl mx-auto">Our Odisha travel experts are here to help you plan your perfect journey.</p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.a
              href="tel:+919337124745"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 bg-white text-[#00A1E8] px-6 py-3 rounded-lg font-semibold shadow-md hover:shadow-lg transition-all"
            >
              <Phone className="w-5 h-5" />
              Call Us
            </motion.a>
            
            <motion.a
              href="https://wa.me/919337124745"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 bg-white text-[#00A1E8] px-6 py-3 rounded-lg font-semibold shadow-md hover:shadow-lg transition-all"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp
            </motion.a>
            
            <motion.a
              href="mailto:info@visitmyodisha.com"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 bg-white text-[#00A1E8] px-6 py-3 rounded-lg font-semibold shadow-md hover:shadow-lg transition-all"
            >
              <Mail className="w-5 h-5" />
              Email Us
            </motion.a>
          </div>
        </motion.div> */}
      </div>
    </div>
  );
}