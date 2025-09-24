import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { FaCalendarAlt, FaUser, FaArrowLeft, FaQuoteLeft, FaShareAlt, FaFacebook, FaTwitter, FaLinkedin, FaWhatsapp, FaClock } from "react-icons/fa";
import { motion } from "framer-motion";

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

const BlogPost = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { post } = location.state || {};

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-white">
        <div className="text-center p-10 bg-white rounded-2xl shadow-lg max-w-md border border-gray-100">
          <div className="w-16 h-16 bg-[#00A1E8]/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <FaQuoteLeft className="text-[#00A1E8] text-2xl" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Post Not Found</h2>
          <p className="text-gray-600 mb-6">The blog post you're looking for doesn't exist.</p>
          <motion.button
            onClick={() => navigate("/blog")}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-[#00A1E8] to-[#0080C6] text-white px-6 py-3 rounded-xl font-medium transition-all"
          >
            <FaArrowLeft className="text-sm" />
            <span>Back to Blog</span>
          </motion.button>
        </div>
      </div>
    );
  }

  const shareUrl = window.location.href;
  const shareText = `Check out this article: ${post.title}`;

  const shareOnFacebook = () => {
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`, '_blank');
  };

  const shareOnTwitter = () => {
    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`, '_blank');
  };

  const shareOnLinkedIn = () => {
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`, '_blank');
  };

  const shareOnWhatsApp = () => {
    window.open(`https://wa.me/?text=${encodeURIComponent(shareText + ' ' + shareUrl)}`, '_blank');
  };

  return (
    <>
      {/* Blog Post Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-gray-50 to-white overflow-hidden">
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
        
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <motion.button
            onClick={() => navigate("/blog")}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="inline-flex items-center gap-2 text-[#00A1E8] hover:text-[#0080C6] mb-8 transition-colors duration-300 group"
          >
            <FaArrowLeft className="group-hover:-translate-x-1 transition-transform" />
            <span>Back to Blog</span>
          </motion.button>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <div className="inline-flex items-center gap-2 bg-[#EABF1D]/10 text-[#EABF1D] text-sm font-medium px-4 py-2 rounded-full mb-6">
                <FaClock className="text-sm" />
                <span>{post.readTime || '5 min read'}</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                {post.title}
              </h1>
              
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                {post.description}
              </p>
              
              <div className="flex flex-wrap items-center gap-6 text-gray-600 mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-[#00A1E8]/10 flex items-center justify-center">
                    <FaUser className="text-[#00A1E8]" />
                  </div>
                  <div>
                    <span className="font-medium block">Written by</span>
                    <span className="text-gray-900">{post.author}</span>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-[#ED1C24]/10 flex items-center justify-center">
                    <FaCalendarAlt className="text-[#ED1C24]" />
                  </div>
                  <div>
                    <span className="font-medium block">Published on</span>
                    <span className="text-gray-900">{post.date}</span>
                  </div>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative"
            >
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-[#EABF1D]/20 rounded-lg transform rotate-12 z-0"></div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-[#00A1E8]/20 rounded-lg transform -rotate-12 z-0"></div>
              <img
                src={post.imageUrl}
                alt={post.title}
                className="w-full h-96 object-cover rounded-2xl shadow-xl border-4 border-white relative z-10"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Blog Content */}
      <section className="max-w-4xl mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl shadow-lg p-8 md:p-12 border border-gray-100"
        >
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 leading-relaxed text-lg mb-6 whitespace-pre-line">
              {post.content}
            </p>
          </div>
          
          {/* Tags */}
          {post.category && (
            <div className="mt-12 pt-8 border-t border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Tags</h3>
              <div className="flex flex-wrap gap-2">
                <span className="bg-[#00A1E8]/10 text-[#00A1E8] px-4 py-2 rounded-full text-sm font-medium">
                  {post.category}
                </span>
                <span className="bg-[#EABF1D]/10 text-[#EABF1D] px-4 py-2 rounded-full text-sm font-medium">
                  Odisha Travel
                </span>
                <span className="bg-[#ED1C24]/10 text-[#ED1C24] px-4 py-2 rounded-full text-sm font-medium">
                  Travel Tips
                </span>
              </div>
            </div>
          )}
          
          {/* Share Buttons */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Share this article</h3>
            <div className="flex gap-4">
              <motion.button
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={shareOnFacebook}
                className="w-12 h-12 rounded-full bg-[#3b5998] flex items-center justify-center text-white transition-all"
                aria-label="Share on Facebook"
              >
                <FaFacebook />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={shareOnTwitter}
                className="w-12 h-12 rounded-full bg-[#1da1f2] flex items-center justify-center text-white transition-all"
                aria-label="Share on Twitter"
              >
                <FaTwitter />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={shareOnLinkedIn}
                className="w-12 h-12 rounded-full bg-[#0077b5] flex items-center justify-center text-white transition-all"
                aria-label="Share on LinkedIn"
              >
                <FaLinkedin />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={shareOnWhatsApp}
                className="w-12 h-12 rounded-full bg-[#25d366] flex items-center justify-center text-white transition-all"
                aria-label="Share on WhatsApp"
              >
                <FaWhatsapp />
              </motion.button>
            </div>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <button
            onClick={() => navigate("/blog")}
            className="inline-flex items-center gap-2 border-2 border-[#00A1E8] text-[#00A1E8] px-6 py-3 rounded-xl font-medium transition-all duration-300 hover:bg-[#00A1E8] hover:text-white"
          >
            <FaArrowLeft className="text-sm" />
            <span>Back to Blog</span>
          </button>
        </motion.div>
      </section>

      {/* Related Posts Section */}
      {/* <section className="max-w-7xl mx-auto px-6 py-20 bg-gray-50 rounded-3xl mt-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900">You might also like</h2>
          <div className="h-1.5 w-20 bg-[#EABF1D] rounded-full mx-auto mt-4"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[1, 2, 3].map((item) => (
            <motion.div
              key={item}
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl shadow-md overflow-hidden transition-all duration-300"
            >
              <div className="h-48 bg-gradient-to-r from-[#00A1E8] to-[#EABF1D] opacity-70"></div>
              <div className="p-6">
                <h3 className="font-semibold text-gray-900 mb-2">Exploring Odisha's Hidden Treasures</h3>
                <p className="text-gray-600 text-sm mb-4">Discover the lesser-known wonders of this beautiful state</p>
                <button className="text-[#00A1E8] text-sm font-medium hover:text-[#0080C6] transition-colors">
                  Read More →
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section> */}
    </>
  );
};

export default BlogPost;