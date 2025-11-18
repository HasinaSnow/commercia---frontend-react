import { SelectDateOrder } from "./SelectDateOrder";
import { SelectStatusOrder } from "./SelectStatusOrder";
import { SelectVendor } from "./SelectVendor";

export function StockOrderFilters({ className, ...props }: React.ComponentProps<"div">) {
    return (
        <div {...props} className={className + " flex overflow-x-auto gap-2"}>
            <SelectDateOrder/>
            <SelectStatusOrder/>
            <SelectVendor/>
        </div>
    )
}