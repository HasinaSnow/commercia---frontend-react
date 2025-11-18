import { InventoryFilters } from "./InventoryFilters";
import { InventoryTableManager } from "./InventoryTableManager";

export function InventoryHeader({className, ...props}: React.ComponentProps<'div'>) {
    return (
        <div {...props} className={className + " flex gap-3 justify-between items-center"}>
            <div className="flex-1 grid">
                <InventoryFilters className=""/>
            </div>
            <InventoryTableManager/>
        </div>
    )
}