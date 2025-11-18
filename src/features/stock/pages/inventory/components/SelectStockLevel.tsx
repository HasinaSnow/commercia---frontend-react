import { Check, ChevronDown, X } from "lucide-react"
import { cn } from "@/lib/utils"
import {
    Command,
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

type TStockLevel = {value: string, label: string, color: string}
const stockLevel: TStockLevel[] = [
  {
    value: 'inStock',
    label: 'In Stock',
    color: 'bg-green-400'
  },
  {
    value: 'lowStock',
    label: 'Low Stock',
    color: 'bg-yellow-400'
  },
  {
    value: 'outOfStock',
    label: 'Out Of Stock',
    color: 'bg-red-400'
  }
]

export function SelectStockLevel() {
    const [open, setOpen] = useState(false)
    const [value, setValue] = useState("")
    const resetValue = (e: React.MouseEvent) => {
      e.preventDefault()
      setValue('')
    }

    const levelItem = (color: string, label: string) =>  (<div className="flex items-center gap-2">
      <span className={color + " h-1.5 w-1.5 rounded-full"}></span>
      <span className="text-sm">{label}</span>
    </div>)

    const handleLevelItem = (value: string) => {
      const level = stockLevel.find(level => level.value == value)
      return levelItem(level?.color || '', level?.label || '')
    }

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
                <div className="relative">
                    <Button
                        variant="outline"
                        role="combobox"
                        aria-expanded={open}
                        className="w-40 justify-between font-normal"
                    >
                        {value
                            ? handleLevelItem(value)
                            : <span className="text-muted-foreground font-normal">Stock Level</span>}
                            <ChevronDown className="ml-2 opacity-50" />
                    </Button>
                    {value ? <X onClick={(e) => resetValue(e)} size={16} className="text-muted-foreground z-50 absolute top-2.5 right-8" /> : ''}
                </div>
            </PopoverTrigger>
            <PopoverContent align="start" className="w-40 p-0">
                <Command>
                   <CommandList>
                        <CommandGroup>
                            {stockLevel.map((level) => (
                                <CommandItem
                                    key={level.value}
                                    value={level.value}
                                    onSelect={(currentValue) => {
                                        setValue(currentValue === value ? "" : currentValue)
                                        setOpen(false)
                                    }}
                                >
                                  {levelItem(level.color, level.label)}
                                  <Check className={cn("ml-auto",value === level.value ? "opacity-100" : "opacity-0")}/>
                                </CommandItem>
                            ))}
                        </CommandGroup>
                    </CommandList>
                </Command>
            </PopoverContent>
        </Popover>
    )
}
