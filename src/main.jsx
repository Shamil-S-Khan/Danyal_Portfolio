import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "locomotive-scroll/dist/locomotive-scroll.css";
import "./styles.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
