import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { configureGsap } from "@/animations/gsap.ts";
import App from "@/App.tsx";
import "lenis/dist/lenis.css";
import "@/styles/reset.css";
import "@/styles/fonts.css";
import "@/styles/variables.css";
import "@/styles/global.css";

configureGsap();

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Root element #root was not found.");
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
