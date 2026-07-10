"use client";

import { useState } from "react";
import { Search, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import UserDetailSheet, { UserDetail } from "./UserDetailsSheet";

// ---------------------------------------------------------------------------
// Types & data
// ---------------------------------------------------------------------------

type Level = "LVL 4" | "LVL 9";
type LevelVariant = "gray" | "purple" | "pink" | "white";
type Status = "Active" | "Banned";

type UserRow = {
  name: string;
  email: string;
  points: string;
  level: Level;
  levelVariant: LevelVariant;
  status: Status;
  avatar: string;
  detail: UserDetail;
};

function makeDetail(
  name: string,
  avatar: string,
  levelNum: number,
  memberSince: string,
): UserDetail {
  return {
    name,
    avatar,
    level: levelNum,
    memberSince,
    totalPoints: "1,220",
    streak: "14d",
    competitionsWon: 12,
    activeCompetitions: [
      "Morning Warriors",
      "Book Club Elite",
      "Hydration Squad",
      "Zen Masters",
      "Night Owls Fitness",
    ],
  };
}

const users: UserRow[] = [
  {
    name: "Marcus Chen",
    email: "marcuschen@gmail.com",
    points: "2,240 pts",
    level: "LVL 4",
    levelVariant: "gray",
    status: "Active",
    avatar: "https://i.pravatar.cc/64?img=12",
    detail: makeDetail(
      "Marcus Chen",
      "https://i.pravatar.cc/128?img=12",
      4,
      "January 2026",
    ),
  },
  {
    name: "Jacob Jones",
    email: "marcuschen@gmail.com",
    points: "2,240 pts",
    level: "LVL 4",
    levelVariant: "purple",
    status: "Banned",
    avatar: "https://i.pravatar.cc/64?img=13",
    detail: makeDetail(
      "Jacob Jones",
      "https://i.pravatar.cc/128?img=13",
      4,
      "March 2025",
    ),
  },
  {
    name: "Jenny Wilson",
    email: "marcuschen@gmail.com",
    points: "2,240 pts",
    level: "LVL 9",
    levelVariant: "pink",
    status: "Active",
    avatar: "https://i.pravatar.cc/64?img=32",
    detail: makeDetail(
      "Jenny Wilson",
      "https://i.pravatar.cc/128?img=32",
      9,
      "June 2024",
    ),
  },
  {
    name: "Arlene McCoy",
    email: "marcuschen@gmail.com",
    points: "2,240 pts",
    level: "LVL 9",
    levelVariant: "white",
    status: "Active",
    avatar: "https://i.pravatar.cc/64?img=33",
    detail: makeDetail(
      "Arlene McCoy",
      "https://i.pravatar.cc/128?img=33",
      9,
      "October 2023",
    ),
  },
  {
    name: "Eleanor Pena",
    email: "marcuschen@gmail.com",
    points: "2,240 pts",
    level: "LVL 9",
    levelVariant: "pink",
    status: "Active",
    avatar: "https://i.pravatar.cc/64?img=34",
    detail: makeDetail(
      "Eleanor Pena",
      "https://i.pravatar.cc/128?img=34",
      9,
      "May 2024",
    ),
  },
  {
    name: "Theresa Webb",
    email: "marcuschen@gmail.com",
    points: "2,240 pts",
    level: "LVL 4",
    levelVariant: "gray",
    status: "Active",
    avatar: "https://i.pravatar.cc/64?img=15",
    detail: makeDetail(
      "Theresa Webb",
      "https://i.pravatar.cc/128?img=15",
      4,
      "August 2025",
    ),
  },
  {
    name: "Marvin McKinney",
    email: "marcuschen@gmail.com",
    points: "2,240 pts",
    level: "LVL 9",
    levelVariant: "pink",
    status: "Banned",
    avatar: "https://i.pravatar.cc/64?img=16",
    detail: makeDetail(
      "Marvin McKinney",
      "https://i.pravatar.cc/128?img=16",
      9,
      "February 2024",
    ),
  },
  {
    name: "Brooklyn Simmons",
    email: "marcuschen@gmail.com",
    points: "2,240 pts",
    level: "LVL 4",
    levelVariant: "gray",
    status: "Active",
    avatar: "https://i.pravatar.cc/64?img=36",
    detail: makeDetail(
      "Brooklyn Simmons",
      "https://i.pravatar.cc/128?img=36",
      4,
      "November 2025",
    ),
  },
  {
    name: "Wade Warren",
    email: "marcuschen@gmail.com",
    points: "2,240 pts",
    level: "LVL 4",
    levelVariant: "purple",
    status: "Active",
    avatar: "https://i.pravatar.cc/64?img=18",
    detail: makeDetail(
      "Wade Warren",
      "https://i.pravatar.cc/128?img=18",
      4,
      "July 2025",
    ),
  },
  {
    name: "Devon Lane",
    email: "marcuschen@gmail.com",
    points: "2,240 pts",
    level: "LVL 9",
    levelVariant: "pink",
    status: "Banned",
    avatar: "https://i.pravatar.cc/64?img=19",
    detail: makeDetail(
      "Devon Lane",
      "https://i.pravatar.cc/128?img=19",
      9,
      "April 2024",
    ),
  },
  {
    name: "Darrell Steward",
    email: "marcuschen@gmail.com",
    points: "2,240 pts",
    level: "LVL 4",
    levelVariant: "gray",
    status: "Active",
    avatar: "https://i.pravatar.cc/64?img=20",
    detail: makeDetail(
      "Darrell Steward",
      "https://i.pravatar.cc/128?img=20",
      4,
      "September 2025",
    ),
  },
  {
    name: "Albert Flores",
    email: "marcuschen@gmail.com",
    points: "2,240 pts",
    level: "LVL 4",
    levelVariant: "purple",
    status: "Active",
    avatar: "https://i.pravatar.cc/64?img=21",
    detail: makeDetail(
      "Albert Flores",
      "https://i.pravatar.cc/128?img=21",
      4,
      "December 2025",
    ),
  },
];

const levelFilters = ["All Levels", "LVL 4", "LVL 9"];
const statusFilters = ["All Status", "Active", "Banned"];

// ---------------------------------------------------------------------------
// Badges
// ---------------------------------------------------------------------------

const levelStyles: Record<LevelVariant, string> = {
  gray: "border border-white/15 text-neutral-300 bg-white/[0.03]",
  purple: "border border-violet-500/40 text-violet-300 bg-violet-500/[0.08]",
  pink: "border border-pink-500/40 text-pink-300 bg-pink-500/[0.08]",
  white: "bg-white text-black border border-white",
};

function LevelBadge({
  level,
  variant,
}: {
  level: Level;
  variant: LevelVariant;
}) {
  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-md px-2 py-0.5 text-xs font-medium ${levelStyles[variant]}`}
    >
      {level}
    </span>
  );
}

function StatusBadge({ status }: { status: Status }) {
  const isActive = status === "Active";
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-medium ${
        isActive ? "text-emerald-400" : "text-red-400"
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          isActive ? "bg-emerald-400" : "bg-red-400"
        }`}
      />
      {status}
    </span>
  );
}

// ---------------------------------------------------------------------------
// Filter dropdown
// ---------------------------------------------------------------------------

function FilterDropdown({
  value,
  options,
  onChange,
}: {
  value: string;
  options: string[];
  onChange: (v: string) => void;
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          className="h-9 w-full border-white/10 bg-[#141416] text-xs font-normal text-neutral-300 hover:bg-[#1b1b1e] hover:text-white sm:w-auto"
        >
          {value}
          <ChevronDown className="ml-2 h-3.5 w-3.5" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        className="border-white/10 bg-[#141416] text-neutral-300"
      >
        {options.map((opt) => (
          <DropdownMenuItem
            key={opt}
            onClick={() => onChange(opt)}
            className="cursor-pointer text-xs focus:bg-[#1b1b1e] focus:text-white"
          >
            {opt}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

// ---------------------------------------------------------------------------
// Main component
// ---------------------------------------------------------------------------

export default function UserManagement() {
  const [search, setSearch] = useState("");
  const [levelFilter, setLevelFilter] = useState("All Levels");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [selectedUser, setSelectedUser] = useState<UserDetail | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);

  const filtered = users.filter((u) => {
    const matchesSearch =
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase());
    const matchesLevel =
      levelFilter === "All Levels" || u.level === levelFilter;
    const matchesStatus =
      statusFilter === "All Status" || u.status === statusFilter;
    return matchesSearch && matchesLevel && matchesStatus;
  });

  function handleViewDetails(user: UserRow) {
    setSelectedUser(user.detail);
    setSheetOpen(true);
  }

  return (
    <div className="min-h-screen w-full bg-[#0a0a0c] p-4 sm:p-6 md:p-8">
      {/* Header */}
      <div className="mb-5">
        <h1 className="text-lg font-bold text-white sm:text-xl">
          User Management
        </h1>
        <p className="mt-1 text-sm text-neutral-400">
          {users.length} total registered users
        </p>
      </div>

      {/* Toolbar */}
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or email..."
            className="h-9 w-full rounded-md border border-white/10 bg-[#141416] pl-9 pr-3 text-sm text-neutral-200 placeholder:text-neutral-500 outline-none focus:border-white/20"
          />
        </div>
        <div className="grid grid-cols-2 gap-2 sm:flex sm:w-auto sm:gap-3">
          <FilterDropdown
            value={levelFilter}
            options={levelFilters}
            onChange={setLevelFilter}
          />
          <FilterDropdown
            value={statusFilter}
            options={statusFilters}
            onChange={setStatusFilter}
          />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-white/[0.06] bg-[#141416]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-white/[0.06] bg-white/[0.02]">
                <th className="px-3 py-3 text-xs font-medium text-neutral-400 sm:px-5">
                  Name
                </th>
                <th className="hidden px-5 py-3 text-xs font-medium text-neutral-400 md:table-cell">
                  Email
                </th>
                <th className="px-3 py-3 text-xs font-medium text-neutral-400 sm:px-5">
                  Total Points
                </th>
                <th className="px-3 py-3 text-xs font-medium text-neutral-400 sm:px-5">
                  Level
                </th>
                <th className="px-3 py-3 text-xs font-medium text-neutral-400 sm:px-5">
                  Status
                </th>
                <th className="px-3 py-3 text-xs font-medium text-neutral-400 sm:px-5">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((user) => (
                <tr
                  key={user.email + user.name}
                  className="border-b border-white/[0.04] last:border-0 hover:bg-white/[0.015]"
                >
                  <td className="px-3 py-3 sm:px-5">
                    <div className="flex items-center gap-3">
                      <img
                        src={user.avatar}
                        alt={user.name}
                        className="h-8 w-8 shrink-0 rounded-full object-cover"
                      />
                      <div>
                        <div className="whitespace-nowrap font-medium text-neutral-200">
                          {user.name}
                        </div>
                        <div className="whitespace-nowrap text-xs text-neutral-500 md:hidden">
                          {user.email}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="hidden whitespace-nowrap px-5 py-3 text-neutral-400 md:table-cell">
                    {user.email}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3 font-medium text-amber-400 sm:px-5">
                    {user.points}
                  </td>
                  <td className="px-3 py-3 sm:px-5">
                    <LevelBadge
                      level={user.level}
                      variant={user.levelVariant}
                    />
                  </td>
                  <td className="px-3 py-3 sm:px-5">
                    <StatusBadge status={user.status} />
                  </td>
                  <td className="px-3 py-3 sm:px-5">
                    <button
                      onClick={() => handleViewDetails(user)}
                      className="whitespace-nowrap rounded-md border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-400 hover:bg-amber-500/20"
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="px-5 py-8 text-center text-neutral-500"
                  >
                    No users match your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <UserDetailSheet
        user={selectedUser}
        open={sheetOpen}
        onOpenChange={setSheetOpen}
      />
    </div>
  );
}
