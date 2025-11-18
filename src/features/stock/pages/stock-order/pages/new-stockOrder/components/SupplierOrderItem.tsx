import { Badge } from "@/components/ui/badge";
import { TbTrash } from "react-icons/tb";
import { TSupplierOrder } from "../../../stockOrder.models";

type TSupplierOrderProps = {item: TSupplierOrder} & React.ComponentProps<'div'>

export function SupplierOrderItem({item, className, ...props}: TSupplierOrderProps) {
    return (
        <div {...props} className={className + " w-fit md:w-full cursor-pointer border hover:bg-muted/50 duration-200 min-w-25 rounded md:rounded-md md:p-2 p-1 flex gap-1 justify-between items-center"}>
            {/* left */}
            <div className="flex flex-col">
                <div className="text-muted-foreground flex gap-1 items-center">
                    <Badge variant={'secondary'} className="hidden md:block font-semibold text-xs">vendor</Badge>
                    <span className="font-light text-xs md:text-sm w-full line-clamp-1">{}</span>
                </div>
                <div className="font-light hidden md:block text-xs text-muted-foreground px-2">
                    <span>112 items</span> - <span>12,000 ar</span>
                </div>

            </div>
            {/* right */}
            <div className="flex gap-2 items-center">
                <Badge variant={'secondary'} className="font-semibold text-xs">18</Badge>
                <span className="hidden md:block p-2 hover:bg-accent rounded"><TbTrash/></span>
            </div>
        </div>
    )
}