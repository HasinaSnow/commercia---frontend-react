import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartConfig, ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Area, Bar, CartesianGrid, ComposedChart, XAxis, YAxis } from "recharts"

export type ChartDataBusness = {
    y: string,
    revenue: number,
    expense: number,
    profit: number
}

const chartData: ChartDataBusness[] = [
    { y: "January", revenue: 186, expense: 80, profit: 80 },
    { y: "February", revenue: 305, expense: 201, profit: 201 },
    { y: "March", revenue: 237, expense: 120, profit: 120 },
    { y: "April", revenue: 73, expense: 190, profit: 190 },
    { y: "May", revenue: 209, expense: 130, profit: -130 },
    { y: "June", revenue: 214, expense: 140, profit: 140 },
  ]

  const chartConfig = {
    revenue: {
      label: "revenue",
      color: "var(--color-cyan-600)",
    },
    expense: {
      label: "expense",
      color: "var(--color-red-500)",
    },
    profit: {
      label: 'profit',
      color: 'var(--color-green-600)'
    }
  } satisfies ChartConfig

export function CardFinancialChart({className, ...props}: React.ComponentProps<"div">){
    return (
        <Card {...props} className={(className || '') + " bg-transparent flex flex-col"}>
            <CardHeader>
                <CardTitle>Chart - Busness performance</CardTitle>
                <CardDescription>Revenue, Expenses & Profit</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 min-h-0">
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
                            domain={([min, max]) => {
                                const desiredTickCount = 5
                                const rawRange = max - min || 1
                                const roughStep = rawRange / (desiredTickCount - 1)
                                const magnitude = Math.pow(10, Math.floor(Math.log10(roughStep)))
                                const step = Math.ceil(roughStep / magnitude) * magnitude
                                let niceMin = Math.floor(min / step) * step
                                let niceMax = Math.ceil(max / step) * step
                                if(min <= niceMin) niceMin -= step
                                if(max >= niceMax) niceMax += step
                                return [niceMin, niceMax]
                            }}
                            tickLine={false}
                            axisLine={false}
                            tickFormatter={(value) => value + '$'}
                            />
                        <ChartTooltip
                            cursor={false}
                            content={<ChartTooltipContent indicator="line" />}
                        />
                        <Bar dataKey="revenue" fill="var(--color-revenue)" radius={4} />
                        <Bar dataKey="expense" fill="var(--color-expense)" radius={4} />
                        <defs>
                            <linearGradient id="fillprofitPositive" x1="0" y1="0" x2="0" y2="1">
                                <stop
                                offset="60%"
                                stopColor="var(--color-profit)"
                                stopOpacity={0.5}
                                />
                                <stop
                                offset="80%"
                                stopColor="var(--color-expense)"
                                stopOpacity={0.5}
                                />
                            </linearGradient>
                        </defs>
                        <Area
                            dataKey="profit"
                            type="monotone"
                            fill="url(#fillprofitPositive)"
                            fillOpacity={0.4}
                            stroke="var(--color-profit)"
                            stackId="a"
                            />
                        <ChartLegend content={<ChartLegendContent/>}/>
                    </ComposedChart>
                </ChartContainer>
            </CardContent>
        </Card>
    )
}