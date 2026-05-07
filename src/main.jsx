import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { RouterProvider } from "react-router/dom";
import router from "./Router/Router";
import CustomCursor from "./Page/Shared/CustomCursor/CustomCursor";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <CustomCursor />
    <RouterProvider router={router} />
  </StrictMode>,
);
