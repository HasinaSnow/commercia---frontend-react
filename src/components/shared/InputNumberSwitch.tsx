import { useState } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";

function parseString(value: string, maxLength: number = 3) {
    if(value.length > maxLength) value = value.slice(0, 3)
    if(/^0\d+/.test(value)) {
        return value.replace(/^0+/, '')
    }
    return value
}

type InputNumberProps = {min?: number, max?: number, initial?: number}
export function InputNumberSwitch({min = 0, max = 999, initial = 0}: InputNumberProps) {
    const [value, setValue] = useState(initial)
    const handleDecrement = () => {
        setValue(prev => prev > min ? prev - 1 : min)
    }
    const handleIncrement = () => {
        setValue(prev => prev < max ? prev + 1 : max)
    }
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const targetValue = parseString(e.target.value)
        const parsedValue = parseInt(targetValue)
        if(!isNaN(parsedValue)) setValue(parsedValue)
        else setValue(min)
    }

    return (
        <div className="flex gap-2 items-center">
            <Button disabled={value == min} onClick={handleDecrement} className="size-7" variant={'outline'}>-</Button>
            <Input
                type="number"
                className="border-none text-center w-14 appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [moz-appearence:textfield]"
                value={parseString(value.toString())}
                onChange={handleInputChange}
                min={0} max={999} maxLength={3}
            />
            <Button disabled={value == max} onClick={handleIncrement} className="size-7" variant={'outline'}>+</Button>
        </div>
    )
}