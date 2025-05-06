import { Header } from "./header/Header";
import { SidebarMenu } from "./sidebar-menu/SidebarMenu";

export function Main() {
    return <div className="flex w-full h-full">
        <div className='border-r max-w-[23%] h-full px-4'>
            <SidebarMenu></SidebarMenu>
        </div>

        <div className='h-full flex flex-col border flex-1'>
            <Header></Header>
            <div className='border p-2 flex-1'>
                content
            </div>
        </div>
    </div>
}