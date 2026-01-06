import React from "react";
import ReactDOM from "react-dom/client";
import Home from "./Pages/App.jsx";
import "./index.css"; // Ensure Tailwind CSS is imported
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import IndustriesPage from "./Pages/IndustriesPage.jsx";
import IndustryDetail from "./Pages/IndustryDetail.jsx";
import BlogMain from "./Pages/BlogMain.jsx";
import BlogDetail from "./Pages/BlogDetail.jsx";
import Contact from "./Pages/Contact.jsx";
import CustomerFeedBack from "./Pages/CustomerFeedback.jsx";
import PhotoGallery from "./Pages/PhotoGallery.jsx";
import AboutUs from "./Pages/AboutUs.jsx";
import AdminLogin from "./Pages/AdminLogin.jsx";
import AdminDashboard from "./Pages/AdminDashboard.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home/>,
  },
  {
    path:"/IndustriesPage",
    element: <IndustriesPage />
  },
  {
    path:"/IndustriesPage/industriesDetails/:cardId",
    element:<IndustryDetail />
  },
  {
    path:"/BlogMain",
    element: <BlogMain />
  },
  {
    path:"/BlogMain/blogDetails/:blogId",
    element:<BlogDetail />
  },
  {
    path:"/Contact",
    element:<Contact />
  },
  {
    path:"/CustomerFeedback",
    element:<CustomerFeedBack />
  },
  {
    path:"/PhotoGallery",
    element:<PhotoGallery />
  },
  {
    path:"/AboutUs",
    element:<AboutUs />
  },
  {
    path:"/Admin",
    element:<AdminLogin />
  },
  {
    path:"/Admin/AdminDashboard",
    element:<AdminDashboard />
  }
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router = {router} />
  </React.StrictMode>
);
