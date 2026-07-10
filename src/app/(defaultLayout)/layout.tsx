"use client";

import AppSidebar from "@/components/shared/app-sidebar";
import Navbar from "@/components/shared/navbar";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";

import { useAppSelector } from "@/redux/hooks";
import { useDecodedToken } from "@/src/hooks/useDecodedToken";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const token = useAppSelector((state) => state.auth.token);
  const decodedToken = useDecodedToken(token);
  const role = decodedToken?.role || "ADMIN";

  return (
    <SidebarProvider>
      {/* Pass the user role dynamically to AppSidebar */}
      <AppSidebar role={role} />
      <SidebarInset>
        <Navbar></Navbar>
        <div className="p-4 pt-0 bg-[#0B0F14] min-h-screen">{children}</div>
      </SidebarInset>
    </SidebarProvider>
  );
}
