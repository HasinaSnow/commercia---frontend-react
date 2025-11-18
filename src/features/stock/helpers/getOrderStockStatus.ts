import { TOrderStatus } from "../pages/inventory/inventoryData";
import { orderStockStatus, TOrderStockStatus } from "../pages/stock.data";

export function getOrderStatus(id: string) {
    return orderStockStatus.find(status => status.id == id) || {} as TOrderStockStatus
}

export function alreadyOrdered(id: TOrderStatus) {
    return id === 'onProcess' || id === 'pending'
}

export function getLevelStockProduct(quantity: number) {
    if(quantity == 0) return {value: "Out", color: 'var(--color-red-400)', percentValue: (100 * quantity) / 150}
    if(quantity <= 20) return {value: "Low", color: 'var(--color-yellow-400)', percentValue: (100 * quantity) / 150}
    if(quantity > 20) return {value: "Hight", color: 'var(--color-green-400)', percentValue: (100 * quantity) / 150}
  }