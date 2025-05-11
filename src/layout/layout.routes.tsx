import { Auth } from "./auth/Auth";
import { Main } from "./main/Main";
import { Navigate, RouteObject} from "react-router";
import { ProductRoutes } from "@/features/product/product.routes";
import { Inventory } from "@/features/inventory/Inventory";
import { InventoryRoutes } from "@/features/inventory/inventory.routes";
import { Order } from "@/features/order/Order";
import { OrderRoutes } from "@/features/order/order.routes";
import { Product } from "@/features/product/Product";
import { DashboardRoutes } from "@/features/dashboard/dashboard.routes";
import { changeDocTitle } from "@/utils/changeDocTitle";
import { Dashboard } from "@/features/dashboard/Dashboard";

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
                loader: () => changeDocTitle('App | Dashboard'),
                Component: Dashboard,
                children: DashboardRoutes,
                handle: {
                    title: 'Dashboard',
                    description: 'lorem ipsum dolor sit amet'
                },
            },
            {
                path: 'product',
                loader: () => changeDocTitle('App | Product'),
                handle: {
                    title: 'Product',
                    description: 'lorem ipsum dolor sit amet'
                },
                Component: Product,
                children: ProductRoutes
            },
            {
                path: 'inventory',
                Component: Inventory,
                loader: () => changeDocTitle('App | Inventory'),
                children: InventoryRoutes,
                handle: {
                    title: 'Inventory',
                    description: 'lorem ipsum dolor sit amet'
                },
            },
            {
                path: 'order',
                loader: () => changeDocTitle('App | Order'),
                Component: Order,
                children: OrderRoutes,
                handle: {
                    title: 'Order',
                    description: 'lorem ipsum dolor sit amet'
                },
            }
        ]
    }
]