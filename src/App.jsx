import { BrowserRouter } from "react-router-dom";
import { useLayoutEffect } from "react";
import AppRoutes from "./app/Router";
export default function App() {
  useLayoutEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "dark";
    document.documentElement.setAttribute("data-theme", savedTheme);
  }, []);

  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
