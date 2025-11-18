import { HorizontalBar } from "@/components/ui/horizontalBar";
import { TbTaxEuro } from "react-icons/tb";

export function StockReports({ className, ...props }: React.ComponentProps<"div">) {
    return (
        <div {...props} className={className + " w-full p-2 flex flex-wrap gap-2 md:gap-4 items-center"}>
            {/* asset value */}
            <div className="flex gap-2 items-center">
                <span className="p-2 rounded bg-cyan-500 shadow"><TbTaxEuro size={30} className="text-white"/></span>
                <div className="pl-1 flex flex-col gap-2">
                    <span className="font-medium text-muted-foreground text-sm">TOTAL ASSET VALUE</span>
                    <span className="font-semibold text-xl">10,200,323 Ar</span>
                </div>
            </div>
            {/* chart */}
            <div className="flex-1 border-l pl-4 flex flex-col gap-3 w-full overflow-auto min-w-[320px]">
                <div className="flex gap-2 items-center">
                    <span className="text-lg font-semibold ">32,000</span>
                    <span className="text-sm text-muted-foreground">products</span>
                </div>
                <div className="flex gap-1 w-[85%]">
                    <HorizontalBar className="shadow-xl" width={65} size={8} percentValue={100} colorFill={`var(--color-cyan-400`}/>
                    <HorizontalBar className="shadow-xl" width={15} size={8} percentValue={100} colorFill={`var(--color-yellow-400`}/>
                    <HorizontalBar className="shadow-xl" width={30} size={8} percentValue={100} colorFill={`var(--color-red-400`}/>
                </div>
                <div className="flex gap-5 items-center w-full">
                    <div className="flex gap-2 items-center">
                        <span className="w-2 h-2 rounded-full bg-cyan-500"></span>
                        <span className="text-sm text-muted-foreground">In stock</span>
                        <span className="font-semibold">65</span>
                    </div>
                    <div className="flex gap-2 items-center">
                        <span className="w-2 h-2 rounded-full bg-yellow-400"></span>
                        <span className="text-sm text-muted-foreground">Low stock</span>
                        <span className="font-semibold">15</span>
                    </div>
                    <div className="flex gap-2 items-center">
                        <span className="w-2 h-2 rounded-full bg-red-400"></span>
                        <span className="text-sm text-muted-foreground">Out of stock :</span>
                        <span className="font-semibold">30</span>
                    </div>
                </div>
            </div>
        </div>
    )
}