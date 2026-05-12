const mongoose = require('mongoose');

/**
 * Clinic Schema
 * Stores testing and contraceptive centers with geospatial data
 */
const ClinicSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      index: true
    },
    type: {
      type: [String],
      enum: ['hiv-testing', 'contraception', 'sexual-health', 'general-health'],
      required: true
    },
    address: {
      street: String,
      city: String,
      state: String,
      zipCode: String,
      country: String
    },
    location: {
      type: {
        type: String,
        enum: ['Point'],
        default: 'Point'
      },
      coordinates: {
        type: [Number], // [longitude, latitude]
        required: true
      }
    },
    phone: String,
    website: String,
    email: String,
    hours: {
      monday: String,
      tuesday: String,
      wednesday: String,
      thursday: String,
      friday: String,
      saturday: String,
      sunday: String
    },
    servicesOffered: [String],
    acceptsInsurance: Boolean,
    freeServices: Boolean,
    walkInAvailable: Boolean,
    requiresAppointment: Boolean,
    languages: [String],
    rating: {
      type: Number,
      min: 0,
      max: 5,
      default: 0
    },
    reviewCount: Number,
    confidentialityNotes: String,
    universityPartner: String,
    createdAt: { type: Date, default: Date.now }
  },
  {
    collection: 'clinics'
  }
);

// Create geospatial index
ClinicSchema.index({ location: '2dsphere' });

module.exports = mongoose.model('Clinic', ClinicSchema);
