import type { RouteObject } from "react-router-dom";
import { Navigate } from "react-router-dom";
import NotFound from "../pages/NotFound";
import Home from "../pages/home/page";
import OrderPage from "../pages/order/page";
import AdminPage from "../pages/admin/page";
import AuthPage from "../pages/auth/page";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Navigate to="/order" replace />,
  },
  {
    path: "/home",
    element: <Home />,
  },
  {
    path: "/order",
    element: <OrderPage />,
  },
  {
    path: "/auth",
    element: <AuthPage />,
  },
  {
    path: "/admin",
    element: <AdminPage />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;
