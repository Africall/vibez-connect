import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { ApartmentProvider } from "./contexts/ApartmentContext";

createRoot(document.getElementById("root")!).render(
  <ApartmentProvider>
    <App />
  </ApartmentProvider>
);
