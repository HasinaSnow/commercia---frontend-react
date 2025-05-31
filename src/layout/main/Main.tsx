import { Header } from "./header/Header";
import { SidebarMenu } from "./sidebar-menu/SidebarMenu";
import { Outlet } from "react-router";

export function Main() {
    return <div className="flex justify-center items-center w-full h-full">
        <div className='border-r w-fit hidden sm:block lg:w-[225px] h-full px-4'>
            <SidebarMenu></SidebarMenu>
        </div>
        <div className='flex flex-col h-full flex-1 justify-center items-center'>
            <div className="p-1 border-b w-full">
                <Header></Header>
            </div>
            <div className='p-2 overflow-auto flex-1 justify-center w-full max-h-full items-center flex'>
                <Outlet/>
            </div>
        </div>
    </div>
}