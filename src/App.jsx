import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./app/Router";
export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

