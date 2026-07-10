"use client";

import {
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { type LucideIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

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

  return (
    <SidebarGroup className="p-0">
      <SidebarMenu className="gap-1.5">
        {items?.map((item) => {
          const isActive = item.isActive || pathname === item.url;

          return (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton
                asChild
                tooltip={item.title}
                className={`relative h-11 w-full rounded-xl transition-all duration-150 pl-4 flex items-center gap-3 font-medium text-[14px] group/item ${
                  isActive
                    ? "bg-[#24221B] text-[#E2B342] hover:bg-[#2A271E] hover:text-[#E2B342]"
                    : "text-gray-400 hover:bg-gray-800/30 hover:text-gray-200"
                }`}
              >
                <Link href={item.url}>
                  {/* Active Gold Line Indicator */}
                  {isActive && (
                    <div className="absolute left-0 top-1/4 bottom-1/4 w-[3px] bg-[#E2B342] rounded-r-md" />
                  )}

                  {item.icon && (
                    <item.icon
                      className={`h-[18px] w-[18px] stroke-[1.8] ${
                        isActive
                          ? "text-[#E2B342]"
                          : "text-gray-400 group-hover/item:text-gray-200"
                      }`}
                    />
                  )}
                  <span>{item.title}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          );
        })}
      </SidebarMenu>
    </SidebarGroup>
  );
}
