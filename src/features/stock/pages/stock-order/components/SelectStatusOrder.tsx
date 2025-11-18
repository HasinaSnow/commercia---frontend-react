import { Check, ChevronDown, X } from "lucide-react"
import { cn } from "@/lib/utils"
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandItem,
    CommandList,
} from "@/components/ui/command"
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { orderStockStatus } from "../../stock.data"


export function SelectStatusOrder() {
    const [open, setOpen] = useState(false)
    const [value, setValue] = useState("")
    const resetValue = (e: React.MouseEvent) => {
      e.preventDefault()
      setValue('')
    }

    const levelItem = (color: string, label: string) =>  (
    <div className="flex items-center gap-2 w-full line-clamp-1">
      <span className=" h-1.5 w-1.5 rounded-full" style={{backgroundColor: color}}></span>
      <span className="text-sm line-clamp-1">{label}</span>
    </div>)

    const handleLevelItem = (value: string) => {
      const level = orderStockStatus.find(level => level.id == value)
      return levelItem(level?.color || '', level?.label || '')
    }

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
                <div className="relative w-40">
                    <Button
                        variant="outline"
                        role="combobox"
                        aria-expanded={open}
                        className="w-40 font-normal justify-between"
                    >
                        {value
                            ? handleLevelItem(value)
                            : <span className="text-muted-foreground font-normal line-clamp-1">Select Status</span>}
                            <ChevronDown className="ml-2 opacity-50" />
                    </Button>
                    {value ? <X onClick={(e) => resetValue(e)} size={16} className="text-muted-foreground z-50 absolute top-2.5 right-8" /> : ''}
                </div>
            </PopoverTrigger>
            <PopoverContent align="start" className="w-40 p-0">
                <Command>
                   <CommandList>
                        <CommandEmpty>Stock Order not found.</CommandEmpty>
                        <CommandGroup className="">
                            {orderStockStatus.map((level) => (
                                <CommandItem
                                    key={level.id}
                                    value={level.id}
                                    onSelect={(currentValue) => {
                                        setValue(currentValue === value ? "" : currentValue)
                                        setOpen(false)
                                    }}
                                >
                                  {levelItem(level.color, level.label)}
                                  <Check className={cn("ml-auto",value === level.id ? "opacity-100" : "opacity-0")}/>
                                </CommandItem>
                            ))}
                        </CommandGroup>
                    </CommandList>
                </Command>
            </PopoverContent>
        </Popover>
    )
}
