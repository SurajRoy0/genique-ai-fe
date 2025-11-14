"use client";
import * as React from "react"
import {
  LogOut,
  Sparkle,
} from "lucide-react";

import { NavMain } from "@/components/ui/nav-main"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenuButton,
  SidebarRail,
} from "@/components/ui/sidebar"
import { dashboardNavOptions } from "@/static/constants";
import AlertDialogPop from "../common/AlertDialogPop";
import { useUser } from "@/hooks/useUser";
import Link from "next/link";

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { logoutHandler } = useUser()
  const [isLogoutAlertOpen, setIsLogoutAlertOpen] = React.useState(false);
  const handleClose = () => setIsLogoutAlertOpen(false);
  const handleConfirm = () => logoutHandler();
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <Link
          href={'/'}
          className="flex items-center gap-2 mt-1"
        >
          <Sparkle className="size-7 text-foreground pl-2" />
          <div className="grid flex-1 text-left text-sm leading-tight">
            <span className="truncate font-semibold text-foreground">
              {`Genique AI`}
            </span>
            <span className="truncate text-xs text-foreground">{`Pro`}</span>
          </div>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={dashboardNavOptions} />
      </SidebarContent>
      <SidebarFooter className="border-t">
        <SidebarMenuButton onClick={() => setIsLogoutAlertOpen(true)} tooltip={'Log Out'}>
          <LogOut />
          <span>{`Log Out`}</span>
        </SidebarMenuButton>
      </SidebarFooter>
      <SidebarRail />
      <AlertDialogPop
        open={isLogoutAlertOpen}
        onClose={handleClose}
        title="Logout Confirmation"
        description="Are you sure you want to Logout?"
        actionText="Logout"
        onConfirm={handleConfirm}
      />
    </Sidebar>

  )
}
