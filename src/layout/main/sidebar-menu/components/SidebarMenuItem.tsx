import React from "react";

export interface MenuItemProps {
    icon: React.ReactNode,
    label: string,
    path?: string,
    classNameLabel?: string,
    isActive?: boolean
}

export function SidebarMenuItem({icon, label, isActive, classNameLabel}: MenuItemProps) {
    return <div className={ (isActive ? 'bg-primary text-secondary' : '') + " flex hover:bg-accent hover:text-primary duration-200 items-center text-md cursor-pointer font-semibold p-2 rounded-sm gap-2 w-full" }>
        <span className="p-0.5">{icon}</span>
        <span className={classNameLabel || '' + ' hidden lg:block'}>{label}</span>
    </div>
}