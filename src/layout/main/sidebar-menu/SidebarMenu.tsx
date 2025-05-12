import { SiCivicrm } from "react-icons/si";
import { MdOutlineSettings } from "react-icons/md";
import { FiShoppingBag } from "react-icons/fi";
import { TbLogout } from "react-icons/tb";
import { FiBox } from "react-icons/fi";
import { TbLayoutDashboard } from "react-icons/tb";
import { MdOutlineInventory2 } from "react-icons/md";
import { BiHelpCircle } from "react-icons/bi";
import { NavLink, useLocation } from "react-router"
import { MenuItemProps, SidebarMenuItem } from "./components/SidebarMenuItem";

const menuITemsTop: MenuItemProps[] = [
    {
        icon: <TbLayoutDashboard className="size-5"/>,
        label: 'Dashboard',
        path: 'dash',
    },
    {
        icon: <FiBox className="size-5"/>,
        label: 'Product',
        path: 'product'
    },
    {
        icon: <FiShoppingBag className="size-5"/>,
        label: 'Order',
        path: 'order'
    },
    {
        icon: <MdOutlineInventory2 className="size-5"/>,
        label: 'Inventory',
        path: 'inventory'
    }
]
const menuItemsBottom: MenuItemProps[] = [
    {
        icon: <MdOutlineSettings className="size-5"/>,
        label: 'Settings'
    },
    {
        icon: <BiHelpCircle className="size-5"/>,
        label: 'Help'
    }
]


export function SidebarMenu () {
    const location = useLocation()
    const isLinkActive = (path: string) => {
        const pathname = location.pathname.split('/')
        return pathname.includes(path)
    }
    console.log('render', location.pathname)

    return <div className="w-full h-full flex flex-col gap-1.5">
        <div className="border-b h-15 flex gap-2 items-center w-full">
            <span className="border p-2.5 rounded-sm bg-primary text-primary-foreground"><SiCivicrm/></span>
            <span className="font-bold text-xl hidden lg:block">Logo CRM</span>
        </div>

        <div className="flex-1 flex flex-col justify-between ">
            <div className="flex flex-col gap-2 text-md text-muted-foreground">
                {menuITemsTop.map(item => {
                    if(item.path) return <NavLink to={item.path}>
                        <SidebarMenuItem isActive={isLinkActive(item.path)} key={item.path} icon={item.icon} label={item.label} classNameLabel={item.classNameLabel}/>
                    </NavLink>
                    else return <SidebarMenuItem key={item.label} icon={item.icon} label={item.label} classNameLabel={item.classNameLabel}/>
                })}
            </div>
            <div className="space-y-1 text-md text-muted-foreground">
                {menuItemsBottom.map(item => {
                    if(item.path) return <NavLink to={item.path}>
                        <SidebarMenuItem isActive={item.isActive} key={item.label} icon={item.icon} label={item.label} classNameLabel={item.classNameLabel}/>
                    </NavLink>
                    else return <SidebarMenuItem isActive={item.isActive} key={item.label} icon={item.icon} label={item.label} classNameLabel={item.classNameLabel}/>
                })}
            </div>
        </div>

        <div className="border-t py-1.5 text-md text-muted-foreground">
            <SidebarMenuItem icon={<TbLogout className="size-5"/>} label='Log Out' classNameLabel='text-primary hidden lg:block'/>
            <span className="px-3 font-light text-sm hidden lg:block">v1.2.0 Pro</span>
        </div>
    </div>
}