import { Check, ChevronDown, X } from "lucide-react"
import { cn } from "@/lib/utils"
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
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

const fruits = [
    { value: "apple", label: "Pomme" },
    { value: "banana", label: "Bananeeee" },
    { value: "orange", label: "Orange" },
    { value: "mango", label: "Mangue" },
]

export function SelectCateg() {
    const [open, setOpen] = useState(false)
    const [value, setValue] = useState("")
    const [suggestions, setSuggestions] = useState(false)
    const onSearchValueChange = (value: string) => {
        console.log('search value change', value)
        setSuggestions(value !== '')
    }

    const resetValue = (e: React.MouseEvent) => {
        e.preventDefault()
        setValue('')
    }

    const onOpenCategItems = (value: boolean) => {
        setOpen(value)
        setSuggestions(false)
    }

    return (
        <Popover open={open} onOpenChange={onOpenCategItems}>
            <PopoverTrigger asChild>
                <div className="relative">
                    <Button
                        variant="outline"
                        role="combobox"
                        aria-expanded={open}
                        className="w-40 justify-between font-normal"
                    >
                        {value
                            ? fruits.find((fruit) => fruit.value === value)?.label
                            : <span className="text-muted-foreground font-normal">Select Category</span>}
                            <ChevronDown className="ml-2 opacity-50" />
                    </Button>
                    {value ? <X onClick={(e) => resetValue(e)} size={16} className="text-muted-foreground z-50 absolute top-2.5 right-8" /> : ''}
                </div>
            </PopoverTrigger>
            <PopoverContent className="w-40 p-0">
                <Command>
                    <CommandInput onValueChange={onSearchValueChange} placeholder="search category..." />
                   {suggestions ?  <CommandList>
                        <CommandEmpty>Category not found.</CommandEmpty>
                        <CommandGroup>
                            {fruits.map((fruit) => (
                                <CommandItem
                                    key={fruit.value}
                                    value={fruit.value}
                                    onSelect={(currentValue) => {
                                        setValue(currentValue === value ? "" : currentValue)
                                        setOpen(false)
                                    }}
                                >
                                    {fruit.label}
                                    <Check
                                        className={cn(
                                            "ml-auto",
                                            value === fruit.value ? "opacity-100" : "opacity-0"
                                        )}
                                    />
                                </CommandItem>
                            ))}
                        </CommandGroup>
                    </CommandList> : ''}
                </Command>
            </PopoverContent>
        </Popover>
    )
}
