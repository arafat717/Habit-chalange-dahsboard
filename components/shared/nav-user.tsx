/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import placeholder from "@/src/assets/placeholders/image_placeholder.png";
import { LogOut } from "lucide-react";
import { useGetMeQuery } from "@/redux/api/authApi";
import { logout } from "@/redux/features/authSlice";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";

export function NavUser() {
  const token = useAppSelector((state) => state.auth.token);
  const dispatch = useAppDispatch();
  const { data, error, isLoading } = useGetMeQuery({ skip: !token }) as any;
  const router = useRouter();
  const pathname = usePathname();

  const handleLogout = async () => {
    dispatch(logout());
    router.push("/login?redirect=" + pathname);
  };

  if (isLoading || error) {
    return (
      <div className="flex items-center gap-3 px-1 py-2 animate-pulse">
        <div className="h-10 w-10 bg-gray-800 rounded-full" />
        <div className="space-y-1">
          <div className="h-3.5 w-24 bg-gray-800 rounded" />
          <div className="h-3 w-32 bg-gray-800 rounded" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 w-full">
      {/* Profile Details Layer */}
      <div className="flex items-center gap-3 px-1">
        <Avatar className="h-11 w-11 rounded-full ring-2 ring-gray-800/50">
          <AvatarImage
            src={data?.image || placeholder.src}
            alt={data?.firstName ?? "User"}
            className="object-cover"
          />
          <AvatarFallback className="rounded-full bg-gray-800">
            <Image
              src={placeholder}
              alt="User placeholder"
              width={44}
              height={44}
              className="object-cover"
            />
          </AvatarFallback>
        </Avatar>
        <div className="flex flex-col min-w-0">
          <span className="truncate text-sm font-semibold tracking-wide text-gray-200">
            {data?.firstName || "Super Admin"}
          </span>
          <span className="truncate text-xs font-normal text-gray-500">
            {data?.email || "admin@localcoupons.com"}
          </span>
        </div>
      </div>

      {/* Styled Block Red Logout Button */}
      <button
        onClick={handleLogout}
        className="flex items-center justify-center gap-2 w-full h-11 px-4 bg-[#221618] hover:bg-[#2C191C] active:bg-[#1A1112] text-[#E53E3E] font-medium text-sm rounded-xl border border-[#3D1D22]/60 transition-colors duration-150 group"
      >
        <LogOut className="h-[18px] w-[18px] text-[#E53E3E] transition-transform group-hover:-translate-x-0.5" />
        <span>Log Out</span>
      </button>
    </div>
  );
}
