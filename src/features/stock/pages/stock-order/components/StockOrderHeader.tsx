import { Button } from "@/components/ui/button";
import { StockOrderFilters } from "./StockOrderFilters";
import { IoAdd } from "react-icons/io5";
import { Link, NavLink } from "react-router";

export function StockOrderHeader() {
    return (
        <div className="flex gap-3 justify-between items-center">
            <div className="flex-1 grid">
                <StockOrderFilters/>
            </div>

            <NavLink to={"new"}>
                <Button>
                <IoAdd/>
                <span className="hidden lg:block">New Order</span>
                </Button>
            </NavLink>
        </div>
    )
}