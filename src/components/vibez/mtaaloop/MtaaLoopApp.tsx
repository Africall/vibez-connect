import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Pages
import MtaaLoopLanding from './pages/MtaaLoopLanding';

// Lazy load other pages for better performance
const MtaaLoopLogin = React.lazy(() => import('./pages/MtaaLoopLogin'));
const MtaaLoopRegister = React.lazy(() => import('./pages/MtaaLoopRegister'));
const MtaaLoopDashboard = React.lazy(() => import('./pages/MtaaLoopDashboard'));
const MtaaLoopChat = React.lazy(() => import('./pages/MtaaLoopChat'));
const MtaaLoopProfile = React.lazy(() => import('./pages/MtaaLoopProfile'));
const MtaaLoopAdmin = React.lazy(() => import('./pages/MtaaLoopAdmin'));

// Loading component for lazy loaded pages
const PageLoader = () => (
  <div className="min-h-screen bg-background flex items-center justify-center">
    <div className="flex flex-col items-center gap-4">
      <div className="w-12 h-12 border-4 border-mtaaloop-coral/30 border-t-mtaaloop-coral rounded-full animate-spin" />
      <p className="text-muted-foreground">Loading...</p>
    </div>
  </div>
);

/**
 * MtaaLoop App Component
 * 
 * This is the main router component for the MtaaLoop section of the application.
 * It handles all routes under /vibez/mtaaloop/*
 * 
 * To use this in your main App.tsx, add the following route:
 * 
 * ```tsx
 * import MtaaLoopApp from '@/components/vibez/mtaaloop/MtaaLoopApp';
 * 
 * // In your Routes:
 * <Route path="/vibez/mtaaloop/*" element={<MtaaLoopApp />} />
 * ```
 * 
 * Or for standalone usage:
 * ```tsx
 * import MtaaLoopApp from '@/components/vibez/mtaaloop/MtaaLoopApp';
 * 
 * // Wrap with BrowserRouter
 * <BrowserRouter>
 *   <MtaaLoopApp />
 * </BrowserRouter>
 * ```
 */
const MtaaLoopApp = () => {
  return (
    <React.Suspense fallback={<PageLoader />}>
      <Routes>
        {/* Landing Page */}
        <Route path="/" element={<MtaaLoopLanding />} />
        
        {/* Auth Pages */}
        <Route path="/login" element={<MtaaLoopLogin />} />
        <Route path="/register" element={<MtaaLoopRegister />} />
        
        {/* Protected Pages */}
        <Route path="/dashboard" element={<MtaaLoopDashboard />} />
        <Route path="/chat" element={<MtaaLoopChat />} />
        <Route path="/chat/:matchId" element={<MtaaLoopChat />} />
        <Route path="/profile" element={<MtaaLoopProfile />} />
        
        {/* Admin Page */}
        <Route path="/admin" element={<MtaaLoopAdmin />} />
        
        {/* Catch all - redirect to landing */}
        <Route path="*" element={<Navigate to="/vibez/mtaaloop" replace />} />
      </Routes>
    </React.Suspense>
  );
};

export default MtaaLoopApp;
