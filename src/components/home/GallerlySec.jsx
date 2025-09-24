import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaExpand,
  FaHeart,
  FaSearch,
  FaTimes,
  FaChevronLeft,
  FaChevronRight,
  FaMapMarkerAlt
} from "react-icons/fa";

// Sample images (replace with your actual images)
const galleryImages = [
  { 
    id: 1, 
    src: "https://images.unsplash.com/photo-1677211352662-30e7775c7ce8?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8a29uYXJrJTIwc3VuJTIwdGVtcGxlfGVufDB8fDB8fHww", 
    title: "Sun Temple Konark", 
    location: "Konark, Odisha",
    category: "heritage" 
  },
  { 
    id: 2, 
    src: "https://t3.ftcdn.net/jpg/05/38/02/60/360_F_538026078_jGMln4mnNelGLAcOm0xePdbj2zocIgoy.jpg",
    title: "Puri Beach", 
    location: "Puri, Odisha",
    category: "nature" 
  },
  { 
    id: 3, 
    src: "https://media.istockphoto.com/id/1069137628/photo/top-of-the-jagannath-temple-puri-odisha-india.jpg?s=612x612&w=0&k=20&c=QIj54CAlnD_CKzb1roAVms9f2fdWnqwOb3BMSMvbee4=",
    title: "Jagannath Temple", 
    location: "Puri, Odisha",
    category: "heritage" 
  },
  { 
    id: 4, 
    src: "https://www.mappls.com/place/CFFF54_1684143725777_0.jpeg",
    title: "Chilika Lake", 
    location: "Chilika, Odisha",
    category: "nature" 
  },
  { 
    id: 5, 
    src: "https://t4.ftcdn.net/jpg/09/41/39/31/360_F_941393175_pjYut3FlwS4cDzzqrONavp0mt3PIgsT0.jpg",
    title: "Tribal Dance", 
    location: "Odisha",
    category: "culture" 
  },
  { 
    id: 6, 
    src: "https://www.odishatourism.co/wp-content/uploads/2020/02/gopalpur-sea-beach-odisha.jpg",
    title: "Simlipal National Park", 
    location: "Mayurbhanj, Odisha",
    category: "wildlife" 
  },
  { 
    id: 7, 
    src: "https://www.shutterstock.com/image-photo/morning-view-chandrabhaga-beach-waves-600nw-2330605601.jpg",
    title: "Odisha Handicrafts", 
    location: "Odisha",
    category: "culture" 
  },
  { 
    id: 8, 
    src: "https://th-i.thgim.com/public/life-and-style/travel/q7bz6j/article36095460.ece/alternates/LANDSCAPE_1200/25mpDeomali1",
    title: "Daringbadi Hill Station", 
    location: "Kandhamal, Odisha",
    category: "nature" 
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

export default function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const categories = [
    { id: "all", name: "All", color: "bg-[#00A1E8]" },
    { id: "heritage", name: "Heritage", color: "bg-[#EABF1D]" },
    { id: "nature", name: "Nature", color: "bg-[#00A1E8]" },
    { id: "culture", name: "Culture", color: "bg-[#ED1C24]" },
    { id: "wildlife", name: "Wildlife", color: "bg-[#EABF1D]" }
  ];

  const filteredImages =
    selectedCategory === "all"
      ? galleryImages
      : galleryImages.filter((img) => img.category === selectedCategory);

  const openLightbox = (image, index) => {
    setSelectedImage(image);
    setCurrentIndex(index);
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    document.body.style.overflow = "auto";
  };

  const goToPrevious = () => {
    const newIndex = (currentIndex - 1 + filteredImages.length) % filteredImages.length;
    setCurrentIndex(newIndex);
    setSelectedImage(filteredImages[newIndex]);
  };

  const goToNext = () => {
    const newIndex = (currentIndex + 1) % filteredImages.length;
    setCurrentIndex(newIndex);
    setSelectedImage(filteredImages[newIndex]);
  };

  return (
    <section className="relative py-20 px-6 sm:px-10 lg:px-20 bg-gradient-to-br from-gray-50 to-white overflow-hidden">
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
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <div className="inline-flex items-center gap-2 bg-white shadow-md backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium text-gray-800 mb-6 border border-gray-200">
            <FaSearch className="w-4 h-4 text-[#00A1E8]" />
            Gallery
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Discover <span className="text-[#ED1C24]">Odisha's</span> Beauty
          </h2>
          
          <motion.div
            className="h-1.5 w-20 bg-[#EABF1D] mx-auto mt-6 rounded-full"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          />
          
          <p className="mt-6 text-lg text-gray-600 font-light max-w-2xl mx-auto">
            Explore the captivating landscapes, rich heritage, and vibrant culture of Odisha through our lens.
          </p>
        </motion.div>

        {/* Category Filters */}
        {/* <motion.div
          className="flex flex-wrap justify-center gap-4 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
        >
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                selectedCategory === category.id
                  ? `${category.color} text-white shadow-md`
                  : "bg-white text-gray-700 border border-gray-200 hover:bg-gray-50"
              }`}
            >
              {category.name}
            </button>
          ))}
        </motion.div> */}

        {/* Gallery Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.1 } },
          }}
        >
          {filteredImages.map((image, index) => (
            <motion.div
              key={image.id}
              className="relative group rounded-2xl overflow-hidden cursor-pointer"
              onClick={() => openLightbox(image, index)}
              variants={{
                hidden: { opacity: 0, scale: 0.9, y: 30 },
                visible: { opacity: 1, scale: 1, y: 0 },
              }}
              transition={{ duration: 0.6 }}
              whileHover={{ y: -5 }}
            >
              <div className="aspect-w-4 aspect-h-3 relative overflow-hidden">
                <img
                  src={image.src}
                  alt={image.title}
                  className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <h3 className="text-white font-bold text-lg mb-1">{image.title}</h3>
                  <div className="flex items-center text-gray-200 text-sm">
                    <FaMapMarkerAlt className="mr-1 text-[#EABF1D]" />
                    <span>{image.location}</span>
                  </div>
                </div>
                
                {/* View button */}
                <div className="absolute top-4 right-4 transform translate-x-2 group-hover:translate-x-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <div className="bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-md">
                    <FaExpand className="text-gray-800 text-sm" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        {/* <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          viewport={{ once: true }}
        >
          <p className="text-gray-600 mb-6">Ready to capture your own Odisha memories?</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-[#00A1E8] to-[#0080C6] text-white font-semibold px-8 py-4 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
          >
            Plan Your Odisha Trip
          </motion.button>
        </motion.div> */}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Close Button */}
            <motion.button
              onClick={closeLightbox}
              className="absolute top-6 right-6 text-white bg-black/30 hover:bg-black/50 rounded-full p-3 z-10"
              aria-label="Close lightbox"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <FaTimes className="text-xl" />
            </motion.button>

            {/* Navigation Buttons */}
            <motion.button
              onClick={goToPrevious}
              className="absolute left-6 top-1/2 -translate-y-1/2 text-white bg-black/30 hover:bg-black/50 rounded-full p-3 z-10"
              aria-label="Previous image"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <FaChevronLeft className="text-xl" />
            </motion.button>

            <motion.button
              onClick={goToNext}
              className="absolute right-6 top-1/2 -translate-y-1/2 text-white bg-black/30 hover:bg-black/50 rounded-full p-3 z-10"
              aria-label="Next image"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <FaChevronRight className="text-xl" />
            </motion.button>

            {/* Lightbox Content */}
            <motion.div
              className="max-w-6xl w-full max-h-[90vh] flex flex-col items-center"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <img
                src={selectedImage.src}
                alt={selectedImage.title}
                className="max-h-[70vh] w-auto max-w-full object-contain rounded-lg"
              />
              <div className="mt-6 text-center text-white">
                <h3 className="text-2xl font-bold mb-2">{selectedImage.title}</h3>
                <div className="flex items-center justify-center text-gray-300">
                  <FaMapMarkerAlt className="mr-2 text-[#EABF1D]" />
                  <span>{selectedImage.location}</span>
                </div>
                <p className="mt-2 text-gray-400">
                  {currentIndex + 1} of {filteredImages.length}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}