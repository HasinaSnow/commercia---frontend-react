export type TOrderStockStatus = {id: string, label: string, color: string}
export const orderStockStatus = [
    {
      id: 'complete',
      label: 'Complete',
      color: 'var(--color-green-500)'
    },
    {
      id: 'partially',
      label: 'Partially Received',
      color: 'var(--color-cyan-400)'
    },
    {
      id: 'pending',
      label: 'Pending',
      color: 'var(--color-gray-400)'
    },
    {
      id: 'onProcess',
      label: 'On Process',
      color: 'var(--color-orange-400)'
    }
  ]