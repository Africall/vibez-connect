// src/main.tsx
// Polyfill `global` and `process` for certain browser bundles (randombytes/simple-peer)
(window as any).global = window as any;
import { Buffer } from 'buffer';
(window as any).Buffer = Buffer;
import process from 'process/browser';
(window as any).process = process;
import 'webrtc-adapter';

import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { PusherProvider } from "./contexts/PusherContext.tsx";  // <-- ADD THIS

createRoot(document.getElementById("root")!).render(
  <PusherProvider>
    <App />
  </PusherProvider>
);
