/**
 * MtaaLoop - Standalone Entry Point
 * 
 * This file provides a complete standalone MtaaLoop application that can be
 * integrated into any React application using React Router.
 * 
 * INTEGRATION OPTIONS:
 * 
 * Option 1: As a nested route in existing App.tsx
 * ================================================
 * 
 * ```tsx
 * // In your main App.tsx
 * import { BrowserRouter, Routes, Route } from 'react-router-dom';
 * import MtaaLoopApp from '@/components/vibez/mtaaloop/MtaaLoopApp';
 * 
 * function App() {
 *   return (
 *     <BrowserRouter>
 *       <Routes>
 *         // ... your other routes
 *         <Route path="/vibez/mtaaloop/*" element={<MtaaLoopApp />} />
 *       </Routes>
 *     </BrowserRouter>
 *   );
 * }
 * ```
 * 
 * Option 2: As a completely independent application
 * =================================================
 * 
 * ```tsx
 * // Create a new main.tsx or index.tsx
 * import React from 'react';
 * import ReactDOM from 'react-dom/client';
 * import { BrowserRouter } from 'react-router-dom';
 * import MtaaLoopStandalone from '@/components/vibez/mtaaloop/MtaaLoopStandalone';
 * import '@/index.css'; // Your global styles
 * 
 * ReactDOM.createRoot(document.getElementById('root')!).render(
 *   <React.StrictMode>
 *     <BrowserRouter>
 *       <MtaaLoopStandalone />
 *     </BrowserRouter>
 *   </React.StrictMode>
 * );
 * ```
 * 
 * REQUIRED DEPENDENCIES:
 * ======================
 * - react >= 18.0.0
 * - react-dom >= 18.0.0
 * - react-router-dom >= 6.0.0
 * - @supabase/supabase-js >= 2.0.0
 * - lucide-react >= 0.300.0
 * - sonner >= 1.0.0
 * - tailwindcss >= 3.0.0
 * 
 * TAILWIND CONFIG:
 * ================
 * Add these custom colors to your tailwind.config.js:
 * 
 * ```js
 * theme: {
 *   extend: {
 *     colors: {
 *       'mtaaloop-coral': '#FF6B6B',
 *       'mtaaloop-teal': '#4ECDC4',
 *       'mtaaloop-online': '#22C55E',
 *       'mtaaloop-notification': '#EF4444',
 *     }
 *   }
 * }
 * ```
 * 
 * ENVIRONMENT VARIABLES:
 * ======================
 * VITE_SUPABASE_URL=your_supabase_url
 * VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
 * VITE_MAPBOX_ACCESS_TOKEN=your_mapbox_token (optional, for location)
 */

import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'sonner';

// Pages
import MtaaLoopLanding from './pages/MtaaLoopLanding';
import MtaaLoopLogin from './pages/MtaaLoopLogin';
import MtaaLoopRegister from './pages/MtaaLoopRegister';
import MtaaLoopDashboard from './pages/MtaaLoopDashboard';
import MtaaLoopChat from './pages/MtaaLoopChat';
import MtaaLoopProfile from './pages/MtaaLoopProfile';
import MtaaLoopAdmin from './pages/MtaaLoopAdmin';

/**
 * MtaaLoopStandalone Component
 * 
 * A complete standalone MtaaLoop application with all routes and features.
 * Includes the Sonner toast provider for notifications.
 */
const MtaaLoopStandalone = () => {
  return (
    <>
      {/* Toast Notifications */}
      <Toaster 
        position="top-right"
        toastOptions={{
          style: {
            background: 'hsl(var(--card))',
            color: 'hsl(var(--foreground))',
            border: '1px solid hsl(var(--border))',
          },
        }}
      />
      
      {/* Main Routes */}
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<MtaaLoopLanding />} />
        <Route path="/login" element={<MtaaLoopLogin />} />
        <Route path="/register" element={<MtaaLoopRegister />} />
        
        {/* Protected Routes */}
        <Route path="/dashboard" element={<MtaaLoopDashboard />} />
        <Route path="/chat" element={<MtaaLoopChat />} />
        <Route path="/chat/:matchId" element={<MtaaLoopChat />} />
        <Route path="/profile" element={<MtaaLoopProfile />} />
        
        {/* Admin Routes */}
        <Route path="/admin" element={<MtaaLoopAdmin />} />
        
        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
};

export default MtaaLoopStandalone;
