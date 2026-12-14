import { createRoot } from "react-dom/client";
import { DashboardApp } from "./App";
import "./styles.css";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Could not find the dashboard root element.");
}

createRoot(rootElement).render(<DashboardApp />);
