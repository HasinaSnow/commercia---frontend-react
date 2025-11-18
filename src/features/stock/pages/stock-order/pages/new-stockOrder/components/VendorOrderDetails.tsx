import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BiDotsHorizontalRounded } from "react-icons/bi";
import {TableCell } from "@/components/ui/table";
import { InputNumberSwitch } from "@/components/shared/InputNumberSwitch";
import { FaSave } from "react-icons/fa";
import { PiBuildingOffice } from "react-icons/pi";
import { GenericDataTable } from "@/components/shared/GenericDataTable";
import { getLevelStockProduct } from "@/features/stock/helpers/getOrderStockStatus";
import { ProductListModal } from "./ProductListModal";

type TVendorDetails = { id: number, productName: string, stock: number, category: string, supplier: string,  cost: number, quantity: number, amount: number}
const orderDetailsItem: TVendorDetails[] = [
    { id: 1, productName: "T-shirt coton", stock: 12, category: "Vêtements", quantity: 120, cost: 9.99, supplier: "TextiCo", amount: 12000 }
]

export function VendorOrderDetails({className, ...props}: React.ComponentProps<'div'>) {
    const handleChek = (checkList: TVendorDetails[]) => {console.log('handle checklist', checkList.length)}

    return (
        <div {...props} className={className + " md:rounded-md flex flex-col gap-2"}>
            {/* header */}
            <div className="flex border-b p-1 pb-2 gap-1 justify-between items-center w-full pl-3">
                <div className="text-muted-foreground">
                    <div className="flex gap-1 items-center font-semibold">
                        <span><PiBuildingOffice/></span>
                        <span>#Office vendor</span>
                    </div>
                    <div className="text-sm flex gap-2 items-center">
                        <span>Order Details</span>
                        <Badge className="text-xs font-normal text-muted-foreground px-1" variant={"secondary"}>new order</Badge>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <Button><FaSave/><span className="hidden md:block">Save order</span></Button>
                    <Button className="text-muted-foreground" variant={'ghost'}><BiDotsHorizontalRounded/></Button>
                </div>
            </div>
            {/* content */}
            <div className="flex-1 w-full overflow-auto flex flex-col gap-2">
                <div className="flex-1 grid overflow-auto">
                    <GenericDataTable<TVendorDetails>
                        pagination={false}
                        handleCheckList={handleChek}
                        className="h-full border"
                        data={orderDetailsItem}
                        renderHeaders={() => (
                            <>
                                <TableCell>Product</TableCell>
                                <TableCell className="text-center">Supplier</TableCell>
                                <TableCell className="text-center">Quantity</TableCell>
                                <TableCell className="text-center">Cost</TableCell>
                                <TableCell className="text-end">Amount</TableCell>
                            </>
                        )}
                        onRenderRow={(orderDetailsItem) => (
                            <>
                                <TableCell>
                                    <div className="flex justify-center flex-col w-full">
                                        <div className="text-muted-foreground flex gap-1 items-center">
                                            <span className="text-md leading-snug font-semibold w-full line-clamp-1">{orderDetailsItem.productName}</span>
                                        </div>
                                        <div className="flex items-center w-full gap-1 font-light text-xs text-muted-foreground">
                                            <span className="leading-snug line-clamp-1">{orderDetailsItem.category}</span> - <Badge style={{color: getLevelStockProduct(orderDetailsItem.stock)?.color, border: '1px solid ' + getLevelStockProduct(orderDetailsItem.stock)?.color}} className="text-xs font-normal px-1" variant={"outline"}>{orderDetailsItem.stock} Stock</Badge>
                                        </div>
                                    </div>
                                </TableCell>
                                <TableCell className="font-light text-center text-muted-foreground">
                                    <span className="leading-snug w-full line-clamp-1">{orderDetailsItem.supplier}</span>
                                </TableCell>
                                <TableCell className="" >
                                    <span className="w-full flex items-center justify-center"><InputNumberSwitch/></span>
                                </TableCell>
                                <TableCell className="text-muted-foreground text-center">
                                    <span className="w-full flex leading-snug items-center justify-center">{orderDetailsItem.cost} ar</span>
                                </TableCell>
                                <TableCell className="text-lg font-semibold text-muted-foreground">
                                    <p className="w-full leading-snug flex justify-end">{orderDetailsItem.amount} ar</p>
                                </TableCell>
                            </>
                        )}
                    />
                </div>
                <div className="border-t p-2 flex justify-between">
                    <ProductListModal/>
                    <div className="flex items-center gap-2">
                        <span className="text-muted-foreground">Total amount : </span>
                        <span className="font-semibold text-xl">210,000 Ar</span>
                    </div>
                </div>
            </div>
        </div>
    )
}