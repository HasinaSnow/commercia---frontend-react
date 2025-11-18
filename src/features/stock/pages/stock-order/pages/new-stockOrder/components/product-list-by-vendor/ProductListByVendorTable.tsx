import { GenericDataTable } from "@/components/shared/GenericDataTable";
import { HorizontalBar } from "@/components/ui/horizontalBar";
import { TableCell } from "@/components/ui/table";
import { getLevelStockProduct, getOrderStatus } from "@/features/stock/helpers/getOrderStockStatus";
import { useSelectedProduct } from "@/features/stock/hooks/useSelectedProduct";
import { productList } from "@/features/stock/pages/inventory/inventoryData";
import { TStock } from "@/features/stock/stock.models";
import { TlistModel } from "@/models/lIstModel";

type TProductListByVendorTableProps = {
    addedList: TStock[]
} & React.ComponentProps<'table'>

export function ProductListByVendorTable({addedList, className, ...props}: TProductListByVendorTableProps) {
    const {selectedProducts, handleSelectedProducts} = useSelectedProduct()
    const handlePage = (currentPage: number) => {console.log('handle page', currentPage)}
    const handleSelectedItems = (items: TlistModel<TStock>[]) => {
        console.log('selected items', selectedProducts.length)
        return handleSelectedProducts(items.map(item => item.item))
    }
    const isAlreadyAdded = (id: string) => addedList.map(item => item.id).includes(id)
    const filteredList: TlistModel<TStock>[] = productList.map(item => ({id: item.id, item, disabled: isAlreadyAdded(item.id)}))


    return (
        <GenericDataTable<TlistModel<TStock>>
            checkable={true}
            totalPage={10}
            handlePage={handlePage}
            handleCheckList={handleSelectedItems}
            checkList={selectedProducts.map(item => ({id: item.id, item, disabled: isAlreadyAdded(item.id)}))}
            data={filteredList}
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
                    <TableCell className="font-semibold text-md text-muted-foreground">{product.item.name}</TableCell>
                    <TableCell className="text-center text-muted-foreground">{product.item.category}</TableCell>
                    <TableCell className="text-center text-muted-foreground font-light">{product.item.supplier}</TableCell>
                    <TableCell className="text-center text-muted-foreground">{product.item.price}</TableCell>
                    <TableCell>
                        <div className="flex flex-col justify-center gap-1">
                            <span className={(product.item.quantity == 0 ? 'text-red-500' : '') + " text-xs text-muted-foreground flex gap-1 items-center"}>
                            {product.item.quantity} unit. - {getLevelStockProduct(product.item.quantity)?.value} {product.item.orderStatus ? <span className="px-1 rounded bg-accent font-light" style={{color: getOrderStatus(product.item.orderStatus).color}}>{getOrderStatus(product.item.orderStatus).label}</span> : ''}
                            </span>
                            <HorizontalBar size={4} percentValue={getLevelStockProduct(product.item.quantity)?.percentValue} colorFill={getLevelStockProduct(product.item.quantity)?.color}/>
                        </div>
                    </TableCell>
                </>
            )}
        {...props} />
    )
}