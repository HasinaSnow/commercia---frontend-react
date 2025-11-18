import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
  } from "@/components/ui/table"
import { BiDotsHorizontalRounded } from "react-icons/bi"

  export function CardTopSalesTable({className, ...props}: React.ComponentProps<"div">) {
    return (
        <Card {...props} className={(className || '') + " bg-transparent"}>
            <CardHeader className="flex justify-between items-center">
                <div className="space-y-2">
                    <CardTitle>Top sales performance</CardTitle>
                    <CardDescription>January - 2025</CardDescription>
                </div>
                <span className="hover:bg-accent rounded p-2"><BiDotsHorizontalRounded/></span>
            </CardHeader>
            <CardContent className="overflow-auto min-w-0">
                <Table>
                    <TableCaption>A list of your top products.</TableCaption>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="">Product</TableHead>
                            <TableHead>Unity</TableHead>
                            <TableHead>Quantity</TableHead>
                            <TableHead>Price</TableHead>
                            <TableHead className="text-right">Amount</TableHead>
                            <TableHead className="text-right">Options</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        <TableRow className="text-muted-foreground">
                            <TableCell className="">
                                <div className="text-md font-light flex flex-col">
                                    <span>Viande de boeuf</span>
                                    <span className="font-semibold text-xs">viande</span>
                                </div>
                            </TableCell>
                            <TableCell className="">kg</TableCell>
                            <TableCell className="">200</TableCell>
                            <TableCell className="">2,200 ar</TableCell>
                            <TableCell className="text-right font-semibold text-red-500">250.00 ar</TableCell>
                            <TableCell className="font-semibold">
                                <div className="flex justify-end items-center">
                                    <span className="p-2 hover:bg-accent rounded"><BiDotsHorizontalRounded/></span>
                                </div>
                            </TableCell>
                        </TableRow>
                        <TableRow className="text-muted-foreground">
                            <TableCell className="">
                                <div className="text-md font-light flex flex-col">
                                    <span>Coca</span>
                                    <span className="font-semibold text-xs">boisson</span>
                                </div>
                            </TableCell>
                            <TableCell className="">piece</TableCell>
                            <TableCell className="">200</TableCell>
                            <TableCell className="">2,200 ar</TableCell>
                            <TableCell className="text-right font-semibold text-red-500">250.00 ar</TableCell>
                            <TableCell className="font-semibold">
                                <div className="flex justify-end items-center">
                                    <span className="p-2 hover:bg-accent rounded"><BiDotsHorizontalRounded/></span>
                                </div>
                            </TableCell>
                        </TableRow>
                        <TableRow className="text-muted-foreground">
                            <TableCell className="">
                                <div className="text-md font-light flex flex-col">
                                    <span>ballon</span>
                                    <span className="font-semibold text-xs">jouet</span>
                                </div>
                            </TableCell>
                            <TableCell className="">piece</TableCell>
                            <TableCell className="">200</TableCell>
                            <TableCell className="">2,200 ar</TableCell>
                            <TableCell className="text-right font-semibold text-red-500">250.00 ar</TableCell>
                            <TableCell className="font-semibold">
                                <div className="flex justify-end items-center">
                                    <span className="p-2 hover:bg-accent rounded"><BiDotsHorizontalRounded/></span>
                                </div>
                            </TableCell>
                        </TableRow>
                        <TableRow className="text-muted-foreground">
                            <TableCell className="">
                                <div className="text-md font-light flex flex-col">
                                    <span>Viande de boeuf</span>
                                    <span className="font-semibold text-xs">viande</span>
                                </div>
                            </TableCell>
                            <TableCell className="">kg</TableCell>
                            <TableCell className="">200</TableCell>
                            <TableCell className="">2,200 ar</TableCell>
                            <TableCell className="text-right font-semibold text-red-500">250.00 ar</TableCell>
                            <TableCell className="font-semibold">
                                <div className="flex justify-end items-center">
                                    <span className="p-2 hover:bg-accent rounded"><BiDotsHorizontalRounded/></span>
                                </div>
                            </TableCell>
                        </TableRow>
                        <TableRow className="text-muted-foreground">
                            <TableCell className="">
                                <div className="text-md font-light flex flex-col">
                                    <span>Coca</span>
                                    <span className="font-semibold text-xs">boisson</span>
                                </div>
                            </TableCell>
                            <TableCell className="">piece</TableCell>
                            <TableCell className="">200</TableCell>
                            <TableCell className="">2,200 ar</TableCell>
                            <TableCell className="text-right font-semibold text-red-500">250.00 ar</TableCell>
                            <TableCell className="font-semibold">
                                <div className="flex justify-end items-center">
                                    <span className="p-2 hover:bg-accent rounded"><BiDotsHorizontalRounded/></span>
                                </div>
                            </TableCell>
                        </TableRow>
                        <TableRow className="text-muted-foreground">
                            <TableCell className="">
                                <div className="text-md font-light flex flex-col">
                                    <span>ballon</span>
                                    <span className="font-semibold text-xs">jouet</span>
                                </div>
                            </TableCell>
                            <TableCell className="">piece</TableCell>
                            <TableCell className="">200</TableCell>
                            <TableCell className="">2,200 ar</TableCell>
                            <TableCell className="text-right font-semibold text-red-500">250.00 ar</TableCell>
                            <TableCell className="font-semibold">
                                <div className="flex justify-end items-center">
                                    <span className="p-2 hover:bg-accent rounded"><BiDotsHorizontalRounded/></span>
                                </div>
                            </TableCell>
                        </TableRow>
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    )
}