import { createRoot, hydrateRoot } from "react-dom/client";

import { HomeApp } from "./home";
import { MaintainApp } from "./maintain";
import { SubmitApp } from "./submit";
import "./styles.css";
import "./workflows.css";

const root = document.getElementById("root");
if (!root) {
  throw new Error("NoAI web root is missing");
}

const path = window.location.pathname.replace(/\/+$/, "") || "/";
const app =
  path === "/maintain" ? (
    <MaintainApp />
  ) : path === "/submit" ? (
    <SubmitApp />
  ) : (
    <HomeApp />
  );
// The built home page arrives already rendered (prerender.mjs); the others start empty.
if (root.hasChildNodes()) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
