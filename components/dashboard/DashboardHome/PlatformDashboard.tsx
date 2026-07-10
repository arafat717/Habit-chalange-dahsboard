"use client";

import { useState } from "react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import {
  Users,
  Trophy,
  Activity,
  Zap,
  ArrowUpRight,
  ChevronDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------

const growthData = [
  { month: "Jan", value: 500 },
  { month: "Feb", value: 1000 },
  { month: "Mar", value: 1800 },
  { month: "Apr", value: 2800 },
  { month: "May", value: 5000 },
  { month: "Jun", value: 6800 },
  { month: "Jul", value: 8500 },
  { month: "Aug", value: 9800 },
  { month: "Sep", value: 11200 },
  { month: "Oct", value: 12500 },
  { month: "Nov", value: 14200 },
  { month: "Dec", value: 16200 },
];

const habitsData = [
  { name: "Water Intake", value: 7800 },
  { name: "Workouts", value: 7000 },
  { name: "Reading", value: 6200 },
  { name: "Meditation", value: 5000 },
  { name: "Sleep 8hrs", value: 4300 },
  { name: "Journaling", value: 3000 },
];

const timeRanges = ["This Week", "This Month", "This Quarter", "This Year"];

// ---------------------------------------------------------------------------
// Small building blocks
// ---------------------------------------------------------------------------

function GrowthBadge({ value }: { value: string }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-1 text-xs font-medium text-emerald-400">
      <ArrowUpRight className="h-3 w-3" />
      {value}
    </span>
  );
}

type StatCardProps = {
  icon: React.ReactNode;
  iconBg: string;
  iconColor: string;
  value: string;
  label: string;
  valueColor: string;
};

function StatCard({
  icon,
  iconBg,
  iconColor,
  value,
  label,
  valueColor,
}: StatCardProps) {
  return (
    <div className="rounded-2xl border border-white/[0.06] bg-[#141416] p-5">
      <div className="flex items-center justify-between">
        <div
          className={`flex h-10 w-10 items-center justify-center rounded-xl ${iconBg}`}
        >
          <span className={iconColor}>{icon}</span>
        </div>
        <GrowthBadge value="+12.4%" />
      </div>
      <div className={`mt-4 text-3xl font-bold ${valueColor}`}>{value}</div>
      <div className="mt-1 text-sm text-neutral-400">{label}</div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Main dashboard
// ---------------------------------------------------------------------------

export default function PlatformDashboard() {
  const [range, setRange] = useState("This Month");

  return (
    <div className="min-h-screen w-full bg-[#0a0a0c] p-6 md:p-8">
      {/* Header */}
      <div className="mb-6 flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">
            Welcome, Piur Opshora
          </h1>
          <p className="mt-1 text-sm text-neutral-400">
            Platform overview — real-time metrics
          </p>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              className="border-white/10 bg-[#141416] text-sm font-normal text-neutral-300 hover:bg-[#1b1b1e] hover:text-white"
            >
              {range}
              <ChevronDown className="ml-2 h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            className="border-white/10 bg-[#141416] text-neutral-300"
          >
            {timeRanges.map((r) => (
              <DropdownMenuItem
                key={r}
                onClick={() => setRange(r)}
                className="cursor-pointer focus:bg-[#1b1b1e] focus:text-white"
              >
                {r}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          icon={<Users className="h-5 w-5" />}
          iconBg="bg-teal-500/10"
          iconColor="text-teal-400"
          valueColor="text-teal-400"
          value="15,632"
          label="Total Registered Users"
        />
        <StatCard
          icon={<Trophy className="h-5 w-5" />}
          iconBg="bg-purple-500/10"
          iconColor="text-purple-400"
          valueColor="text-purple-400"
          value="534"
          label="Active Competitions"
        />
        <StatCard
          icon={<Activity className="h-5 w-5" />}
          iconBg="bg-green-500/10"
          iconColor="text-green-400"
          valueColor="text-green-400"
          value="4,564"
          label="Daily Active Users"
        />
        <StatCard
          icon={<Zap className="h-5 w-5" />}
          iconBg="bg-amber-500/10"
          iconColor="text-amber-400"
          valueColor="text-amber-400"
          value="2,4M"
          label="Total Points Circulated"
        />
      </div>

      {/* Charts */}
      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-2">
        {/* User growth */}
        <div className="rounded-2xl border border-white/[0.06] bg-[#141416] p-5">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-base font-semibold text-white">
                User Growth
              </h2>
              <p className="mt-1 text-sm text-neutral-400">
                New sign-up trends over 2024
              </p>
            </div>
            <span className="rounded-md border border-amber-500/30 px-2 py-1 text-xs font-medium text-amber-400">
              +12.4%
            </span>
          </div>

          <div className="mt-6 h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={growthData}
                margin={{ top: 5, right: 10, left: -10, bottom: 0 }}
              >
                <CartesianGrid
                  vertical={false}
                  stroke="rgba(255,255,255,0.06)"
                  strokeDasharray="3 3"
                />
                <XAxis
                  dataKey="month"
                  tick={{ fill: "#6b7280", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tickFormatter={(v) => `${v / 1000}k`}
                  tick={{ fill: "#6b7280", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  domain={[0, 16000]}
                  ticks={[0, 4000, 8000, 12000, 16000]}
                />
                <Tooltip
                  contentStyle={{
                    background: "#1b1b1e",
                    border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: 8,
                    fontSize: 12,
                    color: "#fff",
                  }}
                  formatter={(v: number) => [v.toLocaleString(), "Sign-ups"]}
                />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#f5a524"
                  strokeWidth={2.5}
                  dot={false}
                  activeDot={{ r: 4, fill: "#f5a524" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Popular habits */}
        <div className="rounded-2xl border border-white/[0.06] bg-[#141416] p-5">
          <div>
            <h2 className="text-base font-semibold text-white">
              Popular Habits
            </h2>
            <p className="mt-1 text-sm text-neutral-400">
              Top habits by adoption
            </p>
          </div>

          <div className="mt-6 h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={habitsData}
                layout="vertical"
                margin={{ top: 5, right: 20, left: 0, bottom: 0 }}
                barCategoryGap={14}
              >
                <CartesianGrid
                  horizontal={false}
                  stroke="rgba(255,255,255,0.06)"
                  strokeDasharray="3 3"
                />
                <XAxis
                  type="number"
                  domain={[0, 10000]}
                  ticks={[0, 2500, 5000, 7500, 10000]}
                  tickFormatter={(v) => `${(v / 1000).toFixed(1)}k`}
                  tick={{ fill: "#6b7280", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={80}
                  tick={{ fill: "#9ca3af", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: "rgba(255,255,255,0.03)" }}
                  contentStyle={{
                    background: "#1b1b1e",
                    border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: 8,
                    fontSize: 12,
                    color: "#fff",
                  }}
                  formatter={(v: number) => [v.toLocaleString(), "Adoption"]}
                />
                <Bar
                  dataKey="value"
                  fill="#a855f7"
                  radius={[4, 4, 4, 4]}
                  barSize={14}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
