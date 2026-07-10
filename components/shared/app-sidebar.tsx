"use client";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";
import Logo from "@/src/assets/logo.png";
import {
  Trophy, // Competitions
  Activity, // Habits
  Tv, // Gamification
  Megaphone, // Broadcast
  Headphones, // Support
  LayoutDashboard,
  Users,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { NavMain } from "./nav-main";
import { NavUser } from "./nav-user";

const data = {
  admin: {
    navMain: [
      {
        title: "Dashboard",
        url: "/",
        icon: LayoutDashboard,
      },
      {
        title: "Users",
        url: "/users",
        icon: Users,
      },
      {
        title: "Competitions",
        url: "/competition",
        icon: Trophy,
      },
      {
        title: "Habits",
        url: "/habits",
        icon: Activity,
      },
      {
        title: "Gamification",
        url: "/gamification",
        icon: Tv,
      },
      {
        title: "Broadcast",
        url: "/broadcast",
        icon: Megaphone,
      },
      {
        title: "Support",
        url: "/support",
        icon: Headphones,
      },
    ],
  },
  user: {
    navMain: [
      {
        title: "Dashboard",
        url: "/user",
        icon: LayoutDashboard,
      },
    ],
  },
};

interface AppSidebarProps {
  role: string;
}

export default function AppSidebar({ role, ...props }: AppSidebarProps) {
  const sidebarData =
    data[role?.toLowerCase() as keyof typeof data] || data.admin;

  return (
    <Sidebar
      collapsible="icon"
      className="w-64 bg-[#0F141C] border-r border-gray-800/40"
      {...props}
    >
      <SidebarHeader className="bg-[#0F141C] text-white py-6 border-b border-gray-800/20">
        <Link href={"/"} className="flex items-center w-full justify-center">
          <Image
            src={Logo.src}
            alt="Logo"
            width={120}
            height={40}
            className="h-auto w-24 object-contain"
          />
        </Link>
      </SidebarHeader>

      <SidebarContent className="bg-[#0F141C] text-gray-400 px-2 pt-4">
        {/* Navigation Group Sub-Header */}
        <div className="px-3 mb-2 text-[11px] font-semibold text-gray-500 uppercase tracking-wider">
          Navigation
        </div>
        <NavMain items={sidebarData?.navMain} />
      </SidebarContent>

      <SidebarFooter className="bg-[#0F141C] text-white p-4 border-t border-gray-800/40 space-y-3">
        <NavUser />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
