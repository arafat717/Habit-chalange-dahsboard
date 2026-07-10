/* eslint-disable react/no-unescaped-entities */
"use client";

import { useState } from "react";
import {
  Moon,
  BookOpen,
  Droplet,
  Sunrise,
  Building2,
  Flower2,
  PhoneOff,
  ShowerHead,
  Footprints,
  Waves,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------

type HabitTemplate = {
  id: string;
  label: string;
  icon: React.ReactNode;
  iconColor: string;
  iconBg: string;
};

const habitTemplates: HabitTemplate[] = [
  {
    id: "sleep",
    label: "Sleep 8 hours",
    icon: <Moon className="h-4 w-4" />,
    iconColor: "text-violet-400",
    iconBg: "bg-violet-500/10",
  },
  {
    id: "read",
    label: "Read 10 min",
    icon: <BookOpen className="h-4 w-4" />,
    iconColor: "text-rose-400",
    iconBg: "bg-rose-500/10",
  },
  {
    id: "water",
    label: "Drink 10 g water",
    icon: <Droplet className="h-4 w-4" />,
    iconColor: "text-sky-400",
    iconBg: "bg-sky-500/10",
  },
  {
    id: "wake",
    label: "Wake up early",
    icon: <Sunrise className="h-4 w-4" />,
    iconColor: "text-amber-400",
    iconBg: "bg-amber-500/10",
  },
  {
    id: "office",
    label: "Go Office",
    icon: <Building2 className="h-4 w-4" />,
    iconColor: "text-emerald-400",
    iconBg: "bg-emerald-500/10",
  },
  {
    id: "meditate",
    label: "Meditate",
    icon: <Flower2 className="h-4 w-4" />,
    iconColor: "text-violet-400",
    iconBg: "bg-violet-500/10",
  },
  {
    id: "no-social",
    label: "No social media",
    icon: <PhoneOff className="h-4 w-4" />,
    iconColor: "text-red-400",
    iconBg: "bg-red-500/10",
  },
  {
    id: "cold-shower",
    label: "Cold shower",
    icon: <ShowerHead className="h-4 w-4" />,
    iconColor: "text-cyan-400",
    iconBg: "bg-cyan-500/10",
  },
  {
    id: "walk",
    label: "Walk 200 steps",
    icon: <Footprints className="h-4 w-4" />,
    iconColor: "text-lime-400",
    iconBg: "bg-lime-500/10",
  },
  {
    id: "swim",
    label: "Swimming",
    icon: <Waves className="h-4 w-4" />,
    iconColor: "text-teal-400",
    iconBg: "bg-teal-500/10",
  },
];

// ---------------------------------------------------------------------------
// Card
// ---------------------------------------------------------------------------

function HabitCard({
  habit,
  onDelete,
}: {
  habit: HabitTemplate;
  onDelete: () => void;
}) {
  return (
    <div className="relative rounded-xl border border-white/[0.05] bg-[#141416] p-4">
      <button
        onClick={onDelete}
        aria-label={`Delete ${habit.label}`}
        className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-white hover:bg-red-400"
      >
        <Trash2 className="h-2.5 w-2.5" />
      </button>
      <div
        className={`flex h-9 w-9 items-center justify-center rounded-lg ${habit.iconBg}`}
      >
        <span className={habit.iconColor}>{habit.icon}</span>
      </div>
      <div className="mt-3 text-sm text-neutral-200">{habit.label}</div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// New Habit Template dialog
// ---------------------------------------------------------------------------

function NewHabitDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [title, setTitle] = useState("");

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-full max-w-sm gap-0 border-white/10 bg-[#141416] p-6 [&_button.absolute]:text-red-400 [&_button.absolute]:hover:text-red-300">
        <DialogHeader>
          <DialogTitle className="text-base font-bold text-white">
            New Habit Template
          </DialogTitle>
        </DialogHeader>

        <div className="mt-4">
          <label className="mb-1.5 block text-xs font-medium text-neutral-400">
            Habit Title
          </label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Write here..."
            className="h-10 w-full rounded-md border border-white/10 bg-[#1b1b1e] px-3 text-sm text-neutral-200 placeholder:text-neutral-500 outline-none focus:border-white/20"
          />
        </div>

        <div className="mt-4">
          <label className="mb-1.5 block text-xs font-medium text-neutral-400">
            Custom SVG Asset
          </label>
          <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-white/15 bg-[#1b1b1e] px-4 py-6 text-center hover:border-white/25">
            <Upload className="h-4 w-4 text-neutral-500" />
            <span className="text-xs text-neutral-500">
              Drop SVG or click to upload
            </span>
            <input type="file" accept=".svg" className="hidden" />
          </label>
        </div>

        <button className="mt-5 w-full rounded-md bg-amber-500 py-2.5 text-sm font-semibold text-black hover:bg-amber-400">
          Save & Publish Template
        </button>
      </DialogContent>
    </Dialog>
  );
}

// ---------------------------------------------------------------------------
// Main page
// ---------------------------------------------------------------------------

export default function HabitTemplatesPage() {
  const [templates, setTemplates] = useState(habitTemplates);
  const [dialogOpen, setDialogOpen] = useState(false);

  function handleDelete(id: string) {
    setTemplates((prev) => prev.filter((t) => t.id !== id));
  }

  return (
    <div className="min-h-screen w-full bg-[#0a0a0c] p-4 sm:p-6 md:p-8">
      {/* Header */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-lg font-bold text-white sm:text-xl">
            Habit Templates
          </h1>
          <p className="mt-1 text-sm text-neutral-400">
            Global predefined habits visible to all mobile users
          </p>
        </div>
        <button
          onClick={() => setDialogOpen(true)}
          className="rounded-md bg-amber-500 px-4 py-2 text-sm font-semibold text-black hover:bg-amber-400 sm:self-start"
        >
          Add New
        </button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {templates.map((habit) => (
          <HabitCard
            key={habit.id}
            habit={habit}
            onDelete={() => handleDelete(habit.id)}
          />
        ))}
      </div>

      {templates.length === 0 && (
        <p className="mt-8 text-center text-sm text-neutral-500">
          No habit templates yet. Click "Add New" to create one.
        </p>
      )}

      <NewHabitDialog open={dialogOpen} onOpenChange={setDialogOpen} />
    </div>
  );
}
