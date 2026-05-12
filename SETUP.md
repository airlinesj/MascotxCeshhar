# SafeVoice mHealth Development Setup

Quick reference for running the platform locally.

## Prerequisites

- Node.js 16+ (download from nodejs.org)
- MongoDB (either local installation or MongoDB Atlas cloud)
- Git

## Installation Steps

### 1. Clone & Setup Project

```bash
cd safevoice-mhealth
```

### 2. Backend Setup

```bash
cd backend
npm install
```

**Generate encryption key** (run in terminal):
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

**Create `.env` file** in `backend/` folder:
```env
MONGODB_URI=mongodb://localhost:27017/safevoice
PORT=5000
ENCRYPTION_KEY=paste-the-key-from-above-here
FRONTEND_URL=http://localhost:3000
NODE_ENV=development
```

**Start backend server**:
```bash
npm run dev
```

✅ Backend ready at: http://localhost:5000

---

### 3. Frontend Setup

Open a **new terminal** window:

```bash
cd frontend
npm install
npm run dev
```

✅ Frontend ready at: http://localhost:3000

---

## Testing the Platform

1. **Open browser**: http://localhost:3000
2. **Navigate**: Click "Voice Logger" tab
3. **Test Voice Feature**: Click microphone and speak
4. **Check Dashboard**: View adherence streaks and health points
5. **Find Clinics**: Click "Clinics" to see geospatial search
6. **Covert Mode**: Toggle moon icon (bottom-right) to switch UI themes

---

## Key Files to Understand

| File | Purpose |
|------|---------|
| `backend/src/utils/encryption.js` | AES-256-GCM encryption service |
| `backend/src/nlp/healthParser.js` | Medical entity extraction from voice |
| `backend/src/models/UserHealthProfile.js` | MongoDB schema for health data |
| `backend/src/routes/voiceRoutes.js` | Voice processing endpoints |
| `frontend/src/pages/index.tsx` | Main dashboard page |
| `frontend/src/components/MicrophoneComponent.tsx` | Voice recording UI |
| `frontend/src/context/appStore.ts` | Global state management |

---

## Troubleshooting

### MongoDB Connection Error
```
Error: MongoDB connection failed
```
**Solution**: 
- Make sure MongoDB is running: `mongod`
- Or use MongoDB Atlas: Replace `MONGODB_URI` with your cloud connection string

### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::5000
```
**Solution**: Change `PORT` in `.env` to another value (e.g., 5001)

### Encryption Key Error
```
Error: Master key must be 64 hex characters
```
**Solution**: 
- Generate a new key: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`
- Update `ENCRYPTION_KEY` in `.env`

### Microphone Permission Error
```
Error: Microphone access denied
```
**Solution**: 
- Allow microphone permission when browser prompts
- Check browser settings: Settings > Privacy > Microphone

---

## Production Build

### Backend
```bash
cd backend
npm install
npm run build  # If using TypeScript
npm start
```

### Frontend
```bash
cd frontend
npm install
npm run build
npm start
```

---

## Database Setup (Optional - Seed Data)

To add sample clinics:

```bash
node -e "
const mongoose = require('mongoose');
require('dotenv').config();
const Clinic = require('./backend/src/models/Clinic');

mongoose.connect(process.env.MONGODB_URI);

const sampleClinic = new Clinic({
  name: 'Campus Sexual Health Center',
  type: ['hiv-testing', 'contraception'],
  address: { street: '123 Health St', city: 'Sydney' },
  location: { type: 'Point', coordinates: [151.2093, -33.8688] },
  phone: '(02) 1234 5678',
  freeServices: true,
  walkInAvailable: true
});

sampleClinic.save().then(() => {
  console.log('Clinic added!');
  mongoose.disconnect();
});
"
```

---

## Development Commands

### Backend
```bash
npm run dev          # Start with hot reload
npm run build        # Build for production
npm test             # Run tests
```

### Frontend
```bash
npm run dev          # Start dev server
npm run build        # Build for production
npm run lint         # Run linter
npm run type-check   # Check TypeScript
```

---

## Next Steps

1. ✅ Both servers running
2. 📱 Test voice recording
3. 💾 Confirm encrypted storage
4. 🎮 Check gamification features
5. 📍 Verify clinic locator
6. 🔐 Enable covert mode

---

## Need Help?

- Check error messages carefully
- Review `.env` file is properly configured
- Ensure MongoDB is accessible
- Verify ports are not in use (lsof -i :5000)
- Check frontend can reach backend at localhost:5000

---

Happy coding! 🚀
