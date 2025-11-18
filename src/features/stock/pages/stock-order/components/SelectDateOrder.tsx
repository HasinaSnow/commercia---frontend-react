import { format } from "date-fns"
import { Calendar as CalendarIcon, ChevronDown, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { useState } from "react"

export function SelectDateOrder() {
  const [date, setDate] = useState<Date>()
  const [open, setOpen] = useState(false)

  const resetValue = (e: React.MouseEvent) => {
    e.preventDefault()
    setDate(undefined)
  }

const onSelectDate = (value: Date) => {
  setDate(value)
  setOpen(false)
}


  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <div className="relative">
          <Button
            variant="outline"
            role="combobox"
            data-empty={!date}
            className="w-40 justify-between font-normal"
          >
            <CalendarIcon className="text-muted-foreground" />
            {date ? <span>{format(date, "dd MMM yyyy")}</span> : <span className="text-muted-foreground font-normal">Select date</span>}
            <ChevronDown className="ml-2 opacity-50 text-muted-foreground" />
          </Button>
          {date ? <X onClick={(e) => resetValue(e)} size={16} className="text-muted-foreground z-50 absolute top-2.5 right-8" /> : ''}
        </div>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-auto p-0">
        <Calendar required mode="single" selected={date} onSelect={onSelectDate} />
      </PopoverContent>
    </Popover>
  )
}