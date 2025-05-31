import { CardKPI, CardKPIProps } from "../components/CardKPI";
import { CardAssetsChart } from "./components/CardAssetsChart";
import { CardExpensesChart } from "./components/CardExpensesChart";
import { CardFinancialChart } from "./components/CardFinancialChart";
import { CardTransactionTable } from "./components/CardTransactionTable";

export function FinancialReports() {
    const kpisData: CardKPIProps[] = [
        {
            title: 'Total Revenus',
            amount: '25,300.00 ar',
            lastPeriod: 'last month',
            variation: 5.6,
        },
        {
            title: 'Total Expenses',
            amount: '25,300.00 ar',
            lastPeriod: 'last month',
            variation: -2.3,
        },
        {
            title: 'Gross Profit',
            amount: '25,300.00 ar',
            lastPeriod: 'last month',
            variation: 3.6,
        }
    ]
    return (
    <div className="w-full h-full overflow-auto p-2 flex-1 grid md:grid-cols-7 gap-4 lg:grid-cols-3">
        {/* left section */}
        <div className="lg:col-span-2 md:col-span-7 h-full md:max-h-[350px] flex flex-col md:flex-row gap-4 w-full">
            {/* cardKpis */}
            <div className="flex flex-col sm:flex-row md:flex-col w-full gap-3 md:w-[35%]">
                { kpisData.map(data => <CardKPI 
                    title={data.title} 
                    variation={data.variation}
                    amount={data.amount}
                    lastPeriod={data.lastPeriod}
                    className={data.className + " w-full flex-1"}/>) }
            </div>
            {/* graph */}
            <CardFinancialChart className="rounded-md flex-1 h-full"/>
        </div>
        {/* right section */}
        <CardAssetsChart className="rounded-md lg:col-span-1 md:col-span-3 max-h-[325px]"/>
        <CardExpensesChart className="rounded-md lg:col-span-1 md:col-span-4 min-h-[325px] overflow-auto"/>
        <CardTransactionTable className="rounded-md lg:col-span-2 md:col-span-7 max-h-[350px]"/>
    </div>
    )
}