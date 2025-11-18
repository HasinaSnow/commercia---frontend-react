import { Navigate, RouteObject } from "react-router";
import { Inventory } from "./pages/inventory/Inventory";
import { StockOrderRoutes } from "./pages/stock-order/stockOrder.routes";
import { changeDocTitle } from "@/utils/changeDocTitle";

export const StockRoutes: RouteObject[] = [
    {
        path: '',
        element: <Navigate to="inventory"/>
    },
    {
        path: 'inventory',
        loader: () => changeDocTitle('App | Stock - Inventory'),
        Component: Inventory,
        handle: {
            title: 'Stock - Inventory',
            description: 'lorem ipsum dolor sit amet'
        },
    }, 
    {
        path: 'stock-order',
        loader: () => changeDocTitle('App | Stock - Order'),
        handle: {
            title: 'Stock - Order',
            description: 'lorem ipsum dolor sit amet'
        },
        children: StockOrderRoutes
    }
]