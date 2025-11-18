import { Navigate, RouteObject } from "react-router";
import { SalesReports } from "./pages/sales-reports/SalesReports";
import { FinancialReports } from "./pages/financial-reports/FinancialReports";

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
    }
]