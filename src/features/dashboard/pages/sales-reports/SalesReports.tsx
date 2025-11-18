import { CardKPI, CardKPIProps } from "../../components/CardKPI"
import { CardSalesAdjustment } from "./components/CardSalesAdjustment"
import { CardSalesByCateg } from "./components/CardSalesByCateg"
import { CardSalesChart } from "./components/CardSalesChart"
import { CardTopSalesTable } from "./components/CardTopSalesTable"

const kpisData: CardKPIProps[] = [
    {
        title: 'Total Sales',
        value: '25,300.00 ar',
        lastPeriod: 'last month',
        variation: 5.6,
    },
    {
        title: 'Average order value',
        value: '25,300.00 ar',
        lastPeriod: 'last month',
        variation: 3.6,
    },
    {
        title: 'Total orders',
        value: '225',
        lastPeriod: 'last month',
        variation: -2.3,
    },
]

export function SalesReports() {

    return (
        <div className="w-full h-fit overflow-auto p-2 flex-1 grid md:grid-cols-7 gap-4 lg:grid-cols-3">
            <div className="lg:col-span-2 md:col-span-7 h-full md:max-h-[350px] flex flex-col md:flex-row gap-4 w-full">
                {/* cardKpis */}
                <div className="flex flex-col sm:flex-row md:flex-col w-full gap-3 md:w-[35%]">
                    { kpisData.map(({title, variation, value, lastPeriod, className}) => <CardKPI 
                        title={title} 
                        variation={variation}
                        value={value}
                        lastPeriod={lastPeriod}
                        className={className + " w-full flex-1"}/>) }
                </div>
                {/* graph */}
                <CardSalesChart className="rounded-md flex-1 h-full"/>
            </div>
            <CardSalesAdjustment className="rounded-md lg:col-span-1 md:col-span-3 max-h-[350px]"/>
            <CardSalesByCateg className="rounded-md lg:col-span-1 md:col-span-4 min-h-[325px] max-h-[350px] overflow-auto"/>
            <CardTopSalesTable className="rounded-md overflow-auto lg:col-span-2 md:col-span-7 max-h-[350px]"/>
        </div>
    )
}