import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Register } from "./pages/Register";
import { Login } from "./pages/Login";

export function Auth() {
    const [isLogin, setIsLogin] = useState(true)
    const handleSwitch = () => setIsLogin(!isLogin)

    return <div className="flex items-center justify-center w-full h-full gap-4 px-7">
        <div className="flex-1 p-2 space-y-3 max-w-[600px]">
            <h1 className="text-3xl font-bold">Welcome to [platform name]</h1>
            <h3 className="text-muted-foreground font-semibold text-xl">Lorem ipsum dolor sit amet consectetur.</h3>
            <p className="text-muted-foreground">Lorem ipsum dolor sit amet consectetur adipisicing elit. Harum maxime placeat, sed modi explicabo obcaecati beatae nesciunt cum debitis pariatur consectetur molestiae asperiores ex. Itaque facilis deserunt laudantium inventore saepe.</p>
            <Button className="text-xl" size={'lg'} variant={'outline'}>Join us</Button>
        </div>
        <div className="border px-4 py-5 shadow rounded-lg max-w-[360px]">
            {isLogin ? <Login onSwitch={handleSwitch}/>  : <Register onSwitch={handleSwitch}/>}
        </div>
    </div>
}