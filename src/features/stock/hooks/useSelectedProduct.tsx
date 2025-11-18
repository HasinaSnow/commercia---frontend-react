import { createContext, ReactNode, useContext, useState } from "react";
import { TStock } from "../stock.models";

type TProviderProps = {children: ReactNode}
type TContextValue = {
    selectedProducts: TStock[],
    handleSelectedProducts: (items: TStock[]) => void
}

const SelectedProductContext = createContext<TContextValue>({selectedProducts: [], handleSelectedProducts: () => {}})

export function SelectedProductContextProvider({children}: TProviderProps) {
    const [selectedProducts, setSelected] = useState<TStock[]>([])
    const handleSelectedProducts = (items: TStock[]) => setSelected(items)

    return (
        <SelectedProductContext.Provider value={{selectedProducts, handleSelectedProducts}}>
            {children}
        </SelectedProductContext.Provider>
    )
}

export function useSelectedProduct() {
    const {selectedProducts, handleSelectedProducts} = useContext(SelectedProductContext)
    return { selectedProducts, handleSelectedProducts }
}