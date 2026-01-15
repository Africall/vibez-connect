/**
 * Sample App.tsx for MtaaLoop Integration
 * 
 * This file demonstrates how to integrate MtaaLoop into your main application.
 * Copy and modify this based on your existing App.tsx structure.
 */

import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'sonner';

// MtaaLoop App (handles all /vibez/mtaaloop/* routes)
import MtaaLoopApp from '@/components/vibez/mtaaloop/MtaaLoopApp';

// Your other page imports would go here
// import HomePage from '@/pages/HomePage';
// import VibezApp from '@/components/vibez/VibezApp';

/**
 * Main Application Component
 * 
 * This is an example of how to structure your main App.tsx
 * to include MtaaLoop as an independent section.
 */
const App = () => {
  return (
    <BrowserRouter>
      {/* Global Toast Notifications */}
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

      <Routes>
        {/* 
          MtaaLoop Routes
          All routes under /vibez/mtaaloop/* are handled by MtaaLoopApp
          
          Available routes:
          - /vibez/mtaaloop - Landing page
          - /vibez/mtaaloop/login - Login page
          - /vibez/mtaaloop/register - Registration page
          - /vibez/mtaaloop/dashboard - User dashboard
          - /vibez/mtaaloop/chat - Chat list
          - /vibez/mtaaloop/chat/:matchId - Individual chat
          - /vibez/mtaaloop/profile - User profile
          - /vibez/mtaaloop/admin - Admin dashboard
        */}
        <Route path="/vibez/mtaaloop/*" element={<MtaaLoopApp />} />

        {/* 
          Legacy route redirect
          If you have users accessing /mtaaloop directly, redirect them
        */}
        <Route path="/mtaaloop/*" element={<Navigate to="/vibez/mtaaloop" replace />} />

        {/* 
          Your other routes go here
          Example:
          <Route path="/" element={<HomePage />} />
          <Route path="/vibez/*" element={<VibezApp />} />
        */}

        {/* Default redirect to MtaaLoop for demo purposes */}
        <Route path="/" element={<Navigate to="/vibez/mtaaloop" replace />} />
        
        {/* 404 Catch-all */}
        <Route path="*" element={<Navigate to="/vibez/mtaaloop" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
