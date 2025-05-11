import { HeaderTitleSection } from "./components/HeaderTitleSection";

export function Header() {

    return <div className="h-15 w-full border-b px-4 flex justify-between items-center">
        <HeaderTitleSection/>
        <div className="">
            notif, profile
        </div>
    </div>
}