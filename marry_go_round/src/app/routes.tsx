import { createBrowserRouter } from "react-router";
import { Dashboard } from "./components/Dashboard";
import { RoomLobby } from "./components/RoomLobby";
import { LiveVideoChat } from "./components/LiveVideoChat";
import { LoginPage } from "./components/LoginPage";
import { SignupPage } from "./components/SignupPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Dashboard,
  },
  {
    path: "/login",
    Component: LoginPage,
  },
  {
    path: "/signup",
    Component: SignupPage,
  },
  {
    path: "/lobby/:roomId",
    Component: RoomLobby,
  },
  {
    path: "/session/:roomId",
    Component: LiveVideoChat,
  },
]);
