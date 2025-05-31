import { MenuItemProps, SidebarMenuItem } from "@/layout/main/sidebar-menu/components/SidebarMenuItem";
import { isLinkActive } from "@/utils/isLinkActive";
import { NavLink, useLocation } from "react-router";

const dashMenuItems: MenuItemProps[] = [
    {
        // icon: <TbLayoutDashboard className="size-5"/>,
        label: 'Financial reports',
        path: 'financial-reports',
    },
    {
        // icon: <FiBox className="size-5"/>,
        label: 'Sales reports',
        path: 'sales-reports'
    },
    {
        // icon: <MdOutlineInventory2 className="size-5"/>,
        label: 'Stocks reports',
        path: 'stocks-reports'
    }
]

export function DashNavMenu() {
  const urlPath = useLocation().pathname

  return (
    <div className="flex gap-2 text-md text-muted-foreground">
        {dashMenuItems.map(item => {
            if(item.path) return <NavLink to={item.path}>
                <SidebarMenuItem isActive={isLinkActive(item.path, urlPath)} key={item.path} icon={item.icon} className="shadow-sm border" label={item.label} classNameLabel={item.classNameLabel + ' p-0 text-xs'} classNameActivelink="bg-accent text-primary"/>
            </NavLink>
            else return null
        })}
    </div>
  )
}
