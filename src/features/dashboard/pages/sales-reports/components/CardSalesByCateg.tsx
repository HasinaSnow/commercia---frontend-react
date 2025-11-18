import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { HorizontalBar } from "@/components/ui/horizontalBar";

const chartData = [
    {label: "Savon", value: 12055, percentValue: 58},
    {label: "Huile", value: 11323, percentValue: 45},
    {label: "Meca", value: 9202, percentValue: 38},
    {label: "Jouet", value: 4004, percentValue: 12},
    {label: "Boisson", value: 2044, percentValue: 5},
    {label: "Boisson", value: 2044, percentValue: 5},
    {label: "Boisson", value: 2044, percentValue: 5},
    {label: "Boisson", value: 2044, percentValue: 5},
    {label: "Boisson", value: 2044, percentValue: 5},
]

export function CardSalesByCateg({className, ...props}: React.ComponentProps<"div">) {
    return (
        <Card {...props} className={(className || '') + " bg-transparent flex flex-col"}>
            <CardHeader className="pb-0">
                <CardTitle>Sales by category</CardTitle>
                <CardDescription>January - June 2024</CardDescription>
            </CardHeader>
            <CardContent className="overflow-auto">
                <div className="w-full space-y-3">
                    {chartData.map(data => 
                        <div className="w-full flex flex-col gap-0.5">
                            <div className="text-sm font-semibold">{data.label}</div>
                            <div className="font-light pl-1 text-muted-foreground text-xs">
                                <span className="font-semibold ">{data.percentValue}% </span>
                                ({data.value} ar)
                            </div>
                            <HorizontalBar className="ml-1" size={7} colorFill={`var(--color-cyan-500`} percentValue={data.percentValue}/>
                        </div>
                    )}
                </div>
            </CardContent>

        </Card>
    )
}