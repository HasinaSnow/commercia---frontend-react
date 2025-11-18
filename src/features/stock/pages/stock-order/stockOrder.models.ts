import { TStock } from "../../stock.models"

export type TSupplierOrder = {
    id: string,
    name: string,
    orders: TStockOrder[]
}

export type TStockOrder = {
    stockItem: TStock,
    quantity: number,
    price: number,
    amount: number
}