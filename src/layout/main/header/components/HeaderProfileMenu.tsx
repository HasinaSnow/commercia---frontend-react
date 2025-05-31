import { FaRegUser } from "react-icons/fa";
import { Switch } from "@/components/ui/switch"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useTheme } from "@/layout/hooks/useTheme";
import { Label } from "@radix-ui/react-label";

export function HeaderProfileMenu() {
  const {theme, setTheme } = useTheme()
  console.log('render')

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <div className="flex items-center gap-2 border border-transparent hover:border-muted-foreground py-1 px-2 rounded cursor-pointer mx-2">
              <div className="border p-2 bg-primary text-primary-foreground rounded-full">
                  <FaRegUser className="text-xl" />
              </div>
              <div className="flex flex-col">
                  <span className="font-semibold text-md leading-5">User name</span>
                  <span className="font-light text-sm text-muted-foreground">client manager</span>
              </div>
          </div>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56 mr-5">
        <DropdownMenuLabel>My Account</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem>Profile</DropdownMenuItem>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>Invite users</DropdownMenuSubTrigger>
            <DropdownMenuPortal>
              <DropdownMenuSubContent>
                <DropdownMenuItem>Email</DropdownMenuItem>
                <DropdownMenuItem>Message</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>More...</DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuPortal>
          </DropdownMenuSub>
          <DropdownMenuItem className="flex items-center justify-between">
            <Label className="flex-1 leading-5" htmlFor="darkMode">Dark Theme</Label>
            <Switch id="darkMode" checked={theme == 'dark'} onCheckedChange={() => setTheme(theme == 'dark'?'light':'dark')} />
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
