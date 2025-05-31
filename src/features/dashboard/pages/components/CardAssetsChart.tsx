import { ResponsiveContainer, Label, PolarRadiusAxis, RadialBar, RadialBarChart } from "recharts"

import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import {
    ChartConfig,
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent,
} from "@/components/ui/chart"
const chartData = [{period: "january", Cash: 1260, MobileMoney: 250, Bank: 570}]

const chartConfig = {
    Cash: {
        label: "Cash",
        color: "var(--color-green-600)",
    },
    MobileMoney: {
        label: "Mobile Money",
        color: "var(--color-orange-500)",
    },
    Bank: {
        label: "Bank",
        color: "var(--color-yellow-500)",
    },
} satisfies ChartConfig

export function CardAssetsChart({className, ...props}: React.ComponentProps<"div">) {
    const totalVisitors = chartData[0].Cash + chartData[0].Bank + chartData[0].MobileMoney

    return (
        <Card {...props} className={className + " bg-transparent flex flex-col"}>
            <CardHeader className="pb-0">
                <CardTitle>Radial Chart - Stacked</CardTitle>
                <CardDescription>January - June 2024</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 min-h-0 items-center pb-0">
                <ChartContainer
                    config={chartConfig}
                    className="mx-auto aspect-square h-full w-full max-w-[250px]"
                >
                    <ResponsiveContainer className="h-auto">
                        <RadialBarChart
                            data={chartData}
                            endAngle={360}
                            innerRadius={75}
                            outerRadius={115}
                        >
                            <ChartTooltip
                                cursor={false}
                                content={<ChartTooltipContent hideLabel />}
                            />
                            <PolarRadiusAxis tick={false} tickLine={false} axisLine={false}>
                                <Label
                                    content={({ viewBox }) => {
                                        if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                                            return (
                                                <text x={viewBox.cx} y={viewBox.cy} textAnchor="middle">
                                                    <tspan
                                                        x={viewBox.cx}
                                                        y={(viewBox.cy || 0) - 5}
                                                        className="fill-foreground text-2xl font-bold"
                                                    >
                                                        {totalVisitors.toLocaleString() + ' Ar'}
                                                    </tspan>
                                                    <tspan
                                                        x={viewBox.cx}
                                                        y={(viewBox.cy || 0) + 20}
                                                        className="fill-muted-foreground"
                                                    >
                                                        Total Assets
                                                    </tspan>
                                                </text>
                                            )
                                        }
                                    }}
                                />
                            </PolarRadiusAxis>
                            <RadialBar
                                dataKey="Cash"
                                stackId="a"
                                cornerRadius={5}
                                fill="var(--color-Cash)"
                                className="stroke-transparent stroke-2"
                            />
                            <RadialBar
                                dataKey="Bank"
                                fill="var(--color-Bank)"
                                stackId="a"
                                cornerRadius={5}
                                className="stroke-transparent stroke-2"
                            />
                            <RadialBar
                                dataKey="MobileMoney"
                                fill="var(--color-MobileMoney)"
                                stackId="a"
                                cornerRadius={5}
                                className="stroke-transparent stroke-2"
                            />
                        </RadialBarChart>
                    </ResponsiveContainer>
                </ChartContainer>
            </CardContent>
            <CardFooter className="flex-col gap-2">
                <div className="text-xs flex gap-3 items-center justify-center">
                    {Object.entries(chartConfig).map(([key, value]) => (
                        <div className="flex items-center gap-1">
                        <span style={{backgroundColor: value.color}} className={"border size-2.5 rounded "}/>
                        <span>{key}</span>
                    </div>
                    ))}
                </div>
            </CardFooter>
        </Card>
    )
}
