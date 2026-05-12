const express = require('express');
const cors = require('cors');
require('dotenv').config();

// Import routes
const voiceRoutes = require('./routes/voiceRoutes');
const userRoutes = require('./routes/userRoutes');
const clinicRoutes = require('./routes/clinicRoutes');
const adherenceRoutes = require('./routes/adherenceRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Note: Using mock data instead of MongoDB for development
console.log('✓ Using mock in-memory data (no MongoDB required)');

// Routes
app.use('/api/voice', voiceRoutes);
app.use('/api/user', userRoutes);
app.use('/api/clinics', clinicRoutes);
app.use('/api/adherence', adherenceRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'SafeVoice Backend Active', timestamp: new Date() });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(err.status || 500).json({
    error: err.message || 'Internal Server Error',
    timestamp: new Date()
  });
});

app.listen(PORT, () => {
  console.log(`🚀 SafeVoice Backend running on port ${PORT}`);
});
