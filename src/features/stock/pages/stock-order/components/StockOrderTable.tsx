import { PaginationList } from "@/components/shared/PaginationList"
import { HorizontalBar } from "@/components/ui/horizontalBar"
import { TableCaption, TableHeader, TableRow, TableHead, TableBody, TableCell, Table } from "@/components/ui/table"
import { useState } from "react"
import { format } from "date-fns"
import { stockOrderList } from "../stockOrder.data"
import { HiOutlineBuildingOffice2 } from "react-icons/hi2";
import { getOrderStatus } from "@/features/stock/helpers/getOrderStockStatus"
import { getPercentValue } from "@/helpers/getPercent"

export function StockOrderTable({className, ...props}: React.ComponentProps<'table'>) {
    const totalPage = 20
        const [currentPage, setCurrentPage] = useState(1)
        const onPagechange = (value: number) => setCurrentPage(value)

    return (
        <div className={className + " grid gap-2 px-2 flex-col w-full h-full"}>
        <Table {...props} className="flex-1">
          <TableCaption>A list of your recent orders stock.</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[100px]">Order</TableHead>
              <TableHead>Created</TableHead>
              <TableHead>From Vendor</TableHead>
              <TableHead className="text-left">Status</TableHead>
              <TableHead>item received</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {stockOrderList.map((order) => (
              <TableRow key={order.id} className="py-2.5">
                <TableCell className="font-semibold text-md text-muted-foreground">
                    <div className="flex flex-col">
                        <span className="font-semibold text-md text-muted-foreground">{order.id}</span>
                        <span className="flex gap-2 items-center text-xs font-light">
                            <span className="">{order.totalItems} items</span>
                            <span className="h-1 w-1 rounded-full bg-muted-foreground"></span>
                            <span>{order.amount} Ar</span>
                        </span>
                    </div>
                </TableCell>
                <TableCell className="font-light text-sm text-muted-foreground">{format(new Date(order.created), "dd MMMM yyyy")}</TableCell>
                <TableCell className="text-left text-muted-foreground font-light">
                    <div className="flex gap-2 w-full line-clamp-1 items-center">
                        <HiOutlineBuildingOffice2/> {order.fromVendor}
                    </div>
                </TableCell>
                <TableCell className="text-left" style={{color: getOrderStatus(order.status).color}}>
                    <span className="rounded-md bg-accent text-xs px-2 py-1">
                        {getOrderStatus(order.status).label}
                    </span>
                </TableCell>
                <TableCell>
                  <div>
                    <span className="text-muted-foreground text-xs"><span className="font-semibold">{order.itemsReceived}</span> / {order.totalItems} items.</span>
                    <HorizontalBar size={4} percentValue={ getPercentValue(order.itemsReceived, order.totalItems) } colorFill={ order.itemsReceived == order.totalItems ? "var(--color-green-400)" : "var(--color-cyan-400)"}/>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <PaginationList currentPage={currentPage} totalPage={totalPage} onPageChange={onPagechange} />
      </div>
    )
}