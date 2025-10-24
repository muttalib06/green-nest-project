import { createBrowserRouter } from "react-router";
import MainLayout from "../layouts/MainLayout";
import Home from "../pages/Home";
import Plants from "../pages/Plants";
import Profile from "../pages/Profile";
import Login from "../pages/Login";
import SignUp from "../pages/SignUp";
import ProfileEdit from "../pages/ProfileEdit";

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
  { path: "plants", element: <Plants></Plants> },
  { path: "profile", element: <Profile></Profile> },
  { path: "edit", element: <ProfileEdit></ProfileEdit> },
]);
