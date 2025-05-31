import { HeaderPageInfo } from "./components/HeaderPageInfo";
import { HeaderProfileMenu } from "./components/HeaderProfileMenu";

export function Header() {

    return <div className="w-full h-full px-4 flex justify-between items-center">
        <HeaderPageInfo/>
        <HeaderProfileMenu/>
    </div>
}