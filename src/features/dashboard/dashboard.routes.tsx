import { Navigate, RouteObject } from "react-router";
import { FinancialReports } from "./pages/FinancialReports";
import { SalesReports } from "./pages/SalesReports";
import { StocksReports } from "./pages/StocksReports";

export const DashboardRoutes: RouteObject[] = [
    {
        path: '',
        element: <Navigate to="financial-reports"/>
    },
    {
        path: 'financial-reports',
        Component: FinancialReports
    },
    {
        path: 'sales-reports',
        Component: SalesReports
    },
    {
        path: 'stocks-reports',
        Component: StocksReports
    }
]