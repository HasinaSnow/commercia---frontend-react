import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList } from "@/components/ui/breadcrumb";
import { StockOrderHeader } from "../components/StockOrderHeader";
import { StockOrderTable } from "../components/StockOrderTable";
import { Link } from "react-router";
import { LuClipboardList } from "react-icons/lu";

export function IndexStockOrder() {
    return (
        <div className="overflow-auto flex flex-col w-full gap-2">
            <Breadcrumb className="py-2">
                <BreadcrumbList>
                    <BreadcrumbItem>
                        <BreadcrumbLink asChild>
                            <Link to="" className="flex gap-2 items-center"><LuClipboardList size={20}/><span className="leading-snug">Order list</span></Link>
                        </BreadcrumbLink>
                    </BreadcrumbItem>
                </BreadcrumbList>
            </Breadcrumb>
            <StockOrderHeader/>
            <div className="flex-1 w-full overflow-auto">
                <StockOrderTable/>
            </div>
        </div>
    )
}