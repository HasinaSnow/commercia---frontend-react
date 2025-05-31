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

  export function CardTransactionTable({className, ...props}: React.ComponentProps<"div">) {
    return (
        <Card {...props} className={(className || '') + " bg-transparent flex flex-col"}>
            <CardHeader className="flex justify-between items-center">
                <div className="space-y-2">
                    <CardTitle>Table - Recent Cash flows</CardTitle>
                    <CardDescription>Debit, Credit ...</CardDescription>
                </div>
                <span className="hover:bg-accent rounded p-2"><BiDotsHorizontalRounded/></span>
            </CardHeader>
            <CardContent className="overflow-auto">
                <Table>
                    <TableCaption>A list of your recent invoices.</TableCaption>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="">Descritpion</TableHead>
                            <TableHead>User</TableHead>
                            <TableHead>Depuis</TableHead>
                            <TableHead>Vers</TableHead>
                            <TableHead className="text-right">Amount</TableHead>
                            <TableHead className="text-right">Options</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        <TableRow className="text-muted-foreground">
                            <TableCell className="">
                                <div className="text-md font-light flex flex-col">
                                    <span>Achat de marchandise</span>
                                    <span className="font-semibold text-xs">Decaissement</span>
                                </div>
                            </TableCell>
                            <TableCell className="">User 2</TableCell>
                            <TableCell className="">Cash</TableCell>
                            <TableCell className="">Fournisseur</TableCell>
                            <TableCell className="text-right font-semibold text-red-500">$250.00</TableCell>
                            <TableCell className="font-semibold">
                                <div className="flex justify-end items-center">
                                    <span className="p-2 hover:bg-accent rounded"><BiDotsHorizontalRounded/></span>
                                </div>
                            </TableCell>
                        </TableRow>
                        <TableRow className="text-muted-foreground">
                            <TableCell className="">
                                <div className="text-md font-light flex flex-col">
                                    <span>Ventes de produits</span>
                                    <span className="font-semibold text-xs">Encaissement</span>
                                </div>
                            </TableCell>
                            <TableCell className="">User 2</TableCell>
                            <TableCell className="">Client</TableCell>
                            <TableCell className="">Cash</TableCell>
                            <TableCell className="text-right font-semibold text-green-500">$250.00</TableCell>
                            <TableCell className="font-semibold">
                                <div className="flex justify-end items-center">
                                    <span className="p-2 hover:bg-accent rounded"><BiDotsHorizontalRounded/></span>
                                </div>
                            </TableCell>
                        </TableRow>
                        <TableRow className="text-muted-foreground">
                            <TableCell className="">
                                <div className="text-md font-light flex flex-col">
                                    <span>Virement interne</span>
                                    <span className="font-semibold text-xs">Transfert interne</span>
                                </div>
                            </TableCell>
                            <TableCell className="">User 2</TableCell>
                            <TableCell className="">Cash</TableCell>
                            <TableCell className="">Banque</TableCell>
                            <TableCell className="text-right  ">
                                <div className="flex flex-col">
                                    <span className="text-yellow-500 font-semibold">$250.00</span>
                                    <span className="text-xs">frais: $250.00</span>
                                </div>
                            </TableCell>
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