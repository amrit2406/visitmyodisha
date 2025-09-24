// src/components/TourPackageDetail.js
import React from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, Clock, Star, DollarSign, MessageCircle } from "lucide-react";
import { tours } from "../../data/Odtour";
import { destinations } from "../../data/Destination";
import { packages } from "../../data/Packages";

const TourList = () => {
  const { id } = useParams();

  // Find the selected tour
  const tour = tours.odisha?.find((tour) => tour.id === id);

  if (!tour) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">
            Tour Not Found
          </h1>
          <p className="text-gray-600">
            The tour you're looking for doesn't exist.
          </p>
        </div>
      </div>
    );
  }

  // Safely get category with fallback
  const category = tour.category ? tour.category.toLowerCase() : "";

  // Filter destinations based on tour category
  const tourDestinations = destinations.filter(
    (dest) => dest.category === category
  );

  // Filter packages based on tour category
  const tourPackages = packages.filter((pkg) => pkg.category === category);

  // Function to open WhatsApp with pre-filled message
  const openWhatsApp = (destinationName) => {
    const phoneNumber = "919337124745"; // Replace with your actual WhatsApp number
    const message = `Hi, I'm interested in learning more about ${destinationName}. Can you provide more details?`;
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
      message
    )}`;
    window.open(whatsappURL, "_blank");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Banner */}
      <div className="relative h-96 md:h-[500px] overflow-hidden">
        <img
          src={tour.img}
          alt={tour.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-black/40 flex items-end">
          <div className="container mx-auto px-6 py-12 text-white">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <h1 className="text-4xl md:text-6xl font-bold mb-4">
                {tour.name}
              </h1>
              <div className="flex flex-wrap items-center gap-4 text-lg">
                <div className="flex items-center gap-2">
                  <MapPin size={20} className="text-[#EABF1D]" />
                  <span>
                    {tour.start} → {tour.end}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={20} className="text-[#00A1E8]" />
                  <span>
                    {tour.days} Days / {tour.nights} Nights
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="container mx-auto max-w-7xl px-6 py-16">
        {/* Destinations Section */}
        <section className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Explore {tour.category || "Selected"} Destinations
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#EABF1D] to-[#ED1C24] mx-auto rounded-full"></div>
          </motion.div>

          {tourDestinations.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2">
              {tourDestinations.map((destination) => (
                <motion.div
                  key={destination.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  whileHover={{ y: -10 }}
                  className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 flex flex-col justify-between"
                >
                  {/* Image */}
                  <div className="h-40 sm:h-48 md:h-48 overflow-hidden">
                    <img
                      src={destination.img}
                      alt={destination.name}
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                    />
                  </div>

                  {/* Content */}
                  <div className="p-3 sm:p-4 flex flex-col flex-grow">
                    <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-1 sm:mb-2">
                      {destination.name}
                    </h3>
                    <p className="text-sm sm:text-base text-gray-600 mb-2 sm:mb-3">
                      {destination.description}
                    </p>

                    {/* Rating & Location */}
                    <div className="flex flex-wrap items-center justify-between text-sm sm:text-base">
                      <div className="flex items-center gap-1 text-[#ED1C24]">
                        <Star size={16} fill="currentColor" />
                        <span className="font-medium">
                          {destination.rating}
                        </span>
                      </div>
                      <div className="flex items-center gap-1 text-gray-500">
                        <MapPin size={16} />
                        <span>{destination.location}</span>
                      </div>
                    </div>

                    {/* Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3 mt-auto">
                      <button
                        onClick={() => openWhatsApp(destination.name)}
                        className="flex-1 flex items-center justify-center gap-2 bg-green-500 text-white py-2 rounded-xl font-medium hover:bg-green-600 transition-all duration-300 text-sm sm:text-base"
                      >
                        <MessageCircle size={16} /> Enquire
                      </button>
                      <Link
                        to={`/destination/${destination.id}`}
                        className="flex-1 flex items-center justify-center gap-2 border-2 border-gray-200 text-gray-700 py-2 rounded-xl font-medium hover:border-[#00A1E8] hover:text-[#00A1E8] hover:shadow-lg transition-all duration-300 text-sm sm:text-base"
                      >
                        View Details
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">
                No destinations found for this category.
              </p>
            </div>
          )}
        </section>

        {/* Packages Section */}
        <section>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              {tour.category || "Selected"} Tour Packages
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#00A1E8] to-[#007AB3] mx-auto rounded-full"></div>
          </motion.div>

          {tourPackages.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {tourPackages.map((pkg) => (
                <motion.div
                  key={pkg.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  whileHover={{ y: -10 }}
                  className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 flex flex-col"
                >
                  <div className="h-56 overflow-hidden">
                    <img
                      src={pkg.img}
                      alt={pkg.name}
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                    />
                  </div>
                  <div className="p-6 flex-grow">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-xl font-bold text-gray-800">
                        {pkg.name}
                      </h3>
                      <div className="flex items-center gap-1 bg-[#ED1C24]/10 text-[#ED1C24] px-2 py-1 rounded-full text-sm font-medium">
                        <Star size={14} fill="currentColor" />
                        <span>{pkg.rating}</span>
                      </div>
                    </div>

                    <div className="space-y-3 mb-6">
                      <div className="flex items-center gap-2 text-gray-600">
                        <Clock size={16} className="text-[#00A1E8]" />
                        <span>{pkg.duration}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <MapPin size={16} className="text-[#EABF1D]" />
                        <span>{pkg.destinations} Destinations</span>
                      </div>
                    </div>

                    {/* Package Highlights */}
                    <div className="mb-6">
                      <h4 className="font-medium text-gray-800 mb-2">
                        Highlights:
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {pkg.highlights?.slice(0, 3).map((highlight, index) => (
                          <span
                            key={index}
                            className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-full"
                          >
                            {highlight}
                          </span>
                        ))}
                        {pkg.highlights?.length > 3 && (
                          <span className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-full">
                            +{pkg.highlights.length - 3} more
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="mt-auto pt-4 border-t border-gray-100">
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="text-sm text-gray-500">Starting from</p>
                          <div className="flex items-center gap-1">
                            <DollarSign size={20} className="text-[#00A1E8]" />
                            <span className="text-2xl font-bold text-gray-800">
                              {pkg.price}
                            </span>
                            <span className="text-gray-500">/person</span>
                          </div>
                        </div>
                        <Link
                          to={`/package/${pkg.id}`}
                          className="bg-gradient-to-r from-[#ED1C24] to-[#B6161D] text-white px-5 py-2.5 rounded-xl font-medium hover:from-[#B6161D] hover:to-[#891116] transition-all duration-300"
                        >
                          View Details
                        </Link>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">
                No packages found for this category.
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default TourList;
