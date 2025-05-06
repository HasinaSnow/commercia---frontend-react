import { Login } from "./pages/login";

export function Auth() {
    return <div className="flex items-center w-full h-full gap-4">
        <div className="border flex-1 p-2">
            app description
        </div>
        <div className="border p-2">
            <Login></Login>
        </div>
    </div>
}