
export function SidebarMenu () {
    return <div className="w-full h-full flex flex-col gap-1.5">
        <div className="border-b h-15 flex items-center w-full">
            sidebar menu header
        </div>

        <div className="border p-2 flex-1">
            sidebar menu items
        </div>

        <div className="border p-2">
            sidebar menu footer
        </div>
    </div>
}