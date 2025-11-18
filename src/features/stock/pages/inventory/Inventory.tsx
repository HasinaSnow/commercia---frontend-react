import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { StockReports } from "../../components/StockReports";
import { InventoryDataTable } from "./components/InventoryDataTable";
import { InventoryHeader } from "./components/InventoryHeader";

export function Inventory() {
    return (
        <div className="overflow-auto flex flex-col w-full gap-2">
            <Accordion type="single" collapsible className="border-b w-full">
                <AccordionItem className="w-full" value="item-1">
                    <AccordionTrigger className="text-muted-foreground px-3 pt-0 pb-1 mb-0 justify-end ">Stock reports</AccordionTrigger>
                    <AccordionContent className="m-0 p-0 overflow-auto w-full">
                        <StockReports/>
                    </AccordionContent>
                </AccordionItem>
            </Accordion>
            <InventoryHeader/>
            <div className="flex-1 w-full overflow-auto">
                {/* <InventoryTable className="w-full"/> */}
                {/* <ProductTable/> */}
                <InventoryDataTable/>
            </div>
        </div>
    )
}