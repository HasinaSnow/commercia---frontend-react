import { Auth } from "./auth/Auth";
import { Main } from "./main/Main";
import { Navigate, RouteObject} from "react-router";
import { ProductRoutes } from "@/features/product/product.routes";
import { Inventory } from "@/features/inventory/Inventory";
import { InventoryRoutes } from "@/features/inventory/inventory.routes";
import { Order } from "@/features/order/Order";
import { OrderRoutes } from "@/features/order/order.routes";
import { Product } from "@/features/product/Product";
import { Dashboard } from "@/features/dashboard/dashboard";
import { DashboardRoutes } from "@/features/dashboard/dashboard.routes";

export const LayoutRoutes: RouteObject[] = [
    {
        path: '',
        element: <Navigate to="auth"/>
    },
    { 
        path: 'auth',
        Component: Auth
    },
    {
        path: '/app',
        Component: Main,
        children: [
            {
                path: '',
                element: <Navigate to="product"/>
            },
            {
                path: 'dash',
                Component: Dashboard,
                children: DashboardRoutes
            },
            {
                path: 'product',
                Component: Product,
                children: ProductRoutes
            },
            {
                path: 'inventory',
                Component: Inventory,
                children: InventoryRoutes
            },
            {
                path: 'order',
                Component: Order,
                children: OrderRoutes
            }
        ]
    }
]