import { VendorOrderDetails } from "./components/VendorOrderDetails";
import { VendorOrderList } from "./components/VendorOrderList";
import { BiDotsHorizontalRounded } from "react-icons/bi";
import { Button } from "@/components/ui/button";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Link } from "react-router";
import { MdOutlineInventory } from "react-icons/md";
import { LuClipboardList, LuChevronRight } from "react-icons/lu";
import { NewStockOrderProvider } from "./hooks/useNewStockOrder";

export function NewStockOrder() {
    return (
        <NewStockOrderProvider>
            <div className="w-full flex-col flex gap-1">
                {/* header */}
                <div className="flex justify-between">
                    <div className="flex gap-2 items-center text-muted-foreground">
                        <Breadcrumb>
                            <BreadcrumbList>
                                <BreadcrumbItem>
                                    <BreadcrumbLink asChild>
                                        <Link to="../../stock-order" className="flex gap-2 items-center"><LuClipboardList size={20}/><span className="leading-snug">Order list</span></Link>
                                    </BreadcrumbLink>
                                </BreadcrumbItem>
                                <BreadcrumbSeparator>
                                <LuChevronRight size={20} />
                                </BreadcrumbSeparator>
                                <BreadcrumbItem>
                                    <BreadcrumbLink asChild>
                                        <Link className="text-primary flex gap-2 items-center" to=""><MdOutlineInventory size={20}/><span className="leading-snug">New order</span></Link>
                                    </BreadcrumbLink>
                                </BreadcrumbItem>
                            </BreadcrumbList>
                        </Breadcrumb>
                    </div>
                    <Button className="text-muted-foreground" variant={'ghost'}><BiDotsHorizontalRounded/></Button>
                </div>
                {/* content */}
                <div className="h-full overflow-auto flex-1 flex-col md:flex-row flex gap-1 md:gap-3">
                    <VendorOrderList className="md:max-w-[300px] border md:p-3 p-2"/>
                    <VendorOrderDetails className="border p-2 md:p-3 flex-1"/>
                    {/* <ProductOrderList className="flex-1"/> */}
                </div>
            </div>
        </NewStockOrderProvider>
    )
}