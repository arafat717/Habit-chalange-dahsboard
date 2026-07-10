"use client";

import { useState } from "react";
import { Trophy, Users } from "lucide-react";
import CompetitionPortalSheet, {
  CompetitionDetail,
} from "./CompetitionPortalSheet";

// ---------------------------------------------------------------------------
// Types & data
// ---------------------------------------------------------------------------

type Status = "Active" | "Completed";

type CompetitionRow = {
  name: string;
  owner: string;
  members: string;
  status: Status;
  detail: CompetitionDetail;
};

const sampleLeaderboard = [
  {
    rank: 1,
    name: "Eleanor Pena",
    avatar: "https://i.pravatar.cc/64?img=34",
    points: "1,011 pt",
  },
  {
    rank: 2,
    name: "Savannah Nguyen",
    avatar: "https://i.pravatar.cc/64?img=45",
    points: "1,011 pt",
  },
  {
    rank: 3,
    name: "Arlene McCoy",
    avatar: "https://i.pravatar.cc/64?img=33",
    points: "1,011 pt",
  },
  {
    rank: 4,
    name: "Bessie Cooper",
    avatar: "https://i.pravatar.cc/64?img=47",
    points: "1,011 pt",
  },
  {
    rank: 5,
    name: "Jordan R- You",
    avatar: "https://i.pravatar.cc/64?img=48",
    points: "1,011 pt",
  },
];

function makeDetail(name: string, members: number): CompetitionDetail {
  return {
    name,
    members,
    startDate: "Jun 1",
    endDate: "Jun 30",
    leaderboard: sampleLeaderboard,
  };
}

const competitions: CompetitionRow[] = [
  {
    name: "Morning Warriors",
    owner: "Marcus Chen",
    members: "40 pts",
    status: "Active",
    detail: makeDetail("Morning Warriors", 44),
  },
  {
    name: "Hydration Squad",
    owner: "Darlene Robertson",
    members: "30 pts",
    status: "Completed",
    detail: makeDetail("Hydration Squad", 30),
  },
  {
    name: "Book Club Elite",
    owner: "Cody Fisher",
    members: "22 pts",
    status: "Active",
    detail: makeDetail("Book Club Elite", 22),
  },
  {
    name: "Zen Masters Circle",
    owner: "Cameron Williamson",
    members: "40 pts",
    status: "Active",
    detail: makeDetail("Zen Masters Circle", 40),
  },
  {
    name: "Night Owls Fitness",
    owner: "Jenny Wilson",
    members: "45 pts",
    status: "Active",
    detail: makeDetail("Night Owls Fitness", 45),
  },
  {
    name: "30-Day Meditation",
    owner: "Theresa Webb",
    members: "12 pts",
    status: "Active",
    detail: makeDetail("30-Day Meditation", 12),
  },
  {
    name: "Cold Shower Challenge",
    owner: "Brooklyn Simmons",
    members: "40 pts",
    status: "Completed",
    detail: makeDetail("Cold Shower Challenge", 40),
  },
  {
    name: "Morning Warriors",
    owner: "Jacob Jones",
    members: "46 pts",
    status: "Active",
    detail: makeDetail("Morning Warriors", 46),
  },
  {
    name: "30-Day Meditation",
    owner: "Robert Fox",
    members: "20 pts",
    status: "Active",
    detail: makeDetail("30-Day Meditation", 20),
  },
  {
    name: "Morning Warriors",
    owner: "Bessie Cooper",
    members: "64 pts",
    status: "Completed",
    detail: makeDetail("Morning Warriors", 64),
  },
  {
    name: "Book Club Elite",
    owner: "Kristin Watson",
    members: "9 pts",
    status: "Active",
    detail: makeDetail("Book Club Elite", 9),
  },
  {
    name: "Morning Warriors",
    owner: "Jane Cooper",
    members: "11 pts",
    status: "Active",
    detail: makeDetail("Morning Warriors", 11),
  },
];

// ---------------------------------------------------------------------------
// Status badge
// ---------------------------------------------------------------------------

function StatusBadge({ status }: { status: Status }) {
  const isActive = status === "Active";
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-medium ${
        isActive ? "text-emerald-400" : "text-neutral-500"
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          isActive ? "bg-emerald-400" : "bg-neutral-500"
        }`}
      />
      {status}
    </span>
  );
}

// ---------------------------------------------------------------------------
// Main component
// ---------------------------------------------------------------------------

export default function CompetitionManagement() {
  const [selected, setSelected] = useState<CompetitionDetail | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);

  const activeCount = competitions.filter((c) => c.status === "Active").length;
  const completedCount = competitions.filter(
    (c) => c.status === "Completed",
  ).length;

  function handleViewDetails(comp: CompetitionRow) {
    setSelected(comp.detail);
    setSheetOpen(true);
  }

  return (
    <div className="min-h-screen w-full bg-[#0a0a0c] p-4 sm:p-6 md:p-8">
      {/* Header */}
      <div className="mb-5">
        <h1 className="text-lg font-bold text-white sm:text-xl">
          Competition Management
        </h1>
        <p className="mt-1 text-sm text-neutral-400">
          {activeCount} active • {completedCount} completed
        </p>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-white/[0.06] bg-[#141416]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-white/[0.06] bg-white/[0.02]">
                <th className="px-3 py-3 text-xs font-medium text-neutral-400 sm:px-5">
                  Competition
                </th>
                <th className="hidden px-5 py-3 text-xs font-medium text-neutral-400 md:table-cell">
                  Owner
                </th>
                <th className="px-3 py-3 text-xs font-medium text-neutral-400 sm:px-5">
                  Members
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
              {competitions.map((comp, i) => (
                <tr
                  key={comp.name + comp.owner + i}
                  className="border-b border-white/[0.04] last:border-0 hover:bg-white/[0.015]"
                >
                  <td className="px-3 py-3 sm:px-5">
                    <div className="flex items-center gap-2">
                      <Trophy className="h-4 w-4 shrink-0 text-amber-400" />
                      <div>
                        <div className="whitespace-nowrap font-medium text-neutral-200">
                          {comp.name}
                        </div>
                        <div className="whitespace-nowrap text-xs text-neutral-500 md:hidden">
                          {comp.owner}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="hidden whitespace-nowrap px-5 py-3 text-neutral-400 md:table-cell">
                    {comp.owner}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3 text-neutral-300 sm:px-5">
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5 text-neutral-500" />
                      {comp.members}
                    </span>
                  </td>
                  <td className="px-3 py-3 sm:px-5">
                    <StatusBadge status={comp.status} />
                  </td>
                  <td className="px-3 py-3 sm:px-5">
                    <button
                      onClick={() => handleViewDetails(comp)}
                      className="whitespace-nowrap rounded-md border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-400 hover:bg-amber-500/20"
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <CompetitionPortalSheet
        competition={selected}
        open={sheetOpen}
        onOpenChange={setSheetOpen}
      />
    </div>
  );
}
