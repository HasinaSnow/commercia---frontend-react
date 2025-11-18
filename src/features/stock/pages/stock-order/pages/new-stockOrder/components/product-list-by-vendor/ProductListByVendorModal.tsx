import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogPortal, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useSelectedProduct } from "@/features/stock/hooks/useSelectedProduct";
import { InventoryDataTable } from "@/features/stock/pages/inventory/components/InventoryDataTable";
import { InventoryHeader } from "@/features/stock/pages/inventory/components/InventoryHeader";
import { Plus } from "lucide-react";
import { ProductListByVendorTable } from "./ProductListByVendorTable";

export function ProductListByVendorModal() {
    const {selectedProducts, handleSelectedProducts} = useSelectedProduct()
    const handleOpenChange = (open: boolean) => {
        if(open) handleSelectedProducts([])
    }

    return (
        <Dialog modal={false} onOpenChange={handleOpenChange}>
            <DialogTrigger asChild>
                <Button variant={'outline'} className=""><Plus/><span className="hidden md:block">Add Item</span></Button>
            </DialogTrigger>
            <DialogPortal>
                <div className="fixed inset-0 bg-black/80 backdrop-blur-[3px] z-40" onClick={(e) => e.stopPropagation()}/>
                <DialogContent className="flex flex-col overflow-auto min-w-[90%] md:min-w-[70%] h-[90%]">
                    <DialogHeader className="w-full">
                        <DialogTitle>Add Order Item</DialogTitle>
                        <DialogDescription>
                            <Badge className="text-xs bg-amber-200 font-normal text-gray-700 px-1" variant={"secondary"}>By Vendor</Badge> Supplier vendor
                        </DialogDescription>
                    </DialogHeader>
                    <div className="flex-1 flex flex-col gap-2 overflow-auto w-full">
                        <InventoryHeader className="w-full mx-0"/>
                        <div className="flex-1 w-full overflow-auto">
                            {/* <InventoryDataTable selectable className="w-full"/> */}
                            <ProductListByVendorTable alreadyOrdered={}/>
                        </div>
                    </div>
                    <DialogFooter className="w-full">
                        <div className="flex justify-between items-center w-full">
                            <div className="text-muted-foreground text-sm font-light">
                                <span className="font-semibold">{selectedProducts.length}</span> Product(s) selected
                            </div>
                            <div className="flex gap-2 items-center">
                                <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
                                <Button disabled={selectedProducts.length === 0} type="submit">Add items ({selectedProducts.length})</Button>
                            </div>
                        </div>
                    </DialogFooter>
                </DialogContent>
            </DialogPortal>
        </Dialog>
    )
}