import { Command, CommandInput } from "@/components/ui/command";

export function SearchProductInput({className, ...props}: React.ComponentProps<typeof Command>) {
    return (
        <div className={className}>
            <Command {...props} className={className} >
                <CommandInput className="max-w-[350px] w-45" placeholder="search product"/>
            </Command>
        </div>
    )
}


