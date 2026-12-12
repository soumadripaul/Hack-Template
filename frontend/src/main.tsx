import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";

/* Typography: exact reference font weights */
import "@fontsource/hind-siliguri/400.css";
import "@fontsource/hind-siliguri/500.css";
import "@fontsource/hind-siliguri/600.css";
import "@fontsource/anek-bangla/600.css";
import "@fontsource/anek-bangla/700.css";

/* Style cascade: Tailwind base -> Design tokens & animations -> Layout -> Landing */
import "./index.css";
import "./styles/theme.css";
import "./styles/layout.css";
import "./styles/landing.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
