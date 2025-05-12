import { HeaderPageInfo } from "./components/HeaderPageInfo";
import { HeaderProfileMenu } from "./components/HeaderProfileMenu";

export function Header() {

    return <div className="h-15 w-full border-b px-4 flex justify-between items-center">
        <HeaderPageInfo/>
        <HeaderProfileMenu/>
    </div>
}