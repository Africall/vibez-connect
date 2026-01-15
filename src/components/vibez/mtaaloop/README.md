# MtaaLoop - Neighbor Connection Platform

🏘️ MtaaLoop is a community-focused platform that connects neighbors through video chat, messaging, and interest-based matching. Built for Nairobi estates, it helps residents discover who lives next door and build meaningful friendships.

## 📁 Directory Structure

```
mtaaloop/
├── MtaaLoopApp.tsx          # Main router component (for nested routing)
├── MtaaLoopStandalone.tsx   # Standalone app with Toaster
├── App.example.tsx          # Example App.tsx integration
├── index.ts                 # Component exports
├── README.md                # This file
│
├── # Layout Components
├── MtaaLoopHeader.tsx       # Navigation header
├── MtaaLoopFooter.tsx       # Footer component
│
├── # Landing Page Sections
├── HeroSection.tsx          # Hero with phone mockup
├── CTASection.tsx           # Call-to-action section
├── TrustBadges.tsx          # Security/trust indicators
├── StatsBar.tsx             # Animated statistics
├── HowItWorks.tsx           # 3-step process
├── AppPreview.tsx           # App preview mockup
├── EstatesCovered.tsx       # Supported estates grid
├── Testimonials.tsx         # User testimonials
├── FAQ.tsx                  # FAQ accordion
│
├── # Feature Components
├── NeighborGrid.tsx         # Online neighbors display
├── RandomMatcher.tsx        # Random matching logic
├── ChatSidebar.tsx          # Chat messages sidebar
├── VideoChat.tsx            # Video chat component
├── RegistrationSteps.tsx    # Multi-step registration
├── MatchPreferences.tsx     # Match preferences form
├── ReportModal.tsx          # User reporting modal
│
└── pages/                   # Page components
    ├── MtaaLoopLanding.tsx  # Landing page
    ├── MtaaLoopLogin.tsx    # Login page
    ├── MtaaLoopRegister.tsx # Registration page
    ├── MtaaLoopDashboard.tsx# User dashboard
    ├── MtaaLoopChat.tsx     # Chat/messaging page
    ├── MtaaLoopProfile.tsx  # User profile page
    └── MtaaLoopAdmin.tsx    # Admin dashboard
```

## 🚀 Quick Start

### Option 1: Integration with Existing App

Add MtaaLoop to your existing React Router setup:

```tsx
// In your main App.tsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MtaaLoopApp from '@/components/vibez/mtaaloop/MtaaLoopApp';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Your other routes */}
        <Route path="/vibez/mtaaloop/*" element={<MtaaLoopApp />} />
      </Routes>
    </BrowserRouter>
  );
}
```

### Option 2: Standalone Deployment

For a completely independent deployment:

```tsx
// main.tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import MtaaLoopStandalone from '@/components/vibez/mtaaloop/MtaaLoopStandalone';
import '@/index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <MtaaLoopStandalone />
    </BrowserRouter>
  </React.StrictMode>
);
```

## 📦 Dependencies

Required packages:

```json
{
  "dependencies": {
    "react": "^18.0.0",
    "react-dom": "^18.0.0",
    "react-router-dom": "^6.0.0",
    "@supabase/supabase-js": "^2.0.0",
    "lucide-react": "^0.300.0",
    "sonner": "^1.0.0"
  },
  "devDependencies": {
    "tailwindcss": "^3.0.0",
    "@types/react": "^18.0.0",
    "@types/react-dom": "^18.0.0"
  }
}
```

Install with:

```bash
npm install react react-dom react-router-dom @supabase/supabase-js lucide-react sonner
npm install -D tailwindcss @types/react @types/react-dom
```

## 🎨 Tailwind Configuration

Add these custom colors to your `tailwind.config.js`:

```js
module.exports = {
  theme: {
    extend: {
      colors: {
        // MtaaLoop brand colors
        'mtaaloop-coral': '#FF6B6B',
        'mtaaloop-teal': '#4ECDC4',
        'mtaaloop-online': '#22C55E',
        'mtaaloop-notification': '#EF4444',
      }
    }
  }
}
```

## 🔐 Environment Variables

Create a `.env` file with:

```env
# Supabase (Required)
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key

# Mapbox (Optional - for location detection)
VITE_MAPBOX_ACCESS_TOKEN=your_mapbox_access_token
```

## 📍 Available Routes

| Route | Description |
|-------|-------------|
| `/vibez/mtaaloop` | Landing page |
| `/vibez/mtaaloop/login` | User login |
| `/vibez/mtaaloop/register` | New user registration |
| `/vibez/mtaaloop/dashboard` | User dashboard (protected) |
| `/vibez/mtaaloop/chat` | Chat list (protected) |
| `/vibez/mtaaloop/chat/:matchId` | Individual chat (protected) |
| `/vibez/mtaaloop/profile` | User profile (protected) |
| `/vibez/mtaaloop/admin` | Admin dashboard (admin only) |

## 🗃️ Supabase Schema

Required tables:

- `mtaaloop_profiles` - User profiles with estate, interests, online status
- `matches` - Match records between users
- `mtaaloop_messages` - Chat messages
- `mtaaloop_reports` - User reports

See [Supabase setup guide](./SUPABASE_SETUP.md) for full schema.

## 🎯 Features

- ✅ Landing page with hero section
- ✅ User registration with location detection
- ✅ Email/password authentication
- ✅ User dashboard
- ✅ Random neighbor matching
- ✅ Real-time chat messaging
- ✅ Video chat UI (WebRTC integration ready)
- ✅ User profile management
- ✅ Admin dashboard
- ✅ Report system
- ✅ Online status tracking
- ✅ Interest-based matching

## 📱 Responsive Design

MtaaLoop is fully responsive and optimized for:
- 📱 Mobile phones (320px+)
- 📱 Tablets (768px+)
- 💻 Desktops (1024px+)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

MIT License - See LICENSE file for details.

---

Built with ❤️ by Vibez Connect | Powered by AfriCall Solutions
