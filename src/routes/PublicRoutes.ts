import type { RouteObject } from "react-router-dom";
import Index from "../pages/emiCalculator/Index";

export const PublicRoutes: RouteObject[] = [
  {
    path: "/",
    Component: Index,
  },
];
