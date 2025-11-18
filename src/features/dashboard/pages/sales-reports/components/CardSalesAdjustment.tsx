import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { TbTaxEuro } from "react-icons/tb";

const adjustmentData = [
    {
        title: 'Total Remise',
        value: '123,000',
        color: 'bg-amber-400'
    },
    {
        title: 'Total Taxes',
        value: '320,000',
        color: 'bg-orange-400'
    },
    {
        title: 'Total Retour',
        value: '320,000',
        color: 'bg-red-500'
    },
    {
        title: 'Total Remise',
        value: '123,000',
        color: 'bg-amber-400'
    },
    {
        title: 'Total Taxes',
        value: '320,000',
        color: 'bg-orange-400'
    },
    {
        title: 'Total Retour',
        value: '320,000',
        color: 'bg-red-500'
    }
]

export function CardSalesAdjustment({className, ...props}: React.ComponentProps<"div">) {
    return (
        <Card {...props} className={(className || '') + " bg-transparent min-h-0 flex flex-col"}>
            <CardHeader className="">
                <CardTitle>Sales adjustement details</CardTitle>
                <CardDescription>Remise, taxes & retours</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 min-h-0 overflow-auto">
                <div className="w-full h-full space-y-4">
                    {adjustmentData.map(data => (
                        <div className="flex gap-2 items-center border-b pb-1.5">
                            <div className={"p-2 rounded text-white " + data.color}>
                                <TbTaxEuro size={25} />
                            </div>
                            <div className="flex flex-col ">
                                <span className="text-muted-foreground text-sm">{data.title}</span>
                                <span className="font-semibold text-md">{data.value} ar</span>
                            </div>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    )
}