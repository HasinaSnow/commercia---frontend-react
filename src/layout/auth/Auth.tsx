import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Register } from "./pages/Register";
import { Login } from "./pages/Login";
import { NavLink } from "react-router";

export function Auth() {
    const [isLogin, setIsLogin] = useState(true)
    const handleSwitch = () => setIsLogin(!isLogin)

    return <div className="flex items-center justify-center w-full h-full gap-4 px-7">
        <div className="flex-1 p-2 space-y-3 max-w-[600px]">
            <h1 className="text-3xl font-bold">Welcome to Commercia</h1>
            <h3 className="text-muted-foreground font-semibold text-xl">Run your business with complete simplicity.</h3>
            <p className="text-muted-foreground">Centralize your sales, inventory, invoicing, and performance in one single application. Save time, make better decisions, and grow your business with confidence.</p>
            <Button className="text-lg" size={'lg'} variant={'outline'}><NavLink to={'../app/dash/'}>View Demo</NavLink></Button>
        </div>
        <div className="border px-4 py-5 shadow rounded-lg max-w-[360px]">
            {isLogin ? <Login onSwitch={handleSwitch}/>  : <Register onSwitch={handleSwitch}/>}
        </div>
    </div>
}