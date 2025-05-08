import { createBrowserRouter } from "react-router";
import { LayoutRoutes } from "./layout/layout.routes";
import App from "./App";

export const AppRoutes = createBrowserRouter([
    {
      path: '',
      Component: App,
      children: LayoutRoutes
    }
  ])