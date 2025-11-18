import { RouteObject } from "react-router";
import { OneStockOrder } from "./pages/OneStockOrder";
import { NewStockOrder } from "./pages/new-stockOrder/NewStockOrder";
import { IndexStockOrder } from "./pages/IndexStockOrder";

export const StockOrderRoutes: RouteObject[] = [
    {
        path: '',
        Component: IndexStockOrder
    },
    {
        path: ':id',
        Component: OneStockOrder
    },
    {
        path: 'new',
        Component: NewStockOrder
    }
]