import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import Home3component from "./home3";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <h1>Bismillah</h1>
    <Home3component />
  </StrictMode>
);
