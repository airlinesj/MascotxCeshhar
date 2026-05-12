# SafeVoice Frontend Integration Guide

## 🔗 Connecting to Backend

This guide shows how to integrate the frontend with your Node.js backend at `http://localhost:5000`.

### Environment Setup

Create `.env.local` in the frontend directory:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_APP_ENV=development
```

### API Client Utility (`src/utils/apiClient.ts`)

Update to include all endpoints:

```typescript
import axios from 'axios';

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add request/response interceptors for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export const API = {
  // User Management
  getUserProfile: (userId: string) => 
    apiClient.get(`/api/users/${userId}/profile`),
  
  updateUserProfile: (userId: string, data: any) => 
    apiClient.put(`/api/users/${userId}/profile`, data),

  // Voice Processing
  processVoice: (transcription: string, userId: string) => 
    apiClient.post('/api/voice/process', {
      transcription,
      userId,
      timestamp: new Date().toISOString()
    }),

  // Health Data
  getHealthInsights: (userId: string) => 
    apiClient.get(`/api/users/${userId}/insights`),

  // Adherence Tracking
  getAdherenceStats: (userId: string) => 
    apiClient.get(`/api/users/${userId}/adherence`),

  confirmPrescription: (userId: string, medications: string[], dosages: string) => 
    apiClient.post(`/api/users/${userId}/prescriptions/confirm`, {
      medications,
      dosages,
      timestamp: new Date().toISOString()
    }),

  // Clinic Services
  findNearbyClinics: (lat: number, lon: number, radiusKm: number = 5) => 
    apiClient.get('/api/clinics/nearby', {
      params: { latitude: lat, longitude: lon, radius: radiusKm }
    }),

  getClinicDetails: (clinicId: string) => 
    apiClient.get(`/api/clinics/${clinicId}`),

  // Chat/AI
  chat: (userId: string, message: string) => 
    apiClient.post('/api/chat', {
      userId,
      message,
      timestamp: new Date().toISOString()
    })
};

export default apiClient;
```

### Integration Points

#### 1. **ChatInterface - Connect to AI Backend**

Replace mock responses in `components/ChatInterface.tsx`:

```typescript
const handleSendMessage = async (message: string) => {
  if (!message.trim()) return;

  const userMsg: Message = {
    id: Date.now().toString(),
    type: 'user',
    content: message,
    timestamp: new Date()
  };

  setMessages((prev) => [...prev, userMsg]);
  setInputValue('');
  setIsLoadingResponse(true);

  try {
    // Replace mock with real API call
    const response = await API.chat(userId, message);
    
    const aiMsg: Message = {
      id: (Date.now() + 1).toString(),
      type: 'ai',
      content: response.data.reply,
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, aiMsg]);
  } catch (error) {
    console.error('Chat error:', error);
    // Show error message to user
  } finally {
    setIsLoadingResponse(false);
  }
};
```

#### 2. **VoiceButton - Connect to Voice Processing**

Update `components/VoiceButton.tsx`:

```typescript
const handleAudioProcessing = async (audioBlob: Blob) => {
  setIsProcessingState(true);

  try {
    // Send audio to backend for transcription and processing
    const formData = new FormData();
    formData.append('audio', audioBlob, 'recording.wav');
    formData.append('userId', userId);

    const response = await apiClient.post(
      '/api/voice/process-audio',
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      }
    );

    // Extract entities from response
    const { transcription, extracted } = response.data;
    
    setIsProcessingState(false);
    setShowWaveform(false);
    
    // Pass to parent with full data
    onTranscriptionComplete(transcription);
  } catch (error) {
    console.error('Audio processing error:', error);
    setIsProcessingState(false);
    alert('Error processing audio. Please try again.');
  }
};
```

#### 3. **ServiceDirectory - Load Real Clinic Data**

Update `components/ServiceDirectory.tsx`:

```typescript
useEffect(() => {
  const loadClinics = async () => {
    try {
      // Get user's location (with permission)
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(async (position) => {
          const { latitude, longitude } = position.coords;
          
          const response = await API.findNearbyClinics(latitude, longitude, 10);
          setFilteredClinics(response.data.clinics);
        });
      }
    } catch (error) {
      console.error('Error loading clinics:', error);
      // Use mock data as fallback
    }
  };

  loadClinics();
}, []);
```

#### 4. **Dashboard - Load User Data**

Update `components/Dashboard.tsx`:

```typescript
useEffect(() => {
  const loadDashboardData = async () => {
    try {
      setIsLoading(true);
      const userId = localStorage.getItem('userId') || generateNewUserId();

      // Load all dashboard data in parallel
      const [profileRes, statsRes, insightsRes] = await Promise.all([
        API.getUserProfile(userId),
        API.getAdherenceStats(userId),
        API.getHealthInsights(userId)
      ]);

      setUserProfile(profileRes.data.profile);
      setAdherenceStats(statsRes.data.stats);
      setInsights(insightsRes.data.insights);
    } catch (error) {
      console.error('Dashboard load error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  loadDashboardData();
}, []);
```

---

## 🔐 Authentication & Security

### Optional: Add Token-Based Auth

```typescript
// Add to apiClient initialization
const token = localStorage.getItem('authToken');
if (token) {
  apiClient.defaults.headers.common['Authorization'] = `Bearer ${token}`;
}

// Store token after login
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      // Handle token refresh or redirect to login
      localStorage.removeItem('authToken');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);
```

### Encryption for Sensitive Data

```typescript
import CryptoJS from 'crypto-js';

const ENCRYPTION_KEY = process.env.NEXT_PUBLIC_ENCRYPTION_KEY || 'default-key';

export const encryptData = (data: any) => {
  return CryptoJS.AES.encrypt(
    JSON.stringify(data),
    ENCRYPTION_KEY
  ).toString();
};

export const decryptData = (encrypted: string) => {
  const bytes = CryptoJS.AES.decrypt(encrypted, ENCRYPTION_KEY);
  return JSON.parse(bytes.toString(CryptoJS.enc.Utf8));
};

// Use in API calls for sensitive data:
confirmPrescription: (userId: string, data: any) => 
  apiClient.post(
    `/api/users/${userId}/prescriptions/confirm`,
    { encryptedData: encryptData(data) }
  )
```

---

## 📊 Data Flow Example

### Voice Recording → Processing → Display

```
User presses VoiceButton
    ↓
Recording starts (microphone)
    ↓
User releases button
    ↓
Audio sent to /api/voice/process-audio
    ↓
Backend extracts medical entities
    ↓
Response returned with:
  - transcription: "I want PrEP"
  - extracted: { medications: [...], dosages: [...] }
    ↓
Frontend displays PrescriptionConfirmCard
    ↓
User confirms
    ↓
POST /api/prescriptions/confirm
    ↓
Health points awarded
    ↓
Adherence stats updated
```

---

## ⚙️ Backend API Endpoints Required

### Users
- `GET /api/users/:userId/profile`
- `PUT /api/users/:userId/profile`
- `GET /api/users/:userId/adherence`
- `GET /api/users/:userId/insights`

### Voice Processing
- `POST /api/voice/process` (text input)
- `POST /api/voice/process-audio` (audio blob)

### Prescriptions
- `POST /api/users/:userId/prescriptions/confirm`
- `GET /api/users/:userId/prescriptions`

### Clinics
- `GET /api/clinics/nearby?latitude=X&longitude=Y&radius=5`
- `GET /api/clinics/:id`

### Chat/AI
- `POST /api/chat` (message: string, userId: string)

---

## 🧪 Testing

### Mock Data for Development

```typescript
// Temporarily disable API calls for development
const USE_MOCK_DATA = process.env.NEXT_PUBLIC_USE_MOCK === 'true';

export const API = {
  getUserProfile: USE_MOCK_DATA 
    ? async () => ({ data: { success: true, profile: MOCK_PROFILE } })
    : (userId) => apiClient.get(`/api/users/${userId}/profile`)
};
```

### Postman Collection

Import this into Postman for testing:

```json
{
  "info": {
    "name": "SafeVoice API",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Get User Profile",
      "request": {
        "method": "GET",
        "url": "{{base_url}}/api/users/user_123/profile"
      }
    },
    {
      "name": "Process Voice",
      "request": {
        "method": "POST",
        "url": "{{base_url}}/api/voice/process",
        "body": {
          "raw": "{\"transcription\": \"I want PrEP\", \"userId\": \"user_123\"}"
        }
      }
    }
  ]
}
```

---

## 🚀 Deployment

### Environment Variables (Production)

```env
NEXT_PUBLIC_API_URL=https://api.safevoice.com
NEXT_PUBLIC_APP_ENV=production
NEXT_PUBLIC_ENCRYPTION_KEY=<production-key>
```

### Docker Build

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

---

## 📝 Notes

- Always validate user input on the frontend
- Use CORS properly in backend for local development
- Implement rate limiting for API endpoints
- Log errors for debugging without exposing sensitive data
- Use HTTPS in production
- Consider implementing caching for clinic data

---

For more details, see `FRONTEND_GUIDE.md` and backend documentation.
