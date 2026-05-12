'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { FiMapPin, FiPhone, FiClock, FiCheck } from 'react-icons/fi';

interface Clinic {
  id: string;
  name: string;
  campus: string;
  distance: number;
  address: string;
  phone: string;
  services: string[];
  hours: string;
  rating: number;
  coordination: string;
}

const MOCK_CLINICS: Clinic[] = [
  {
    id: '1',
    name: 'University Health Center',
    campus: 'Main Campus',
    distance: 0.5,
    address: '123 Campus Drive',
    phone: '+263 (0) 9 234 5678',
    services: ['PrEP', 'Contraception', 'STI Testing', 'General Health'],
    hours: 'Mon-Fri: 8am-5pm | Sat: 9am-1pm',
    rating: 4.8,
    coordination: 'Available'
  },
  {
    id: '2',
    name: 'Harare Family Planning Clinic',
    campus: 'City Center',
    distance: 2.3,
    address: '456 Health Street, Downtown',
    phone: '+263 (0) 9 876 5432',
    services: ['IUD', 'Implants', 'Injectable Contraception', 'PEP'],
    hours: 'Mon-Fri: 8am-6pm | Sat: 9am-2pm',
    rating: 4.6,
    coordination: 'Available'
  },
  {
    id: '3',
    name: 'Youth Health Initiative Clinic',
    campus: 'East Campus',
    distance: 1.8,
    address: '789 Youth Way',
    phone: '+263 (0) 9 555 6789',
    services: ['PrEP', 'PEP', 'Counseling', 'Condoms'],
    hours: 'Daily: 10am-8pm',
    rating: 4.9,
    coordination: 'Walk-ins Welcome'
  },
  {
    id: '4',
    name: 'Confidential Sexual Health Center',
    campus: 'West Campus',
    distance: 3.1,
    address: '321 Privacy Lane',
    phone: '+263 (0) 9 123 4567',
    services: ['All Contraception', 'PrEP', 'PEP', 'Anonymous Testing'],
    hours: 'Mon-Fri: 9am-5pm',
    rating: 4.7,
    coordination: 'Booking Required'
  }
];

const CAMPUSES = ['All Campuses', 'Main Campus', 'East Campus', 'West Campus', 'City Center'];

export const ServiceDirectory = () => {
  const [selectedCampus, setSelectedCampus] = useState('All Campuses');
  const [selectedServices, setSelectedServices] = useState<string[]>([]);

  const allServices = useMemo(
    () => Array.from(new Set(MOCK_CLINICS.flatMap((c) => c.services))),
    []
  );

  const filteredClinics = useMemo(() => {
    return MOCK_CLINICS.filter((clinic) => {
      const campusMatch = selectedCampus === 'All Campuses' || clinic.campus === selectedCampus;
      const serviceMatch =
        selectedServices.length === 0 ||
        selectedServices.some((service) => clinic.services.includes(service));

      return campusMatch && serviceMatch;
    }).sort((a, b) => a.distance - b.distance);
  }, [selectedCampus, selectedServices]);

  const toggleService = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service) ? prev.filter((s) => s !== service) : [...prev, service]
    );
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 }
    }
  };

  return (
    <motion.div
      className="w-full space-y-6"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Header */}
      <motion.div variants={itemVariants}>
        <h2 className="text-xl sm:text-2xl font-bold text-safevoice-secondary dark:text-safevoice-teal-400 mb-2">
          🏥 Find Services Near Me
        </h2>
        <p className="text-gray-700 dark:text-gray-300 text-sm sm:text-base">
          Locate confidential health services available on and around your campus
        </p>
      </motion.div>

      {/* Campus Filter */}
      <motion.div variants={itemVariants} className="glass-card dark:glass-card-dark p-3 sm:p-4">
        <h3 className="font-semibold text-safevoice-secondary dark:text-safevoice-teal-400 mb-2 sm:mb-3 text-sm sm:text-base">📍 Select Campus</h3>
        <div className="grid grid-cols-2 gap-2 md:grid-cols-5">
          {CAMPUSES.map((campus) => (
            <motion.button
              key={campus}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCampus(campus)}
              className={`px-2 sm:px-3 py-2 rounded-lg font-medium text-xs sm:text-sm transition-all ${
                selectedCampus === campus
                  ? 'bg-safevoice-primary dark:bg-safevoice-teal-600 text-white shadow-lg'
                  : 'bg-safevoice-teal-100 dark:bg-safevoice-teal-900/40 text-safevoice-secondary dark:text-safevoice-teal-300 hover:bg-safevoice-teal-200 dark:hover:bg-safevoice-teal-900/60'
              }`}
            >
              {campus}
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Service Filter */}
      <motion.div variants={itemVariants} className="glass-card dark:glass-card-dark p-3 sm:p-4">
        <h3 className="font-semibold text-safevoice-secondary dark:text-safevoice-teal-400 mb-2 sm:mb-3 text-sm sm:text-base">🎯 Filter by Services</h3>
        <div className="flex flex-wrap gap-2">
          {allServices.map((service) => (
            <motion.button
              key={service}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => toggleService(service)}
              className={`px-2 sm:px-3 py-1 rounded-full font-medium text-xs sm:text-sm transition-all ${
                selectedServices.includes(service)
                  ? 'bg-safevoice-primary dark:bg-safevoice-teal-600 text-white'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
              }`}
            >
              {service}
              {selectedServices.includes(service) && ' ✓'}
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Clinics List */}
      <motion.div variants={itemVariants} className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-safevoice-secondary dark:text-safevoice-teal-400 text-sm sm:text-base">
            Available Clinics ({filteredClinics.length})
          </h3>
          {filteredClinics.length > 0 && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-xs sm:text-sm text-gray-600 dark:text-gray-400"
            >
              Sorted by distance
            </motion.p>
          )}
        </div>

        {filteredClinics.length > 0 ? (
          <div className="grid gap-3 sm:gap-4 md:grid-cols-2">
            {filteredClinics.map((clinic, index) => (
              <motion.div
                key={clinic.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -4 }}
                className="glass-card dark:glass-card-dark p-4 sm:p-5 hover:shadow-xl transition-shadow cursor-pointer"
              >
                {/* Header */}
                <div className="mb-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="font-bold text-safevoice-secondary dark:text-safevoice-teal-400 text-base sm:text-lg">{clinic.name}</h4>
                      <p className="text-xs text-gray-600 dark:text-gray-400">{clinic.campus}</p>
                    </div>
                    <div className="flex items-center gap-1">
                      {[...Array(Math.floor(clinic.rating))].map((_, i) => (
                        <motion.span key={i} className="text-yellow-400">
                          ⭐
                        </motion.span>
                      ))}
                      <span className="text-xs sm:text-sm font-semibold text-gray-700 dark:text-gray-300">{clinic.rating}</span>
                    </div>
                  </div>

                  {/* Distance Badge */}
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="inline-block bg-safevoice-teal-100 dark:bg-safevoice-teal-900/40 text-safevoice-primary dark:text-safevoice-teal-400 px-2 sm:px-3 py-1 rounded-full text-xs font-semibold"
                  >
                    📍 {clinic.distance} km away
                  </motion.div>
                </div>

                {/* Contact Info */}
                <div className="space-y-2 mb-4 text-xs sm:text-sm">
                  <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                    <FiMapPin className="w-3 sm:w-4 h-3 sm:h-4 text-safevoice-primary dark:text-safevoice-teal-400 flex-shrink-0" />
                    <span>{clinic.address}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                    <FiPhone className="w-3 sm:w-4 h-3 sm:h-4 text-safevoice-primary dark:text-safevoice-teal-400 flex-shrink-0" />
                    <a href={`tel:${clinic.phone}`} className="hover:text-safevoice-primary dark:hover:text-safevoice-teal-300 font-medium">
                      {clinic.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                    <FiClock className="w-3 sm:w-4 h-3 sm:h-4 text-safevoice-primary dark:text-safevoice-teal-400 flex-shrink-0" />
                    <span className="text-xs">{clinic.hours}</span>
                  </div>
                </div>

                {/* Services */}
                <div className="mb-4">
                  <p className="text-xs font-semibold text-safevoice-secondary dark:text-safevoice-teal-400 mb-2">Services:</p>
                  <div className="flex flex-wrap gap-1">
                    {clinic.services.map((service) => (
                      <motion.span
                        key={service}
                        whileHover={{ scale: 1.05 }}
                        className={`inline-block px-2 py-1 rounded-lg text-xs font-medium ${
                          selectedServices.includes(service)
                            ? 'bg-safevoice-primary dark:bg-safevoice-teal-600 text-white'
                            : 'bg-safevoice-coral-100 dark:bg-safevoice-coral-900/30 text-safevoice-coral-700 dark:text-safevoice-coral-400'
                        }`}
                      >
                        {service}
                      </motion.span>
                    ))}
                  </div>
                </div>

                {/* CTA Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-2 px-3 sm:px-4 rounded-lg sm:rounded-xl bg-gradient-to-r from-safevoice-primary dark:from-safevoice-teal-600 to-safevoice-teal-400 dark:to-safevoice-teal-700 text-white font-semibold hover:shadow-lg transition-shadow flex items-center justify-center gap-2 text-xs sm:text-sm"
                >
                  <FiCheck className="w-3 sm:w-4 h-3 sm:h-4" />
                  {clinic.coordination === 'Walk-ins Welcome'
                    ? 'Walk In Now'
                    : 'Book Appointment'}
                </motion.button>
              </motion.div>
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="glass-card dark:glass-card-dark p-8 text-center"
          >
            <p className="text-gray-600 dark:text-gray-400 mb-3 text-sm sm:text-base">No clinics match your filters</p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              onClick={() => {
                setSelectedCampus('All Campuses');
                setSelectedServices([]);
              }}
              className="px-4 py-2 rounded-lg bg-safevoice-primary dark:bg-safevoice-teal-600 text-white font-medium hover:shadow-lg text-sm sm:text-base"
            >
              Reset Filters
            </motion.button>
          </motion.div>
        )}
      </motion.div>

      {/* Info Banner */}
      <motion.div
        variants={itemVariants}
        className="glass-card dark:glass-card-dark p-3 sm:p-4 bg-safevoice-coral-50/50 dark:bg-safevoice-coral-900/20 border-l-4 border-safevoice-coral-400 dark:border-safevoice-coral-600"
      >
        <p className="text-xs sm:text-sm text-safevoice-secondary dark:text-safevoice-coral-300">
          <strong>🔒 Privacy First:</strong> Your location data is never stored. All consultations are 
          completely confidential and free from judgment.
        </p>
      </motion.div>
    </motion.div>
  );
};
