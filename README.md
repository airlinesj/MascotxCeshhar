# SafeVoice mHealth Platform
## A Privacy-First Digital Health Tool for HIV & Pregnancy Prevention

This is a comprehensive, mobile-first platform designed for the **MASCOT Hackathon** to support university students' sexual health decisions with **100% privacy protection**.

---

## 🎯 Features

### 🔐 **Privacy-First Architecture**
- **AES-256-GCM Encryption**: All health data encrypted at rest in MongoDB
- **Covert Mode**: Instantly switch UI to generic wellness app language ("Daily Wellness" instead of "HIV Prevention")
- **Blurred Data Display**: Sensitive information hidden until user clicks to reveal
- **Encrypted Voice Logs**: All transcriptions securely stored

### 🎤 **Voice-to-Prescription System**
- **NLP Parser**: Automatically extracts medication names, dosages, and start dates from voice notes
- **Smart Confirmation**: AI-generated prescription cards for user review
- **Real-time Transcription**: Voice recording with loading states and animations

### 💪 **Gamified Adherence**
- **Streak Tracking**: Rewards consistent medication adherence
- **Health Points System**: Earn points for logging doses
- **Achievement Badges**: "Week Warrior", "Century Club", "Perfect Score", etc.
- **Smart Insights**: Context-aware reminders (exam weeks, travel, stress periods)

### 📍 **Clinic Locator**
- **Geospatial Queries**: Find nearest sexual health, testing, and contraceptive centers
- **University Partnerships**: Pre-loaded clinics for each campus
- **Detailed Info**: Hours, services, free options, and confidentiality notes

### 📊 **Smart Dashboard**
- Real-time adherence analytics
- Predictive notifications based on lifestyle patterns
- Privacy-respecting profile management

---

## 🏗️ Project Structure

```
safevoice-mhealth/
├── backend/                      # Node.js/Express Server
│   ├── src/
│   │   ├── index.js             # Main Express app
│   │   ├── utils/
│   │   │   └── encryption.js    # AES-256-GCM encryption service
│   │   ├── models/
│   │   │   ├── UserHealthProfile.js  # Mongoose schema
│   │   │   └── Clinic.js        # Clinic geospatial schema
│   │   ├── routes/
│   │   │   ├── voiceRoutes.js   # Voice processing & confirmation
│   │   │   ├── userRoutes.js    # Profile & settings
│   │   │   ├── clinicRoutes.js  # Clinic finder
│   │   │   └── adherenceRoutes.js # Stats & gamification
│   │   └── nlp/
│   │       └── healthParser.js  # NLP entity extraction
│   ├── package.json
│   ├── .env.example
│   └── tsconfig.json
│
└── frontend/                     # Next.js React App
    ├── src/
    │   ├── pages/
    │   │   ├── index.tsx        # Main dashboard page
    │   │   └── _app.tsx         # Next.js app wrapper
    │   ├── components/
    │   │   ├── MicrophoneComponent.tsx      # Voice recorder
    │   │   ├── PrescriptionConfirmCard.tsx  # Extracted data display
    │   │   ├── BlurredData.tsx             # Privacy toggle
    │   │   ├── SmartInsights.tsx           # Recommendations
    │   │   ├── GamifiedAdherence.tsx       # Streak & points
    │   │   ├── CovertModeToggle.tsx        # Privacy mode toggle
    │   │   └── ClinicCard.tsx              # Clinic information
    │   ├── context/
    │   │   └── appStore.ts      # Zustand global state
    │   ├── utils/
    │   │   └── apiClient.ts     # API service layer
    │   └── styles/
    │       └── globals.css      # Tailwind & custom styles
    ├── public/
    ├── package.json
    ├── next.config.js
    ├── tailwind.config.js
    └── tsconfig.json
```

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** 16+ & npm 8+
- **MongoDB** (local or cloud - MongoDB Atlas recommended)
- **Git**

### Backend Setup

```bash
cd backend
npm install

# Copy environment variables
cp .env.example .env

# Generate encryption key (run in Node REPL)
# const crypto = require('crypto');
# console.log(crypto.randomBytes(32).toString('hex'));
# Paste the result into ENCRYPTION_KEY in .env

# Start development server
npm run dev
```

Backend runs on `http://localhost:5000`

**Environment Variables**:
```env
MONGODB_URI=mongodb://localhost:27017/safevoice
PORT=5000
ENCRYPTION_KEY=your-64-char-hex-key-here
FRONTEND_URL=http://localhost:3000
```

### Frontend Setup

```bash
cd frontend
npm install

# Create .env.local (optional, defaults to localhost:5000)
echo "NEXT_PUBLIC_API_URL=http://localhost:5000" > .env.local

# Start development server
npm run dev
```

Frontend runs on `http://localhost:3000`

---

## 🔑 Key Components Explained

### 1. **Encryption Service** (`backend/src/utils/encryption.js`)

Uses **AES-256-GCM** (Galois/Counter Mode) for authenticated encryption:

```javascript
const encryption = new EncryptionService(process.env.ENCRYPTION_KEY);

// Encrypt
const encrypted = encryption.encryptObject({
  medications: ['PrEP'],
  dosage: '1 tablet daily',
  startDate: '2024-01-15'
});

// Decrypt (only when authorized)
const decrypted = encryption.decryptObject(encrypted);
```

**Why GCM?**
- Provides both confidentiality AND authenticity
- Detects tampering automatically
- Industry standard (used by TLS, Signal, etc.)

---

### 2. **NLP Parser** (`backend/src/nlp/healthParser.js`)

Extracts medical entities from voice transcriptions:

```javascript
const parser = new HealthNLPParser();
const result = parser.parseVoiceTranscript(
  'Started PrEP today, one tablet, with food'
);

// Returns:
{
  medications: ['prep'],
  dosages: ['one tablet'],
  startDates: [],
  context: { exam: false, travel: true },
  confidence: 0.92
}
```

**Patterns recognized:**
- Medication names (PrEP, Truvada, contraceptives, etc.)
- Dosages (mg, tablets, ml, frequency)
- Dates and time references
- Lifestyle context (exam week, travel, illness, stress)

---

### 3. **Mongoose UserHealthProfile Schema**

```javascript
{
  userId: String (indexed, unique),
  encryptedPrescription: {
    iv: String,
    encryptedData: String,
    authTag: String,
    algorithm: 'aes-256-gcm'
  },
  reminderFrequency: 'once-daily' | 'twice-daily' | 'custom',
  adherenceScore: Number (0-100),
  currentStreak: Number,
  longestStreak: Number,
  healthPoints: Number,
  lifestyleContext: [{
    type: 'exam-week' | 'travel' | 'illness' | 'stress',
    startDate: Date,
    endDate: Date,
    notes: String
  }],
  voiceLogs: [{ transcription, extractedEntities, confidence }],
  intakeLogs: [{ date, medicationName, confirmed, method }],
  privacySettings: { allowGeolocation, allowDataAnalytics, shareWithClinic }
}
```

---

### 4. **Voice Processing Route**

```
POST /api/voice/process
```

**Request:**
```json
{
  "transcription": "Started PrEP, one tablet daily with breakfast",
  "userId": "user_abc123"
}
```

**Response:**
```json
{
  "success": true,
  "extracted": {
    "medications": ["prep"],
    "dosages": ["one tablet daily"],
    "startDates": [],
    "context": { "exam": false, "travel": false }
  },
  "validation": {
    "isComplete": true,
    "confidence": 0.92,
    "needsManualReview": false
  }
}
```

---

### 5. **Covert Mode**

Instantly transforms the UI to look like a generic wellness app:

**Normal Mode:**
- "HIV Prevention" → Covert: "Daily Wellness"
- "PrEP" → "Vitamin P"
- "Contraception" → "Wellness Plan"

**No data is deleted** - just UI labels change. All functionality intact.

---

## 📍 Clinic Finder (Geospatial Queries)

Uses MongoDB's **2dsphere index** for distance calculations:

```
GET /api/clinics/nearby?latitude=-33.8688&longitude=151.2093&maxDistance=5000&type=hiv-testing
```

Returns clinics within 5km with details:
- Address & directions
- Opening hours
- Free services availability
- Confidentiality notes
- University partnerships

---

## 🏆 Gamification System

### Streaks
- Increment daily for logged medications
- Reset on missed days
- Tracked: current + longest

### Health Points
- +10 for confirming prescription
- +5 for manual intake log
- +3 for voice confirmation
- Redeem badges at milestones (500+ = Health Champion)

### Badges
- 🔥 **Week Warrior**: 7-day streak
- ⭐ **Month Master**: 30-day streak
- 💯 **Century Club**: 100-day streak
- ✅ **Perfect Score**: 90% adherence
- 🏆 **Health Champion**: 500+ points
- 💪 **Persistent**: 50+ longest streak

---

## 🔒 Security Checklist

- ✅ **Encryption**: AES-256-GCM for all sensitive data
- ✅ **Database**: Encrypted fields in MongoDB
- ✅ **CORS**: Configured for frontend origin
- ✅ **Privacy**: Optional data analytics & clinic sharing
- ✅ **Audit Trail**: Hashed event logging (no plaintext IDs)
- ✅ **Confidentiality**: Covert mode for public spaces

---

## 📚 API Endpoints

### Voice Management
- `POST /api/voice/process` - Transcribe & extract entities
- `POST /api/voice/confirm-prescription` - Save encrypted prescription
- `GET /api/voice/prescription/:userId` - Retrieve (decrypted)
- `POST /api/voice/log-intake` - Log daily medication

### User Profile
- `POST /api/user/register` - Create profile
- `GET /api/user/profile/:userId` - Get profile
- `PUT /api/user/settings/:userId` - Update preferences
- `PUT /api/user/context/:userId` - Add lifestyle context
- `GET /api/user/health-insights/:userId` - Get smart insights

### Clinics
- `GET /api/clinics/nearby` - Find nearby centers
- `GET /api/clinics/by-university` - Get university partners
- `GET /api/clinics/:id` - Get clinic details

### Adherence & Gamification
- `GET /api/adherence/stats/:userId` - Get streaks & points
- `GET /api/adherence/history/:userId` - Intake history

---

## 🧪 Testing the Voice Feature

1. Click **🎤 Voice Logger** tab
2. Click the microphone button
3. Say (or type for testing):
   ```
   "Started PrEP medication today, one tablet daily with food"
   ```
4. Click stop recording
5. Review extracted data
6. Click "Confirm" to save encrypted

---

## 🌍 Deployment

### Backend (Node.js)
```bash
# Build
npm install
npm run build

# Deploy to Heroku, Render, Railway, etc.
```

### Frontend (Next.js)
```bash
# Build
npm install
npm run build
npm start

# Deploy to Vercel, Netlify, etc.
```

---

## 🛠️ Development Tips

### Add New Medication Patterns
Edit `backend/src/nlp/healthParser.js`:
```javascript
this.medicationPatterns = [
  /\b(?:new-medication-name|alias)\b/gi,
  // ... existing patterns
];
```

### Change Covert Mode Labels
Edit `frontend/src/pages/index.tsx`:
```javascript
const getHeaderText = (key: string) => {
  const covertMap = {
    'HIV Prevention': 'Daily Wellness',
    // Add more mappings
  };
  return covertMap[key] || key;
};
```

### Add Clinic Data
```javascript
// backend/src/models/Clinic.js
// Use MongoDB geospatial import or API integration
const clinic = new Clinic({
  name: 'Campus Health Center',
  type: ['hiv-testing', 'contraception'],
  location: {
    type: 'Point',
    coordinates: [-33.8688, 151.2093]
  }
});
```

---

## 📖 References

- **Encryption**: [Node.js Crypto Documentation](https://nodejs.org/api/crypto.html)
- **Mongoose**: [Mongoose Documentation](https://mongoosejs.com/)
- **Next.js**: [Next.js Documentation](https://nextjs.org/docs)
- **Tailwind CSS**: [Tailwind Documentation](https://tailwindcss.com/docs)
- **Framer Motion**: [Framer Motion Docs](https://www.framer.com/motion/)

---

## 🤝 Contributing

This is a hackathon project. Contributions welcome! Please:
1. Create a feature branch
2. Add tests for new features
3. Submit a pull request

---

## 📄 License

MIT License - See LICENSE file for details

---

## ❤️ Acknowledgments

Built for the **MASCOT Hackathon** with a focus on privacy, accessibility, and empowerment for students navigating sexual health decisions.

**Remember:** This platform is designed with your privacy as the top priority. Your health data is encrypted, never shared without permission, and always under your control.

---

**Questions?** Open an issue or reach out to the development team.
