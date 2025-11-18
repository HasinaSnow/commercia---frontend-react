import { InputNumberSwitch } from "@/components/shared/InputNumberSwitch";

export function VendorOrderProduct({className, ...props}: React.ComponentProps<'div'>) {
    return (
        <div {...props} className={className + " w-full cursor-pointer border hover:bg-muted/50 duration-200 min-w-25 rounded-md p-2 flex gap-1 justify-between items-center"}>
            {/* left */}
            <div className="flex flex-col">
                <div className="text-muted-foreground flex gap-1 items-center">
                    {/* <Badge variant={'secondary'} className="hidden md:block font-semibold text-xs">product</Badge> */}
                    <span className="text-md w-full line-clamp-1">T-shirt coton</span>
                </div>
                <div className="font-light block text-xs text-muted-foreground px-2">
                    Vêtements - <span>12,000 ar</span>
                </div>

            </div>
            {/* right */}
            <div className="flex gap-2 items-center">
                <InputNumberSwitch/>
            </div>
            {/* right */}
            <div className="">
                150000ar
            </div>
        </div>
    )
}