import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartConfig, ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Area, CartesianGrid, ComposedChart, XAxis, YAxis } from "recharts";

  const chartConfig = {
    sales: {
      label: "total sales",
      color: "var(--color-cyan-600)",
    }
  } satisfies ChartConfig

  export type ChartDataSales = {
    y: string,
    sales: number,
    variation: number
  }

  const chartData: ChartDataSales[] = [
      { y: "January", sales: 186, variation: 80 },
      { y: "February", sales: 305, variation: 201 },
      { y: "March", sales: 237, variation: 120 },
      { y: "April", sales: 73, variation: 190 },
      { y: "May", sales: 209, variation: 130130 },
      { y: "June", sales: 214, variation: 140 },
      { y: "July", sales: 186, variation: 80 },
      { y: "August", sales: 305, variation: 201 },
      { y: "September", sales: 237, variation: 120 },
      { y: "October", sales: 73, variation: 190 },
      { y: "November", sales: 209, variation: 130130 },
      { y: "December", sales: 214, variation: 140 },
    ]

export function CardSalesChart({ className, ...props }: React.ComponentProps<"div">) {
    return (
        <Card {...props} className={(className || '') + " bg-transparent flex flex-col"}>
            <CardHeader>
                <CardTitle>Sales performance</CardTitle>
                <CardDescription>variation of sales</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 min-h-0 overflow-auto">
                <ChartContainer className="h-full w-full" config={chartConfig}>
                    <ComposedChart className="flex-1" data={chartData}>
                        <CartesianGrid vertical={false}/>
                        <XAxis
                            dataKey="y"
                            tickLine={false}
                            axisLine={false}
                            tickFormatter={(value) => value.slice(0, 3)}
                            />
                        <YAxis
                            tickLine={false}
                            axisLine={false}
                            tickFormatter={(value) => value + '$'}
                            />
                        <ChartTooltip
                            cursor={false}
                            content={<ChartTooltipContent indicator="line" />}
                        />
                        <defs>
                            <linearGradient id="fillSales" x1="0" y1="0" x2="0" y2="1">
                                <stop
                                offset="2%"
                                stopColor="var(--color-sales)"
                                stopOpacity={0.9}
                                />
                                <stop
                                offset="80%"
                                stopColor="var(--color-sales)"
                                stopOpacity={0.1}
                                />
                            </linearGradient>
                        </defs>
                        <Area
                            dataKey="sales"
                            type="monotone"
                            fill="url(#fillSales)"
                            fillOpacity={0.4}
                            stroke="var(--color-sales)"
                            stackId="a"
                            />
                        <ChartLegend content={<ChartLegendContent/>}/>
                    </ComposedChart>
                </ChartContainer>
            </CardContent>
        </Card>
    )
}