// src/components/PackageDetail.js
import React from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, Clock, Star, DollarSign, Users, Check, X } from "lucide-react";
import { packages } from "../../data/Pdetails";

const PackageDetail = () => {
  const { id } = useParams();
  
  // Find the selected package
  const pkg = packages.find(p => p.id === id);
  
  if (!pkg) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Package Not Found</h1>
          <p className="text-gray-600">The package you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  // Package exclusions (constant for all packages)
  const packageExclusions = [
    "Airfare / Train fare",
    "Personal expenses such as laundry, telephone calls, tips, etc.",
    "Monument entrance fees (unless specified)",
    "Any meals not specified in inclusions",
    "Travel insurance",
    "Any other item not specified under inclusions"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Banner */}
      <div className="relative h-96 md:h-[500px] overflow-hidden">
        <img 
          src={pkg.img} 
          alt={pkg.name} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-black/40 flex items-end">
          <div className="container mx-auto px-6 py-12 text-white">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <h1 className="text-4xl md:text-6xl font-bold mb-4">{pkg.name}</h1>
              <div className="flex flex-wrap items-center gap-4 text-lg">
                <div className="flex items-center gap-2">
                  <Clock size={20} className="text-[#00A1E8]" />
                  <span>{pkg.duration}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin size={20} className="text-[#EABF1D]" />
                  <span>{pkg.destinations} Destinations</span>
                </div>
                <div className="flex items-center gap-1 text-[#ED1C24]">
                  <Star size={20} fill="currentColor" />
                  <span className="font-medium">{pkg.rating}</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="container mx-auto max-w-7xl px-6 py-16">
        {/* Overview Section */}
        <section className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Overview
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#EABF1D] to-[#ED1C24] rounded-full"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100"
          >
            <p className="text-gray-600 text-lg leading-relaxed">
              {pkg.overview}
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
              <div className="flex items-center gap-3">
                <div className="bg-[#00A1E8]/10 p-3 rounded-lg">
                  <Clock size={24} className="text-[#00A1E8]" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Duration</p>
                  <p className="font-medium">{pkg.duration}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="bg-[#EABF1D]/10 p-3 rounded-lg">
                  <MapPin size={24} className="text-[#EABF1D]" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Destinations</p>
                  <p className="font-medium">{pkg.destinations} Places</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="bg-[#ED1C24]/10 p-3 rounded-lg">
                  <Star size={24} className="text-[#ED1C24]" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Rating</p>
                  <p className="font-medium">{pkg.rating}/5</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="bg-[#00A1E8]/10 p-3 rounded-lg">
                  <DollarSign size={24} className="text-[#00A1E8]" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Starting From</p>
                  <p className="font-medium">₹{pkg.price}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Detailed Itinerary Section */}
        <section className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Detailed Itinerary
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#00A1E8] to-[#007AB3] rounded-full"></div>
          </motion.div>

          <div className="space-y-6">
            {pkg.itinerary.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100"
              >
                <div className="flex">
                  <div className="bg-gradient-to-b from-[#00A1E8] to-[#007AB3] text-white p-6 flex flex-col items-center justify-center min-w-[150px]">
                    <span className="text-2xl font-bold">{item.day}</span>
                  </div>
                  <div className="p-6 flex-grow">
                    <h3 className="text-xl font-bold text-gray-800 mb-2">{item.title}</h3>
                    <p className="text-gray-600">{item.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Package Includes & Excludes Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Package Includes */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                Package Includes
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-[#EABF1D] to-[#ED1C24] rounded-full"></div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
              <ul className="space-y-4">
                {pkg.inclusions.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="bg-green-100 p-1 rounded-full mt-1">
                      <Check size={16} className="text-green-600" />
                    </div>
                    <span className="text-gray-600">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Package Excludes */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                Package Excludes
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-[#ED1C24] to-[#B6161D] rounded-full"></div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
              <ul className="space-y-4">
                {packageExclusions.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="bg-red-100 p-1 rounded-full mt-1">
                      <X size={16} className="text-red-600" />
                    </div>
                    <span className="text-gray-600">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>

        {/* Gallery Section */}
        <section>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Gallery
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#00A1E8] to-[#007AB3] rounded-full"></div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {pkg.gallery.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="overflow-hidden rounded-2xl shadow-lg aspect-square group"
              >
                <img 
                  src={image} 
                  alt={`${pkg.name} Gallery ${index + 1}`} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default PackageDetail;