import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { FlightsProvider } from "./context/FlightsProvider.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <FlightsProvider>
      <App />
    </FlightsProvider>
  </StrictMode>,
);
