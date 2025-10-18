import React from "react";
import { createRoot } from "react-dom/client";
import App from "./app";
import "./index.css";
import "bootstrap/dist/css/bootstrap.min.css";

// Create root and render App inside the div with id="root"
const root = createRoot(document.getElementById("root"));
root.render(<App />);
