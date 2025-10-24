import { createBrowserRouter } from "react-router";
import MainLayout from "../layouts/MainLayout";
import Home from "../pages/Home";
import Plants from "../pages/Plants";
import Profile from "../pages/Profile";
import Login from "../pages/Login";
import SignUp from "../pages/SignUp";
import ProfileEdit from "../pages/ProfileEdit";
import PlantDetail from "../pages/PlantDetail";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout></MainLayout>,
    children: [
      {
        path: "/",
        loader: async () => {
          const response = await fetch("/plants.json");
          return response.json();
        },
        element: <Home></Home>,
      },
    ],
  },
  { path: "login", element: <Login></Login> },
  { path: "sign-up", element: <SignUp></SignUp> },
  {
    path: "plants",
    loader: async () => {
      const response = await fetch("/plants.json");
      return response.json();
    },
    element: <Plants></Plants>,
  },
  { path: "profile", element: <Profile></Profile> },
  { path: "edit", element: <ProfileEdit></ProfileEdit> },
  {
    path: "plant-detail/:id",
    loader: async () => {
      const response = await fetch("/plants.json");
      return response.json();
    },
    element: <PlantDetail></PlantDetail>,
  },
]);
