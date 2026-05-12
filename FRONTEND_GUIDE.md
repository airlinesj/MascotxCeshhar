# SafeVoice mHealth Frontend - Next.js App Router

## 🚀 Overview

This document provides a comprehensive guide to the **SafeVoice mHealth** frontend built with **Next.js 13+ (App Router)**, **React 18**, **Tailwind CSS**, **Framer Motion**, and **TypeScript**.

The frontend delivers a youth-oriented, high-end user experience with glassmorphism design, smooth animations, and privacy-first features for university students exploring HIV prevention and contraception options.

---

## 📁 Project Structure

```
frontend/
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Root layout with App Router setup
│   │   ├── page.tsx                # Landing page (Smart Decision Hub)
│   │   └── dashboard/
│   │       └── page.tsx            # Dashboard page
│   ├── components/
│   │   ├── VoiceButton.tsx         # Voice capture with Framer Motion
│   │   ├── Dashboard.tsx           # Main dashboard component
│   │   ├── ChatInterface.tsx       # AI Decision Aid chatbot
│   │   ├── PreventionDirectory.tsx # Prevention options with accordion
│   │   ├── ServiceDirectory.tsx    # Clinic finder component
│   │   ├── SmartDecisionHub.tsx    # Landing hub navigation
│   │   ├── SkeletonLoader.tsx      # Shimmer skeleton loaders
│   │   ├── BlurredContent.tsx      # Privacy peek feature
│   │   ├── CovertModeToggle.tsx    # Covert/privacy mode switch
│   │   ├── GamifiedAdherence.tsx   # Progress tracking
│   │   ├── BlurredData.tsx         # Blurred sensitive data
│   │   ├── SmartInsights.tsx       # Smart recommendations
│   │   ├── MicrophoneComponent.tsx # Voice recording UI
│   │   ├── PrescriptionConfirmCard.tsx
│   │   └── ClinicCard.tsx
│   ├── context/
│   │   └── appStore.ts            # Zustand global state
│   ├── hooks/
│   │   └── useAudio.ts            # Custom audio/media hooks
│   ├── styles/
│   │   └── globals.css            # Global animations & glassmorphism
│   └── utils/
│       ├── apiClient.ts           # API integration
│       └── encryption.ts          # Encryption utilities
├── tailwind.config.js              # Enhanced Tailwind config
├── next.config.js                  # Next.js configuration
└── tsconfig.json                   # TypeScript config
```

---

## 🎨 Visual Identity & Design System

### Color Palette
- **Primary (Teal)**: `#14b8a6` - Soft, approachable, calming
- **Secondary (Deep Teal)**: `#0f766e` - Professional, trustworthy
- **Accent (Coral)**: `#ef4444` - Warm, energetic, youth-friendly
- **Success (Green)**: `#10b981` - Positive, confirmatory

### Design Features

#### 1. **Glassmorphism Cards**
```tsx
// Automatically applied via Tailwind utilities
<div className="glass-card p-6 rounded-2xl">
  {/* Content */}
</div>
```
- Semi-transparent backdrop blur effect
- 1px teal border for subtle definition
- Rounded corners (24px)
- Light shadow

#### 2. **Custom Animations**

**Shimmer Loader** (skeleton loader)
```css
@keyframes shimmer {
  0% { background-position: -1000px 0; }
  100% { background-position: 1000px 0; }
}
```

**Morphing Circle Pulse** (voice button)
```css
@keyframes morphing-circle {
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.15); opacity: 0.7; }
}
```

**Wave Animation** (processing state)
```css
@keyframes wave {
  0% { background-position: 0 0; }
  100% { background-position: 1000px 0; }
}
```

---

## 📱 Core Components

### 1. **VoiceButton Component** (`components/VoiceButton.tsx`)

The intelligent voice capture button with advanced Framer Motion animations.

**Features:**
- ✅ Morphing pulse animation (concentric rings)
- ✅ Wave animation during processing
- ✅ Recording timer display
- ✅ State transitions: idle → recording → processing
- ✅ Microphone permissions handling
- ✅ Success checkmark animation

**Usage:**
```tsx
import { VoiceButton } from '@/components/VoiceButton';

<VoiceButton
  onTranscriptionComplete={(text) => console.log(text)}
  isProcessing={false}
  disabled={false}
/>
```

**Props:**
- `onTranscriptionComplete`: Callback when voice is processed
- `isProcessing?`: Boolean showing if data is being processed
- `disabled?`: Disable button during API calls

---

### 2. **Dashboard Component** (`components/Dashboard.tsx`)

Comprehensive dashboard with tab-based navigation.

**Features:**
- 📊 Multi-tab interface (Chatbot, Directory, Services, Progress)
- 🔄 Tab switching with Framer Motion transitions
- 📱 Responsive mobile sidebar
- 🎯 Covert mode integration
- ⏱️ Loading states with skeleton loaders
- 📈 Personal wellness timeline
- 🏆 Adherence stats display

**Usage:**
```tsx
import { Dashboard } from '@/components/Dashboard';

export default function DashboardPage() {
  return <Dashboard covertMode={true} />;
}
```

---

### 3. **ChatInterface Component** (`components/ChatInterface.tsx`)

AI Decision Aid chatbot for health queries.

**Features:**
- 💬 Real-time message display
- 🎤 Voice input via VoiceButton
- 📝 Text input capability
- ✨ Loading indicators with dot animation
- 🎯 Suggested questions quick-access
- 🤖 AI response generation (mock)
- 📅 Timestamp tracking

**Usage:**
```tsx
import { ChatInterface } from '@/components/ChatInterface';

<ChatInterface covertMode={true} />
```

---

### 4. **PreventionDirectory Component** (`components/PreventionDirectory.tsx`)

Interactive accordion system for prevention options.

**Options Included:**
- **PrEP** (Pre-Exposure Prophylaxis)
- **PEP** (Post-Exposure Prophylaxis)
- **Long-Acting Injectables**
- **Contraceptive Implants**
- **IUDs** (Intrauterine Devices)

**Per Option:**
- 📋 Usage instructions
- ✅ Effectiveness rates
- ⚠️ Common side effects (as tags)
- 💰 Cost & availability
- 🔗 Links to resources

**Features:**
- 🎯 Accordion open/close with smooth height animation
- 📊 Staggered entrance animations
- 🎨 Color-coded side effect tags
- 📱 Responsive grid layout

---

### 5. **ServiceDirectory Component** (`components/ServiceDirectory.tsx`)

Clinic finder with filtering and location-based sorting.

**Features:**
- 📍 Campus filtering (All, Main, East, West, City)
- 🏥 Service filtering (multi-select)
- 📊 Sorting by distance
- ⭐ Rating display
- 📞 Direct call links
- 🎯 Walking hours & coordination info
- 🏆 Service badges

**Data Included:**
- Distance from campus
- Available services
- Operating hours
- Phone numbers
- Rating/reviews

---

### 6. **SmartDecisionHub Component** (`components/SmartDecisionHub.tsx`)

Landing page hero section with navigation cards.

**Features:**
- 🎯 Three main navigation cards (Chatbot, Directory, Services)
- 🌈 Gradient backgrounds with hover effects
- ✨ Animated icons with rotation
- 📦 Trust badges (Confidential, Evidence-Based, Student-Focused)
- 🎁 Feature highlights section
- 📋 FAQ accordion
- 🎨 CTA section with privacy info

---

### 7. **SkeletonLoader Component** (`components/SkeletonLoader.tsx`)

Data-heavy section loaders with shimmer effect.

**Types:**
- `card`: Full-width card (default)
- `circle`: Avatar-style circle
- `line`: Thin line loader
- `text-block`: Multi-line text placeholder

**Usage:**
```tsx
<SkeletonLoader type="card" height="h-48" count={3} />
<SkeletonLoader type="text-block" width="w-full" />
```

---

### 8. **BlurredContent Component** (`components/BlurredContent.tsx`)

Privacy-first component with peek feature.

**Features:**
- 👁️ Toggle blur/reveal on click
- 🎯 Hover to reveal support
- 🏷️ Type-specific blur patterns
- 📱 Tooltip on hover
- ✨ Smooth transitions

**Types:**
- `date`: Shows `••/••/••••`
- `medication`: Shows `••••••••`
- `generic`: Character-by-character blur

**Usage:**
```tsx
<BlurredContent 
  content="2024-12-15"
  type="date"
  isBlurred={true}
/>
```

---

## 🎬 Framer Motion Animations

### Global Animation Patterns

#### 1. **Staggered Entry Animations**
```tsx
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
```

#### 2. **Morphing Pulse Animation**
```tsx
const pulseVariants = {
  initial: { scale: 1, opacity: 0 },
  animate: {
    scale: [1, 1.3, 1],
    opacity: [1, 0.5, 0],
    transition: {
      duration: 1.5,
      repeat: Infinity,
      ease: 'easeOut'
    }
  }
};
```

#### 3. **Wave Animation**
```tsx
const waveVariants = {
  initial: { scaleX: 0 },
  animate: {
    scaleX: 1,
    transition: {
      duration: 1.5,
      repeat: Infinity,
      ease: 'easeInOut'
    }
  }
};
```

---

## 🔐 Privacy & Covert Mode

### Covert Mode Features
When enabled, the app:
- ✅ Changes medical jargon to wellness terms
- ✅ Switches UI language contextually
- ✅ Maintains full functionality
- ✅ Toggles instantly

**Examples:**
- "Voice Logger" → "Health Notes"
- "Clinic Locator" → "Wellness Centers"
- "Prevention" → "Options"

### Global State (Zustand)
```typescript
const { covertMode, setCovertMode } = useAppStore();
```

---

## 🎯 Mock Data Integration

### Default Responses
The ChatInterface uses mock AI responses based on keywords:

```typescript
const AI_RESPONSES = {
  prep: 'PrEP is a daily pill...',
  pep: 'PEP is emergency medication...',
  pregnant: 'If you\'re pregnant...',
  side_effects: 'Different methods have...',
  cost: 'Cost varies by...',
  default: 'I\'m here to help...'
};
```

### Mock Clinics
ServiceDirectory includes 4 mock clinics with:
- Distance calculations
- Service listings
- Operating hours
- Contact information

### Personal Wellness Timeline
Mock events showing:
- Today: Started journey
- Yesterday: Explored options
- 3 days ago: Found services

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Development Server
```bash
npm run dev
```

Visit `http://localhost:3000`

### 3. Build Production
```bash
npm run build
npm start
```

### 4. Type Checking
```bash
npm run type-check
```

---

## 📱 Responsive Design

The frontend is fully responsive:
- **Mobile** (< 640px): Single column, collapsible sidebar
- **Tablet** (640px-1024px): Two columns
- **Desktop** (> 1024px): Three+ columns

### Key Breakpoints
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px

---

## 🔄 State Management

### Zustand Store (`context/appStore.ts`)

```typescript
export const useAppStore = create((set) => ({
  userId: null,
  userProfile: null,
  covertMode: true,
  adherenceStats: null,
  currentPrescription: null,
  
  setUserId: (userId) => set({ userId }),
  setUserProfile: (profile) => set({ userProfile: profile }),
  setCovertMode: (enabled) => set({ covertMode: enabled }),
  setAdherenceStats: (stats) => set({ adherenceStats: stats }),
  setCurrentPrescription: (prescription) => set({ currentPrescription: prescription })
}));
```

---

## 🎨 Tailwind CSS Extensions

### Custom Utilities
- `.glass-card` - Glassmorphism effect
- `.glass-card-dark` - Darker glassmorphism
- `.glass-button` - Interactive glass button
- `.skeleton-loader` - Shimmer effect
- `.morphing-pulse` - Pulse animation
- `.wave-animation` - Wave effect
- `.float-animation` - Float effect
- `.glow-effect` - Glow animation

### Custom Colors
```javascript
safevoice: {
  teal: { 50, 100, 200, ... 900 },
  coral: { 50, 100, 200, ... 900 },
  primary, secondary, accent, success, warning, danger
}
```

---

## 🐛 Troubleshooting

### Microphone Access Issues
- Ensure HTTPS in production
- Check browser permissions
- Test with `getUserMedia()` API

### Animation Stutter
- Use `will-change` CSS property sparingly
- Enable GPU acceleration via `transform`
- Reduce animation complexity on low-end devices

### Mobile Performance
- Lazy load components with `dynamic` import
- Use `Code Splitting` for route components
- Monitor bundle size with `next/bundle-analyzer`

---

## 📚 API Integration

Replace mock responses with real API calls:

```typescript
const handleSendMessage = async (message: string) => {
  // Replace mock with:
  const response = await fetch('/api/chat', {
    method: 'POST',
    body: JSON.stringify({ message })
  });
  const data = await response.json();
  return data.response;
};
```

---

## ✨ Future Enhancements

- [ ] Real-time chat with WebSocket
- [ ] Voice-to-text transcription API
- [ ] Map integration for clinic locator
- [ ] User authentication & profiles
- [ ] Appointment booking system
- [ ] Data export feature
- [ ] Multi-language support
- [ ] Push notifications
- [ ] Dark mode toggle
- [ ] Accessibility improvements (WCAG 2.1 AA)

---

## 📞 Support

For questions or issues:
1. Check this documentation
2. Review component prop comments
3. Check GitHub issues
4. Open a new issue with reproduction steps

---

## 📄 License

Part of the MASCOT Hackathon project. Built with ❤️ for student health.
