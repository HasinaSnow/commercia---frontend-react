import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { HorizontalBar } from "@/components/ui/horizontalBar";

const chartData = [
    {label: "Market", value: 1205, percentValue: 50, color: 'var(--color-cyan-500)'},
    {label: "Taxes", value: 1205, percentValue: 42, color: 'var(--color-orange-500)'},
    {label: "Taxes", value: 1205, percentValue: 42, color: 'var(--color-orange-500)'},
    {label: "Taxes", value: 1205, percentValue: 42, color: 'var(--color-orange-500)'},
    {label: "Taxes", value: 1205, percentValue: 42, color: 'var(--color-orange-500)'},
    {label: "Others", value: 1205, percentValue: 5, color: 'var(--color-blue-500)'}
]

export function CardExpensesChart({className, ...props}: React.ComponentProps<"div">) {
    return (
        <Card {...props} className={(className || '') + " bg-transparent flex flex-col"}>
            <CardHeader className="pb-0">
                <CardTitle>Expenses reports</CardTitle>
                <CardDescription>January - June 2024</CardDescription>
            </CardHeader>
            <CardContent className="overflow-auto">
                <div className="w-full space-y-3">
                    {chartData.map(data => 
                        <div className="w-full flex flex-col gap-0.5">
                            <div className="text-sm font-semibold">{data.label}</div>
                            <div className="font-light pl-1 text-muted-foreground text-xs">
                                <span style={{color: data.color}} className="font-semibold ">{data.percentValue}% </span>
                                ({data.value} ar)
                            </div>
                            <HorizontalBar className="ml-1" size={7} colorFill={data.color} percentValue={data.percentValue}/>
                        </div>
                    )}
                </div>
            </CardContent>

        </Card>
    )
}