import { Auth } from "./auth/Auth";
import { Main } from "./main/Main";
import { Navigate, RouteObject} from "react-router";
import { ProductRoutes } from "@/features/product/product.routes";
import { Order } from "@/features/order/Order";
import { OrderRoutes } from "@/features/order/order.routes";
import { Product } from "@/features/product/Product";
import { DashboardRoutes } from "@/features/dashboard/dashboard.routes";
import { changeDocTitle } from "@/utils/changeDocTitle";
import { Dashboard } from "@/features/dashboard/Dashboard";
import { Stock } from "@/features/stock/Stock";
import { StockRoutes } from "@/features/stock/stock.routes";

export const LayoutRoutes: RouteObject[] = [
    {
        path: '',
        element: <Navigate to="auth"/>
    },
    { 
        path: 'auth',
        loader: () => changeDocTitle('Commercia | Auth'),
        Component: Auth
    },
    {
        path: '/Commercia',
        Component: Main,
        children: [
            {
                path: '',
                element: <Navigate to="product"/>
            },
            {
                path: 'dash',
                loader: () => changeDocTitle('Commercia | Dashboard'),
                Component: Dashboard,
                children: DashboardRoutes,
                handle: {
                    title: 'Dashboard',
                    description: 'Commercial Operations Summary'
                },
            },
            {
                path: 'product',
                loader: () => changeDocTitle('Commercia | Product'),
                handle: {
                    title: 'Product',
                    description: 'Catalog Management & Details'
                },
                Component: Product,
                children: ProductRoutes
            },
            {
                path: 'stock',
                Component: Stock,
                loader: () => changeDocTitle('Commercia | Stock'),
                children: StockRoutes,
                handle: {
                    title: 'Stock',
                    description: 'Inventory Levels & Availability'
                },
            },
            {
                path: 'order',
                loader: () => changeDocTitle('Commercia | Order'),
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