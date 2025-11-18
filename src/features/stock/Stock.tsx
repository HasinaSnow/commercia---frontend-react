import { StockNavMenu } from "./components/StockNavMenu";
import { Outlet } from "react-router";
import { SelectedProductContextProvider } from "./hooks/useSelectedProduct";

export function Stock() {
    return (
        <div className="h-full w-full overflow-auto flex flex-col gap-2">
            <StockNavMenu/>
            <div className="flex flex-1 overflow-auto md:px-2 w-full">
                <SelectedProductContextProvider>
                    <Outlet/>
                </SelectedProductContextProvider>
            </div>
        </div>
    )
}