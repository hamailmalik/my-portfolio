import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "./styles/statusRail.css";
import "./styles/loader.css";
import "./styles/hero.css";
import "./styles/about.css";
import "./styles/skills.css";
import "./styles/projects.css";
import "./styles/experience.css";
import "./styles/certifications.css";
import "./styles/education.css";
import "./styles/contact.css";
import "./styles/footer.css";
import "./styles/lightbox.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
