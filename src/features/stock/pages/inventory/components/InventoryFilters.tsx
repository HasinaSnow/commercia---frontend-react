import { SelectCateg } from "./SelectCateg";
import { SelectStockLevel } from "./SelectStockLevel";
import { SearchProductInput } from "./SearchProductInput";

export function InventoryFilters({ className, ...props }: React.ComponentProps<"div">) {
    return (
        <div {...props} className={className + " flex overflow-x-auto gap-2"}>
            <SearchProductInput/>
            <SelectStockLevel/>
            <SelectCateg/>
        </div>
    )
}