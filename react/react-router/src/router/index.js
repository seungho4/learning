// import Home from "../pages/Home";
// import About from "../pages/About";

import { createBrowserRouter } from "react-router-dom";



import RootLayout from "../layout/RootLayout";
import AuthLayout from "../layout/AuthLayout";

import AuthHome from "../pages/AuthPages/AuthHome";
import Signup from "../pages/AuthPages/Signup";

const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "about",
        Component: About,
      },
      {
        path: "profile",
      },
    ],
  },
  {
    path: "/auth",
    Component: AuthLayout,
    children: [
      {
        index: true,
        Component: AuthHome,
      },
      {
        path: "login",
        Component: Login,
      },
      
    ],
  },
]);

export default router;
