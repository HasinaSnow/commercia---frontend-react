import React from "react";

export interface MenuItemProps {
    icon: React.ReactNode,
    label: string,
    path?: string,
    classNameLabel?: string,
    isActive?: boolean,
    onSelect?: () => void
}

export function SidebarMenuItem({icon, label, isActive, classNameLabel, onSelect}: MenuItemProps) {
    return <div onClick={onSelect} className={ (isActive ? 'bg-primary text-primary-foreground' : 'hover:bg-accent hover:text-primary') + " flex duration-200 items-center text-md cursor-pointer font-semibold p-2 rounded-sm gap-2 w-full" }>
        <span className="p-0.5">{icon}</span>
        <span className={classNameLabel || '' + ' hidden lg:block'}>{label}</span>
    </div>
}