import { Navigate, RouteObject } from "react-router";
import { Overview } from "./pages/Overview";
import { SalesReport } from "./pages/SalesReport";
import { StocksReport } from "./pages/StocksReport";

export const DashboardRoutes: RouteObject[] = [
    {
        path: '',
        element: <Navigate to="financial-reports"/>
    },
    {
        path: 'financial-reports',
        Component: Overview
    },
    {
        path: 'sale-reports',
        Component: SalesReport
    },
    {
        path: 'stock-reports',
        Component: StocksReport
    }
]