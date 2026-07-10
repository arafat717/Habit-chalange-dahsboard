"use client";

import { useState } from "react";
import { Coins, Flame, Trophy, Plus, Minus, Ban, Trash2 } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

export type UserDetail = {
  name: string;
  avatar: string;
  level: number;
  memberSince: string;
  totalPoints: string;
  streak: string;
  competitionsWon: number;
  activeCompetitions: string[];
};

function StatMini({
  icon,
  iconColor,
  iconBg,
  value,
  label,
}: {
  icon: React.ReactNode;
  iconColor: string;
  iconBg: string;
  value: string;
  label: string;
}) {
  return (
    <div className="flex flex-1 flex-col items-center gap-1 rounded-xl border border-white/[0.06] bg-[#141416] px-3 py-3 text-center">
      <div
        className={`flex h-7 w-7 items-center justify-center rounded-lg ${iconBg}`}
      >
        <span className={iconColor}>{icon}</span>
      </div>
      <div className="text-base font-bold text-white">{value}</div>
      <div className="text-[11px] leading-tight text-neutral-400">{label}</div>
    </div>
  );
}

export default function UserDetailSheet({
  user,
  open,
  onOpenChange,
}: {
  user: UserDetail | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [amount, setAmount] = useState("");

  if (!user) return null;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="flex w-full flex-col gap-0 border-white/10 bg-[#0e0e10] p-0 sm:max-w-sm"
      >
        <SheetHeader className="shrink-0 border-b border-white/[0.06] px-5 py-4 pr-10">
          <SheetTitle className="text-base font-bold text-white">
            User Detail
          </SheetTitle>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-5 py-5">
          {/* Profile */}
          <div className="flex items-center gap-3">
            <img
              src={user.avatar}
              alt={user.name}
              className="h-12 w-12 rounded-full object-cover"
            />
            <div>
              <div className="text-sm font-semibold text-white">
                {user.name}
              </div>
              <div className="text-xs text-neutral-400">
                Level : {user.level}
              </div>
              <div className="text-xs text-neutral-500">
                Member since {user.memberSince}
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-5 flex gap-3">
            <StatMini
              icon={<Coins className="h-3.5 w-3.5" />}
              iconColor="text-amber-400"
              iconBg="bg-amber-500/10"
              value={user.totalPoints}
              label="Total Points"
            />
            <StatMini
              icon={<Flame className="h-3.5 w-3.5" />}
              iconColor="text-red-400"
              iconBg="bg-red-500/10"
              value={user.streak}
              label="Day Streak"
            />
            <StatMini
              icon={<Trophy className="h-3.5 w-3.5" />}
              iconColor="text-emerald-400"
              iconBg="bg-emerald-500/10"
              value={String(user.competitionsWon)}
              label="Competitions Won"
            />
          </div>

          {/* Active competitions */}
          <div className="mt-6">
            <div className="mb-2 text-sm font-medium text-neutral-300">
              Active Competitions ({user.activeCompetitions.length})
            </div>
            <div className="flex flex-col gap-2">
              {user.activeCompetitions.map((comp) => (
                <div
                  key={comp}
                  className="flex items-center gap-2 rounded-lg border border-white/[0.06] bg-[#141416] px-3 py-2.5"
                >
                  <Trophy className="h-4 w-4 text-amber-400" />
                  <span className="text-sm text-neutral-200">{comp}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Adjust points */}
          <div className="mt-6">
            <div className="mb-2 text-sm font-medium text-neutral-300">
              Adjust Points
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button className="flex items-center justify-center gap-1.5 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-sm font-medium text-emerald-400 hover:bg-emerald-500/20">
                <Plus className="h-4 w-4" />
                Add
              </button>
              <button className="flex items-center justify-center gap-1.5 rounded-md border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm font-medium text-red-400 hover:bg-red-500/20">
                <Minus className="h-4 w-4" />
                Deduct
              </button>
            </div>
            <div className="mt-2 flex gap-2">
              <input
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Enter points..."
                className="h-9 flex-1 rounded-md border border-white/10 bg-[#141416] px-3 text-sm text-neutral-200 placeholder:text-neutral-500 outline-none focus:border-white/20"
              />
              <button className="h-9 rounded-md bg-amber-500 px-4 text-sm font-medium text-black hover:bg-amber-400">
                Apply
              </button>
            </div>
          </div>

          {/* Danger zone */}
          <div className="mt-6 flex flex-col gap-2">
            <button className="flex items-center justify-center gap-2 rounded-md border border-red-500/40 bg-transparent py-2.5 text-sm font-medium text-red-400 hover:bg-red-500/10">
              <Ban className="h-4 w-4" />
              Suspend
            </button>
            <button className="flex items-center justify-center gap-2 rounded-md bg-red-600 py-2.5 text-sm font-medium text-white hover:bg-red-500">
              <Trash2 className="h-4 w-4" />
              Delete User
            </button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
