"use client";

import {
  Trophy,
  Pencil,
  Users,
  CalendarDays,
  Check,
  Trash2,
} from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

export type LeaderboardEntry = {
  rank: number;
  name: string;
  avatar: string;
  points: string;
};

export type CompetitionDetail = {
  name: string;
  members: number;
  startDate: string;
  endDate: string;
  leaderboard: LeaderboardEntry[];
};

export default function CompetitionPortalSheet({
  competition,
  open,
  onOpenChange,
}: {
  competition: CompetitionDetail | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  if (!competition) return null;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="flex w-full flex-col gap-0 border-white/10 bg-[#0e0e10] p-0 sm:max-w-sm [&_button.absolute]:text-red-400 [&_button.absolute]:hover:text-red-300"
      >
        <SheetHeader className="shrink-0 border-b border-white/[0.06] px-5 py-4 pr-10">
          <SheetTitle className="text-base font-bold text-white">
            Competition Portal
          </SheetTitle>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-5 py-5">
          {/* Title row */}
          <div className="flex items-center gap-2">
            <Trophy className="h-4 w-4 text-amber-400" />
            <span className="text-sm font-semibold text-white">
              {competition.name}
            </span>
            <Pencil className="h-3.5 w-3.5 text-neutral-500" />
          </div>

          {/* Stats row */}
          <div className="mt-4 flex items-start justify-between rounded-xl border border-white/[0.06] bg-[#141416] px-4 py-3">
            <div className="flex flex-col items-center gap-1 text-center">
              <div className="flex items-center gap-1 text-base font-bold text-white">
                <Users className="h-3.5 w-3.5 text-neutral-400" />
                {competition.members}
              </div>
              <div className="text-[11px] text-neutral-500">Members</div>
            </div>
            <div className="flex flex-col items-center gap-1 text-center">
              <div className="flex items-center gap-1 text-base font-bold text-white">
                <CalendarDays className="h-3.5 w-3.5 text-neutral-400" />
                {competition.startDate}
              </div>
              <div className="text-[11px] text-neutral-500">Start</div>
            </div>
            <div className="flex flex-col items-center gap-1 text-center">
              <div className="flex items-center gap-1 text-base font-bold text-white">
                <CalendarDays className="h-3.5 w-3.5 text-neutral-400" />
                {competition.endDate}
              </div>
              <div className="text-[11px] text-neutral-500">End</div>
            </div>
          </div>

          {/* Leaderboard */}
          <div className="mt-6">
            <div className="mb-2 text-sm font-medium text-neutral-300">
              Live Leaderboard
            </div>
            <div className="flex flex-col gap-2">
              {competition.leaderboard.map((entry) => (
                <div
                  key={entry.rank}
                  className="flex items-center gap-3 rounded-lg border border-white/[0.06] bg-[#141416] px-3 py-2.5"
                >
                  <span className="w-4 shrink-0 text-sm font-medium text-neutral-500">
                    {entry.rank}
                  </span>
                  <img
                    src={entry.avatar}
                    alt={entry.name}
                    className="h-7 w-7 shrink-0 rounded-full object-cover"
                  />
                  <span className="flex-1 truncate text-sm text-neutral-200">
                    {entry.name}
                  </span>
                  <span className="shrink-0 text-sm font-medium text-amber-400">
                    {entry.points}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="mt-6 flex flex-col gap-2">
            <button className="flex items-center justify-center gap-2 rounded-md border border-emerald-500/30 bg-emerald-500/10 py-2.5 text-sm font-medium text-emerald-400 hover:bg-emerald-500/20">
              <Check className="h-4 w-4" />
              Mark as Finished
            </button>
            <button className="flex items-center justify-center gap-2 rounded-md bg-red-600 py-2.5 text-sm font-medium text-white hover:bg-red-500">
              <Trash2 className="h-4 w-4" />
              Delete Competitions
            </button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
