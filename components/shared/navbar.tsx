import { SidebarTrigger } from "@/components/ui/sidebar";
import { Calendar, Bell } from "lucide-react";

export default function Navbar() {
  return (
    <header className="flex h-20 shrink-0 bg-[#12181F] items-center justify-between px-4 pr-10 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12 border-b border-gray-800/40">
      {/* LEFT SECTION: Sidebar Trigger & Breadcrumbs */}
      <div className="flex items-center gap-4">
        <SidebarTrigger className="-ml-1 text-gray-400 hover:text-gray-200" />

        <div className="flex items-center gap-1.5 text-[13px] font-medium tracking-wide select-none">
          <span className="text-gray-500 font-semibold tracking-wider text-xs">
            ADMIN
          </span>
          <span className="text-gray-600 text-xs">&gt;&gt;</span>
          <span className="text-[#E2B342] font-bold">Dashboard</span>
        </div>
      </div>

      {/* RIGHT SECTION: Date Widget & Notifications */}
      <div className="flex items-center gap-3">
        {/* Date Display */}
        <div className="flex items-center gap-2.5 border border-gray-700/60 rounded-md px-3 py-1.5 text-gray-200 text-sm bg-[#161D26]/40">
          <Calendar className="h-4 w-4 text-gray-400" />
          <span className="font-medium tracking-wide">12 Jun 2026</span>
        </div>

        {/* Notification Bell */}
        <button className="relative flex items-center justify-center h-9 w-9 rounded-full bg-[#18202A] border border-gray-800/80 text-[#E2B342] hover:bg-[#1f2937] transition-colors focus:outline-none">
          <Bell className="h-4 w-4 fill-[#E2B342]/10" />
        </button>
      </div>
    </header>
  );
}
