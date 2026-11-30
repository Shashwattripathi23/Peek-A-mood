import React from "react";
import { createRoot } from "react-dom/client";
import { Analytics } from "@vercel/analytics/react";
import App from "./App.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <>
    <App />
    {/* Visit counts, shown under Analytics in the Vercel project. */}
    <Analytics />
  </>
);
