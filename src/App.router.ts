import { createBrowserRouter } from "react-router";
import { LayoutRouter } from "./layout/layout.route";

export const router = createBrowserRouter([
    {
      path: '',
      children: LayoutRouter
    }
  ])