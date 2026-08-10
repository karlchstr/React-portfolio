import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

// Self-hosted fonts (see DESIGN_SPEC.md §2.2) — Geist for everything,
// Silkscreen as the pixel-font accent on the hero heading only.
import "@fontsource-variable/geist";
import "@fontsource/silkscreen";

import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
