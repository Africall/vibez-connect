// src/main.tsx
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { PusherProvider } from "./contexts/PusherContext.tsx";  // <-- ADD THIS

createRoot(document.getElementById("root")!).render(
  <PusherProvider>
    <App />
  </PusherProvider>
);