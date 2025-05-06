import { Auth } from "./auth/Auth";
import { Main } from "./main/Main";

export const LayoutRouter = [
    { 
        index: true,
        Component: Auth
    },
    {
        path: '/app',
        Component: Main,
    }
]