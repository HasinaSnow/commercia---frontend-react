import React from "react";

export interface MenuItemProps {
    icon?: React.ReactNode,
    label: string,
    path?: string,
    classNameLabel?: string,
    isActive?: boolean,
    onSelect?: () => void,
    classNameActivelink?: string,
    className?: string
}

export function SidebarMenuItem({icon, label, isActive, classNameLabel, onSelect, classNameActivelink, className}: MenuItemProps) {
    return <div onClick={onSelect} className={ (isActive ? classNameActivelink || 'bg-primary text-primary-foreground' : 'hover:bg-accent hover:text-primary') + ` ${className || ''}` + " flex duration-200 items-center text-md cursor-pointer font-semibold p-2 rounded-sm gap-2 w-full" }>
        {(icon) ? <span className="p-0.5">{icon}</span> : null}
        <span className={classNameLabel}>{label}</span>
    </div>
}