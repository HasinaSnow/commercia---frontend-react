import { createContext, ReactNode, useContext, useReducer } from "react"
import { TSupplierOrder } from "../../../stockOrder.models"

type TOrderState = {supplierOrders: TSupplierOrder[]}

type TOrderAction = 
| {type: 'ADD_ORDER', payload: TSupplierOrder}
| {type: 'REMOVE_ORDER', payload: TSupplierOrder}
| {type: 'CLEAR_SUPPLIER', payload: TSupplierOrder}
| {type: 'CLEAR_ALL_ORDER', payload: TSupplierOrder}

const initialState: TOrderState = {supplierOrders: []}
function newOrderReducer(state: TOrderState, action: TOrderAction) {
    switch(action.type) {
        case 'ADD_ORDER': {
           console.log('add order', state)
           return state
        }
        case 'REMOVE_ORDER': {
            console.log('remove order')
            return state
        }
        case 'CLEAR_ALL_ORDER': {
            console.log('clear all order')
            return state
        }
        case 'CLEAR_SUPPLIER': {
            console.log('clear supplier')
            return state
        }
        default : return state
    }
}

const orderContext = createContext<{state: TOrderState, dispatch: React.Dispatch<TOrderAction>}|undefined>(undefined)

export function UseStockOrderContext() {
    const context = useContext(orderContext)
    if(!context) throw new Error('useOrderContext must be used in a provider')
    return context
}
export function NewStockOrderProvider({children}: {children: ReactNode}) {
    const [state, dispatch] = useReducer(newOrderReducer, initialState)
    return (
        <orderContext.Provider value={{state, dispatch}}>
            {children}
        </orderContext.Provider>
    )
}
