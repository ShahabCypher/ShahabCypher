import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import App from "./App.jsx";
import "./index.css";

// One-page site: any other path shows the home page at "/"
if (window.location.pathname !== "/") window.history.replaceState(null, "", "/");

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
