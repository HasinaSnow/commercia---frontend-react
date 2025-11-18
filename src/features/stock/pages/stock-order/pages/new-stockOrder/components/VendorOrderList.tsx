import { PiBuildingOffice } from "react-icons/pi";
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button";
import { BiDotsHorizontalRounded } from "react-icons/bi";
import { UseStockOrderContext } from "../hooks/useNewStockOrder";

export function VendorOrderList({className, ...props}: React.ComponentProps<'div'>) {
    const {state} = UseStockOrderContext()

    return (
        <div {...props} className={className + " flex w-full md:flex-col items-center rounded md:rounded-md gap-1 md:h-full"}>
            {/* header */}
            <div className="hidden md:border-b md:flex p-1 gap-1 justify-between items-center w-full pl-3">
                <div className="flex gap-1 items-center font-semibold text-muted-foreground">
                    <span><PiBuildingOffice/></span>
                    <span>Order List</span>
                    <Badge className="text-xs bg-amber-200 font-normal text-gray-700 px-1" variant={"secondary"}>By Vendor</Badge>
                </div>
                <div className="flex gap-1 items-center">
                    <Button className="text-muted-foreground" variant={'ghost'}><BiDotsHorizontalRounded/></Button>
                </div>
            </div>
            {/* content */}
            <div className="flex-1 md:h-full w-full h-fit overflow-x-auto md:overflow-auto md:flex grid grid-cols-1 md:flex-col gap-2">
                <div className="flex md:pb-6 md:flex-col gap-2 w-full overflow-auto p-1">
                    {/* {state.supplierOrders.map(item} */}
                </div>
            </div>
            {/* footer */}
            <div className="p-1 md:w-full ">
                <div className="flex justify-end gap-2 w-full md:border-t md:pt-2">
                    <Button className="text-xs" variant={'outline'}>Product List</Button>
                    <div className="flex md:hidden gap-1 items-center">
                        <span className="hover:bg-accent rounded p-2 text-muted-foreground"><BiDotsHorizontalRounded/></span>
                    </div>
                </div>
            </div>
        </div>
    )
}