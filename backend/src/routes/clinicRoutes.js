const express = require('express');
const mockData = require('../utils/mockData');

const router = express.Router();

/**
 * Calculate distance between two coordinates using Haversine formula
 * Returns distance in kilometers
 */
function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371; // Earth's radius in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c; // Distance in km
}

/**
 * GET /api/clinics/nearby
 * Find nearby clinics using geospatial filtering
 * Query params: latitude, longitude, maxDistance (km, default 5)
 */
router.get('/nearby', async (req, res) => {
  try {
    const { latitude, longitude, maxDistance = 5 } = req.query;

    if (!latitude || !longitude) {
      return res.status(400).json({
        error: 'latitude and longitude query parameters are required'
      });
    }

    const userLat = parseFloat(latitude);
    const userLon = parseFloat(longitude);
    const maxDist = parseFloat(maxDistance);

    if (isNaN(userLat) || isNaN(userLon) || isNaN(maxDist)) {
      return res.status(400).json({
        error: 'Invalid latitude, longitude, or maxDistance values'
      });
    }

    // Filter clinics by distance using Haversine formula
    const nearbyClinics = mockData.mockClinics
      .map(clinic => {
        const clinicLat = clinic.location.coordinates[1];
        const clinicLon = clinic.location.coordinates[0];
        const distance = calculateDistance(userLat, userLon, clinicLat, clinicLon);
        return {
          ...clinic,
          distance: parseFloat(distance.toFixed(2))
        };
      })
      .filter(clinic => clinic.distance <= maxDist)
      .sort((a, b) => a.distance - b.distance)
      .slice(0, 10); // Limit to 10 results

    res.status(200).json({
      success: true,
      count: nearbyClinics.length,
      clinics: nearbyClinics
    });
  } catch (error) {
    console.error('Clinic search error:', error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * GET /api/clinics/by-university
 * Find clinics partnered with specific universities
 */
router.get('/by-university', async (req, res) => {
  try {
    const { university } = req.query;

    if (!university) {
      return res.status(400).json({ error: 'university query parameter is required' });
    }

    const clinics = mockData.mockClinics.filter(clinic =>
      clinic.universityPartner && clinic.universityPartner.toLowerCase().includes(university.toLowerCase())
    );

    res.status(200).json({
      success: true,
      count: clinics.length,
      clinics
    });
  } catch (error) {
    console.error('University clinic search error:', error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * GET /api/clinics
 * Get all clinics (unfiltered)
 */
router.get('/', async (req, res) => {
  try {
    res.status(200).json({
      success: true,
      count: mockData.mockClinics.length,
      clinics: mockData.mockClinics
    });
  } catch (error) {
    console.error('Clinic list error:', error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * POST /api/clinics/:clinicId/appointment
 * Book an appointment at a clinic
 */
router.post('/:clinicId/appointment', async (req, res) => {
  try {
    const { clinicId } = req.params;
    const { userId, preferredDate, preferredTime, reason } = req.body;

    if (!userId || !preferredDate || !preferredTime || !reason) {
      return res.status(400).json({
        error: 'userId, preferredDate, preferredTime, and reason are required'
      });
    }

    const clinic = mockData.mockClinics.find(c => c._id === clinicId);

    if (!clinic) {
      return res.status(404).json({ error: 'Clinic not found' });
    }

    // Store appointment in mock data
    const appointment = {
      id: `apt-${Date.now()}`,
      clinicId,
      userId,
      preferredDate,
      preferredTime,
      reason,
      status: 'pending',
      createdAt: new Date()
    };

    if (!mockData.appointments) {
      mockData.appointments = [];
    }
    mockData.appointments.push(appointment);

    res.status(201).json({
      success: true,
      message: 'Appointment requested',
      appointment
    });
  } catch (error) {
    console.error('Appointment booking error:', error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * GET /api/clinics/:clinicId/services
 * Get services offered by a specific clinic
 */
router.get('/:clinicId/services', async (req, res) => {
  try {
    const { clinicId } = req.params;

    const clinic = mockData.mockClinics.find(c => c._id === clinicId);

    if (!clinic) {
      return res.status(404).json({ error: 'Clinic not found' });
    }

    res.status(200).json({
      success: true,
      clinicId: clinic._id,
      name: clinic.name,
      services: clinic.servicesOffered || []
    });
  } catch (error) {
    console.error('Services retrieval error:', error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * GET /api/clinics/:id
 * Get details for a specific clinic
 */
router.get('/:id', async (req, res) => {
  try {
    const clinic = mockData.mockClinics.find(c => c._id === req.params.id);

    if (!clinic) {
      return res.status(404).json({ error: 'Clinic not found' });
    }

    res.status(200).json({
      success: true,
      clinic
    });
  } catch (error) {
    console.error('Clinic detail error:', error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
