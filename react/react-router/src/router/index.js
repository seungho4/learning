import Home from "../pages/Home";
import About from "../pages/About";
import { createBrowserRouter } from "react-router-dom";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Home, // ✅ 정확한 키워드!
  },
  {
    path: "/about",
    Component: About,
  },
]);

export default router;
