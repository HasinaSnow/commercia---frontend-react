import { Outlet } from "react-router";
import { DashNavMenu } from "./components/DashNavMenu";
import { Button } from "@/components/ui/button";
import { BiSliderAlt } from "react-icons/bi";
import { FaFileExport } from "react-icons/fa6";

export function Dashboard() {

    return (
        <div className="w-full gap-2 h-full overflow-auto justify-center items-center flex flex-col">
            {/* dashboard header */}
            <div className="p-1 w-full flex items-center justify-between">
                <DashNavMenu/>
                <div className="space-x-1.5">
                    <Button size={'sm'} variant={'outline'}><BiSliderAlt /> Filters</Button>
                    <Button size={'sm'}><FaFileExport />Export</Button>
                </div>
            </div>
            {/* dashboard content */}
            <div className="flex-1 overflow-auto flex items-center justify-center w-full max-h-full">
                <Outlet />
            </div>
        </div>
    )
}