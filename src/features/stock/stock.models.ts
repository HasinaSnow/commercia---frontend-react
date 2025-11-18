export type TStock = {id: string, name: string, category: string, quantity: number, price: number, supplier: string, orderStatus: TOrderStatus}
export type TOrderStatus = 'pending'|'onProcess'|null