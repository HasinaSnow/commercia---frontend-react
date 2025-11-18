import { MenuItemProps, SidebarMenuItem } from "@/layout/main/sidebar-menu/components/SidebarMenuItem";
import { NavLink, useLocation } from "react-router";
import { isLinkActive } from "@/utils/isLinkActive";

const stockMenuItems: MenuItemProps[] = [
    {
        label: 'Inventory',
        path: 'inventory',
    },
    {
        label: 'Order Stock',
        path: 'stock-order'
    }
]

export function StockNavMenu({ className, ...props }: React.ComponentProps<"div">) {
    const urlPath = useLocation().pathname

    return (
        <div {...props} className={className + " flex gap-2 text-md text-muted-foreground"}>
        {stockMenuItems.map(item => {
            if(item.path) return <NavLink to={item.path}>
                <SidebarMenuItem isActive={isLinkActive(item.path, urlPath)} key={item.path} icon={item.icon} className="shadow-sm border" label={item.label} classNameLabel={item.classNameLabel + ' p-0 text-xs'} classNameActivelink="bg-accent text-primary"/>
            </NavLink>
            else return null
        })}
    </div>
    )
}