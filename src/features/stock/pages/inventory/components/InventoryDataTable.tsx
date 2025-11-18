import { GenericDataTable } from "@/components/shared/GenericDataTable";
import { productList } from "../inventoryData";
import { TableCell } from "@/components/ui/table";
import { HorizontalBar } from "@/components/ui/horizontalBar";
import { alreadyOrdered, getLevelStockProduct, getOrderStatus } from "@/features/stock/helpers/getOrderStockStatus";
import { useSelectedProduct } from "../../../hooks/useSelectedProduct";
import { Button } from "@/components/ui/button";
import { BiDotsHorizontalRounded } from "react-icons/bi";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { MdOutlineInventory } from "react-icons/md";
import { TStock } from "@/features/stock/stock.models";

type TStockDataTableProps = {
  selectable?: boolean,
} & React.ComponentProps<'table'>

export function InventoryDataTable({className, selectable = false, ...props}: TStockDataTableProps) {
  const {selectedProducts, handleSelectedProducts} = useSelectedProduct()
  const handlePage = (currentPage: number) => {console.log('handle page', currentPage)}
  const handleSelectedItems = (items: TStock[]) => {
    console.log('selected items', selectedProducts.length)
    return handleSelectedProducts(items)
  }

  return (
      <GenericDataTable<TStock>
          checkable={selectable}
          totalPage={10}
          handlePage={handlePage}
          handleCheckList={handleSelectedItems}
          checkList={selectedProducts}
          data={productList}
          className={className}
          renderHeaders={() => (
            <>
              <TableCell className="text-left font-semibold">Nom</TableCell>
              <TableCell className="text-center font-semibold">Catégorie</TableCell>
              <TableCell className="text-center font-semibold">Supplier</TableCell>
              <TableCell className="text-center font-semibold">Prix</TableCell>
              <TableCell className="font-semibold">Stock</TableCell>
              <TableCell className="text-right font-semibold">Options</TableCell>
            </>
          )}
          onRenderRow={(product) => (
            <>
                <TableCell className="font-semibold text-md text-muted-foreground">{product.name}</TableCell>
                <TableCell className="text-center text-muted-foreground">{product.category}</TableCell>
                <TableCell className="text-center text-muted-foreground font-light">{product.supplier}</TableCell>
                <TableCell className="text-center text-muted-foreground">{product.price}</TableCell>
                <TableCell>
                  <div className="flex flex-col justify-center gap-1">
                      <span className={(product.quantity == 0 ? 'text-red-500' : '') + " text-xs text-muted-foreground flex gap-1 items-center"}>
                      {product.quantity} unit. - {getLevelStockProduct(product.quantity)?.value} {product.orderStatus ? <span className="px-1 rounded bg-accent font-light" style={{color: getOrderStatus(product.orderStatus).color}}>{getOrderStatus(product.orderStatus).label}</span> : ''}
                      </span>
                      <HorizontalBar size={4} percentValue={getLevelStockProduct(product.quantity)?.percentValue} colorFill={getLevelStockProduct(product.quantity)?.color}/>
                  </div>
                </TableCell>
                <TableCell className="text-right text-muted-foreground">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button className="text-muted-foreground" variant={'ghost'}><BiDotsHorizontalRounded/></Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>Options</DropdownMenuLabel>
                      <DropdownMenuSeparator></DropdownMenuSeparator>
                      <DropdownMenuItem className="">View details</DropdownMenuItem>
                      <DropdownMenuItem className="" disabled={alreadyOrdered(product.orderStatus)}><MdOutlineInventory size={20}/> New order</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
            </>
          )}
          {...props} />
  )
}