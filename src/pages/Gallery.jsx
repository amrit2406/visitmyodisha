import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaSearch, FaTimes, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import g1 from "../assets/g1.png";
import g2 from "../assets/g2.png";
import g3 from "../assets/g3.png";
import g4 from "../assets/g4.png";
import g5 from "../assets/g5.png";
import g6 from "../assets/g6.png";
import g7 from "../assets/g7.png";
import g8 from "../assets/g8.png";
import g9 from "../assets/g9.png";
import WhatsAppFloatingButton from "../components/WhatsAppFloatButton";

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

const images = [
  { id: 1, src: "https://images.unsplash.com/photo-1677211352662-30e7775c7ce8?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8a29uYXJrJTIwc3VuJTIwdGVtcGxlfGVufDB8fDB8fHww", title: "Majestic Himalayas", category: "nature" },
  { id: 2, src: "https://t3.ftcdn.net/jpg/05/38/02/60/360_F_538026078_jGMln4mnNelGLAcOm0xePdbj2zocIgoy.jpg", title: "Cultural Festival", category: "culture" },
  { id: 3, src: "https://media.istockphoto.com/id/1069137628/photo/top-of-the-jagannath-temple-puri-odisha-india.jpg?s=612x612&w=0&k=20&c=QIj54CAlnD_CKzb1roAVms9f2fdWnqwOb3BMSMvbee4=", title: "Tea Gardens", category: "nature" },
  { id: 4, src: "https://www.mappls.com/place/CFFF54_1684143725777_0.jpeg", title: "Ancient Temple", category: "heritage" },
  { id: 5, src: "https://t4.ftcdn.net/jpg/09/41/39/31/360_F_941393175_pjYut3FlwS4cDzzqrONavp0mt3PIgsT0.jpg", title: "Wildlife Safari", category: "wildlife" },
  { id: 6, src: "https://www.odishatourism.co/wp-content/uploads/2020/02/gopalpur-sea-beach-odisha.jpg", title: "River Cruise", category: "adventure" },
  { id: 7, src: "https://www.shutterstock.com/image-photo/morning-view-chandrabhaga-beach-waves-600nw-2330605601.jpg", title: "Local Cuisine", category: "culture" },
  { id: 8, src: "https://th-i.thgim.com/public/life-and-style/travel/q7bz6j/article36095460.ece/alternates/LANDSCAPE_1200/25mpDeomali1", title: "Sunset View", category: "nature" },
  // { id: 9, src: g9, title: "Traditional Dance", category: "culture" }
];

const categories = [
  { id: "all", name: "All Photos" },
  { id: "nature", name: "Nature" },
  { id: "culture", name: "Culture" },
  { id: "heritage", name: "Heritage" },
  { id: "wildlife", name: "Wildlife" },
  { id: "adventure", name: "Adventure" }
];

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const filteredImages = selectedCategory === "all"
    ? images
    : images.filter(img => img.category === selectedCategory);

  const openLightbox = (image, index) => {
    setSelectedImage(image);
    setCurrentIndex(index);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    document.body.style.overflow = 'auto';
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
    <main className="bg-white min-h-screen relative overflow-hidden">
      {/* Gallery Hero */}
      <section className="relative pt-32 pb-16 bg-gradient-to-br from-gray-50 to-white overflow-hidden">
        {/* Decorative elements */}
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

        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-block bg-white shadow-md backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium text-gray-800 mb-6 border border-gray-200"
          >
            TRAVEL MEMORIES
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6"
          >
            VisitMyOdisha <span className="text-[#00A1E8]">Gallery</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed"
          >
            A glimpse into the sights, colors, and adventures of Eastern India, captured through our travelers' lens.
          </motion.p>
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: "100px", opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="h-1.5 bg-[#EABF1D] rounded-full mx-auto mt-8"
          ></motion.div>
        </div>
      </section>

      {/* Category Filter */}
      {/* <section className="max-w-7xl mx-auto px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3"
        >
          {categories.map((category) => (
            <motion.button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                selectedCategory === category.id
                  ? "bg-gradient-to-r from-[#00A1E8] to-[#0080C6] text-white shadow-lg"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {category.name}
            </motion.button>
          ))}
        </motion.div>
      </section> */}

      {/* Image Grid */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >
          {filteredImages.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              viewport={{ once: true, margin: "-50px" }}
              className="relative overflow-hidden rounded-xl shadow-lg group cursor-pointer"
              onClick={() => openLightbox(image, index)}
            >
              <div className="aspect-w-4 aspect-h-3 relative">
                <img
                  src={image.src}
                  alt={image.title}
                  className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-4 left-4 right-4 text-center transform translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <h3 className="text-white font-bold text-lg">{image.title}</h3>
                  <div className="mt-1 flex items-center justify-center text-[#EABF1D] text-sm">
                    <FaSearch className="mr-1" />
                    <span>Click to view</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90"
        >
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors duration-300 z-50"
            aria-label="Close lightbox"
          >
            <FaTimes className="text-3xl" />
          </button>

          <button
            onClick={goToPrevious}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:text-gray-300 transition-colors duration-300 z-50"
            aria-label="Previous image"
          >
            <FaChevronLeft className="text-3xl" />
          </button>

          <button
            onClick={goToNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-gray-300 transition-colors duration-300 z-50"
            aria-label="Next image"
          >
            <FaChevronRight className="text-3xl" />
          </button>

          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="max-w-6xl w-full"
          >
            <img
              src={selectedImage.src}
              alt={selectedImage.title}
              className="max-h-[80vh] w-auto mx-auto rounded-lg shadow-2xl"
            />
            <div className="mt-4 text-center">
              <h3 className="text-white text-2xl font-bold">{selectedImage.title}</h3>
              <p className="text-[#EABF1D] mt-1">
                {currentIndex + 1} of {filteredImages.length}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}

      <WhatsAppFloatingButton />
    </main>
  );
}