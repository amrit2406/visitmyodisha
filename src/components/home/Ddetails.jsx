// src/components/DestinationDetail.js
import React from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, Star, Clock, Camera, DollarSign, Info } from "lucide-react";
import { destinations } from "../../data/Ddetails";

const DestinationDetail = () => {
  const { id } = useParams();
  
  // Find the selected destination
  const destination = destinations.find(dest => dest.id === id);
  
  if (!destination) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Destination Not Found</h1>
          <p className="text-gray-600">The destination you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Banner */}
      <div className="relative h-96 md:h-[500px] overflow-hidden">
        <img 
          src={destination.img} 
          alt={destination.name} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-black/40 flex items-end">
          <div className="container mx-auto px-6 py-12 text-white">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <h1 className="text-4xl md:text-6xl font-bold mb-4">{destination.name}</h1>
              <div className="flex flex-wrap items-center gap-4 text-lg">
                <div className="flex items-center gap-2">
                  <MapPin size={20} className="text-[#EABF1D]" />
                  <span>{destination.location}</span>
                </div>
                <div className="flex items-center gap-1 text-[#ED1C24]">
                  <Star size={20} fill="currentColor" />
                  <span className="font-medium">{destination.rating}</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="container mx-auto max-w-7xl px-6 py-16">
        {/* About Section */}
        <section className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              About {destination.name}
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#EABF1D] to-[#ED1C24] rounded-full"></div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="prose prose-lg max-w-none"
              >
                <p className="text-gray-600 mb-6">
                  {destination.description}
                </p>
                <p className="text-gray-600 mb-6">
                  Located in the heart of {destination.location}, {destination.name} is one of the most remarkable destinations in the region. 
                  This stunning location offers visitors a unique blend of natural beauty, cultural significance, and historical importance.
                </p>
                <p className="text-gray-600">
                  Whether you're a history enthusiast, nature lover, or simply looking for a peaceful retreat, {destination.name} promises 
                  an unforgettable experience that will leave you with lasting memories.
                </p>
              </motion.div>
            </div>
            
            <div>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100"
              >
                <h3 className="text-xl font-bold text-gray-800 mb-4">Quick Facts</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="bg-[#ED1C24]/10 p-2 rounded-lg">
                      <MapPin size={20} className="text-[#ED1C24]" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Location</p>
                      <p className="font-medium">{destination.location}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className="bg-[#00A1E8]/10 p-2 rounded-lg">
                      <Star size={20} className="text-[#00A1E8]" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Rating</p>
                      <p className="font-medium">{destination.rating}/5</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className="bg-[#EABF1D]/10 p-2 rounded-lg">
                      <Clock size={20} className="text-[#EABF1D]" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Best Time to Visit</p>
                      <p className="font-medium">{destination.bestTimeToVisit}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className="bg-[#ED1C24]/10 p-2 rounded-lg">
                      <Camera size={20} className="text-[#ED1C24]" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Photography</p>
                      <p className="font-medium">{destination.photographyAllowed ? 'Allowed' : 'Not Allowed'}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className="bg-[#00A1E8]/10 p-2 rounded-lg">
                      <DollarSign size={20} className="text-[#00A1E8]" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Entry Fee</p>
                      <p className="font-medium">{destination.entryFee}</p>
                    </div>
                  </div>
                  
                  {destination.dressCode && (
                    <div className="flex items-center gap-3">
                      <div className="bg-[#EABF1D]/10 p-2 rounded-lg">
                        <Info size={20} className="text-[#EABF1D]" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Dress Code</p>
                        <p className="font-medium">{destination.dressCode}</p>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Full Details Section */}
        <section className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Full Details
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#00A1E8] to-[#007AB3] rounded-full"></div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100"
            >
              <h3 className="text-xl font-bold text-gray-800 mb-4">Historical Significance</h3>
              <p className="text-gray-600">
                {destination.historicalSignificance}
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100"
            >
              <h3 className="text-xl font-bold text-gray-800 mb-4">Cultural Importance</h3>
              <p className="text-gray-600">
                {destination.culturalImportance}
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100"
            >
              <h3 className="text-xl font-bold text-gray-800 mb-4">Natural Beauty</h3>
              <p className="text-gray-600">
                {destination.naturalBeauty}
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100"
            >
              <h3 className="text-xl font-bold text-gray-800 mb-4">Visitor Information</h3>
              <p className="text-gray-600">
                {destination.visitorInformation}
              </p>
            </motion.div>
          </div>
        </section>

        {/* Nearby Attractions Section */}
        <section>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Nearby Attractions
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#EABF1D] to-[#ED1C24] rounded-full"></div>
          </motion.div>

          {destination.nearbyAttractions && destination.nearbyAttractions.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {destination.nearbyAttractions.map((attraction, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white rounded-xl shadow-md p-4 border border-gray-100 text-center hover:shadow-lg transition-shadow duration-300"
                >
                  <div className="bg-[#00A1E8]/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                    <MapPin size={20} className="text-[#00A1E8]" />
                  </div>
                  <h3 className="font-medium text-gray-800">{attraction}</h3>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-600">No nearby attractions information available.</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default DestinationDetail;