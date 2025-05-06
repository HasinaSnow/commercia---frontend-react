import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { TermsPolicy } from "../components/TermsPolicy"

interface IRegisterProps extends React.ComponentPropsWithoutRef<"form"> {
    onSwitch: () => void
}

export function Register({className,  onSwitch, ...props}: IRegisterProps) {
    return <form className={cn("flex flex-col gap-6", className)} {...props}>
        <div className="flex flex-col items-center gap-2 text-center">
            <h1 className="text-2xl font-bold">Sign up</h1>
            <div className="text-center text-muted-foreground">
                 Already have an account?
                <Button onClick={onSwitch} className="h-0 px-0 pl-1 text-lg" variant={'link'}>Sign in</Button>
            </div>
        </div>
        <div className="grid gap-6">
            <div className="grid gap-2">
                <Label htmlFor="email">Pseudo</Label>
                <Input id="email" type="text" placeholder="your pseudo" required />
            </div>
            <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="m@example.com" required />
            </div>
            <div className="grid gap-2">
                <div className="flex justify-between items-center">
                    <Label htmlFor="password">Password</Label>
                </div>
                <Input id="password" type="password" required />
            </div>
            <Button type="submit" size={'lg'} className="w-full cursor-pointer text-lg">Sign up</Button>
        </div>
        <div className="text-center text-muted-foreground text-sm">
            By creating an account, you have read and agree to our
            <TermsPolicy/>
        </div>
    </form>
}
