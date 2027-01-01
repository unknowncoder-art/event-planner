import { createRoot } from "react-dom/client";
import { MotionConfig } from "framer-motion";
import App from "./App";
import Admin from "./Admin";
import "./styles/theme.css";
import "./styles/global.css";
import "./styles/premium.css";

createRoot(document.getElementById("root")!).render(
  <MotionConfig reducedMotion="user">{location.pathname.startsWith("/admin") ? <Admin /> : <App />}</MotionConfig>,
);
if (import.meta.env.PROD && "serviceWorker" in navigator) {
  addEventListener("load", () => navigator.serviceWorker.register("/sw.js").catch(console.error));
}
