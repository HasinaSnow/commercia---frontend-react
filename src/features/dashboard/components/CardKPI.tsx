import { BiDotsHorizontalRounded } from "react-icons/bi";

export interface CardKPIProps {
    title: string,
    amount: string,
    variation: number,
    lastPeriod: string
    className?: string,
    titleClassName?: string
}

export function CardKPI({ title, amount, variation, lastPeriod, className, titleClassName}: CardKPIProps) {
    return (
    <div className={"border shadow-sm rounded-md p-2 space-y-1 " + className || ''}>
        <div className="flex gap-1 items-center text-muted-foreground justify-between">
            <span className={titleClassName || '' + " font-medium text-sm"}>{title}</span>
            <span className="hover:bg-accent rounded p-1"><BiDotsHorizontalRounded/></span>
        </div>
        <div className="text-xl font-medium">{amount}</div>
        <div className="text-xs text-muted-foreground">
            vs {lastPeriod} <span className={'text-md ' + (variation >= 0 ? 'text-green-500': 'text-red-500')}>{variation < 0 ? "- " + -1 * variation : "+ " + variation}%</span>
        </div>
    </div>
    )
}