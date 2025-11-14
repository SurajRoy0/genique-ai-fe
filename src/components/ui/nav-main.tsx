"use client";
import { type LucideIcon } from "lucide-react";
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { cn } from "@/utils/helperFunctions";
import CardWrapper from "../common/CardWrapper";

export function NavMain({
  items,
}: {
  items: {
    title: string;
    url: string;
    icon?: LucideIcon;
    isActive?: boolean;
  }[];
}) {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);

  // Only render once the component is mounted on the client
  useEffect(() => {
    setMounted(true);
  }, []);

  // Avoid rendering anything until after the client mount
  if (!mounted) return null;

  return (
    <SidebarGroup>
      <SidebarGroupLabel className="text-md font-bold text-foreground mb-2">My Space</SidebarGroupLabel>
      <SidebarMenu>
        {items.map((item, idx) => {
          const currNavOption = pathname === item.url;

          return (
            <Link key={idx} href={item.url}>
              {currNavOption ? (
                <CardWrapper>
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      className={`text-md flex items-center gap-2 h-9 font-medium text-foreground`}
                      tooltip={item.title}
                    >
                      {item.icon && <item.icon />}
                      <span>{item.title}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </CardWrapper>
              ) : (
                <SidebarMenuItem>
                  <SidebarMenuButton
                    className={`text-md flex items-center gap-2 h-9 text-muted-foreground hover:text-primary`}
                    tooltip={item.title}
                  >
                    {item.icon && <item.icon />}
                    <span>{item.title}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              )}
            </Link>
          );
        })}
      </SidebarMenu>
    </SidebarGroup>
  );
}
