'use client'
import React, { useState } from "react";
import { Coins, Plus, Minus, Edit2, X } from "lucide-react";

interface LevelMilestone {
  id: number;
  name: string;
  points: number;
}

export default function GamificationRules() {
  const [dailyCheckIn, setDailyCheckIn] = useState(5);
  const [groupChallenge, setGroupChallenge] = useState(5);

  const [milestones, setMilestones] = useState<LevelMilestone[]>([
    { id: 1, name: "Level 1", points: 100 },
    { id: 2, name: "Level 2", points: 200 },
    { id: 3, name: "Level 3", points: 300 },
    { id: 4, name: "Level 4", points: 400 },
    { id: 5, name: "Level 5", points: 500 },
  ]);

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [modalLevelName, setModalLevelName] = useState("");
  const [modalLevelPoints, setModalLevelPoints] = useState("");
  const [selectedMilestoneId, setSelectedMilestoneId] = useState<number | null>(
    null,
  );

  const openAddModal = () => {
    setModalLevelName("");
    setModalLevelPoints("");
    setIsAddModalOpen(true);
  };

  const handleAddLevel = (e: React.FormEvent) => {
    e.preventDefault();
    if (!modalLevelName || !modalLevelPoints) return;
    setMilestones([
      ...milestones,
      {
        id: Date.now(),
        name: modalLevelName,
        points: parseInt(modalLevelPoints) || 0,
      },
    ]);
    setIsAddModalOpen(false);
  };

  const openEditModal = (milestone: LevelMilestone) => {
    setSelectedMilestoneId(milestone.id);
    setModalLevelName(milestone.name);
    setModalLevelPoints(milestone.points.toString());
    setIsEditModalOpen(true);
  };

  const handleEditLevel = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedMilestoneId === null) return;
    setMilestones(
      milestones.map((m) =>
        m.id === selectedMilestoneId
          ? {
              ...m,
              name: modalLevelName,
              points: parseInt(modalLevelPoints) || 0,
            }
          : m,
      ),
    );
    setIsEditModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#0d0f12] text-[#f3f4f6] p-6 md:p-10 font-sans w-full block">
      <div className="w-full  mx-auto block">
        {/* Main Header */}
        <div className="mb-8 block w-full">
          <h1 className="text-2xl md:text-3xl font-bold tracking-wide text-white font-mono uppercase block">
            Gamification Rules
          </h1>
          <p className="text-sm text-gray-500 mt-1 block">
            Configure point rewards and level milestones globally — no code
            changes required
          </p>
        </div>

        {/* Outer Flex Layout - Side-by-Side Cards on Large Screens */}
        <div className="flex flex-col lg:flex-row gap-6 w-full items-start justify-start">
          {/* Left Block: Point Configurator and Live Summary Preview */}
          <div className="flex flex-col gap-6 w-full lg:w-[45%] shrink-0">
            {/* Rewards Adjustment Panel */}
            <div className="bg-[#11141a] border border-gray-900/60 rounded-xl p-6 shadow-xl w-full block">
              <div className="flex items-center gap-2 mb-6 w-full">
                <Coins size={16} className="text-amber-500/85 shrink-0" />
                <h2 className="text-xs font-bold tracking-wide text-white font-mono uppercase">
                  Point Rewards
                </h2>
              </div>

              <div className="space-y-6 w-full block">
                {/* Rule Item 1 */}
                <div className="space-y-3 w-full block">
                  <div className="flex justify-between items-center gap-4 w-full">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-xs font-bold text-gray-300 uppercase tracking-wide truncate">
                        Points per daily check-in
                      </h3>
                      <p className="text-[11px] text-gray-500 truncate">
                        Reward user when open app daily
                      </p>
                    </div>
                    <div className="flex items-center bg-[#161920] border border-gray-800 rounded-md p-1 shrink-0">
                      <button
                        type="button"
                        onClick={() =>
                          setDailyCheckIn(Math.max(0, dailyCheckIn - 1))
                        }
                        className="p-1.5 hover:text-amber-500 text-gray-500 transition"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="w-8 text-center text-xs font-bold font-mono text-amber-500">
                        {dailyCheckIn}
                      </span>
                      <button
                        type="button"
                        onClick={() => setDailyCheckIn(dailyCheckIn + 1)}
                        className="p-1.5 hover:text-amber-500 text-gray-500 transition"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                  </div>
                  <div className="w-full bg-gray-900 h-1 rounded overflow-hidden block">
                    <div
                      className="bg-amber-500 h-full rounded transition-all duration-300"
                      style={{ width: `${Math.min(dailyCheckIn * 8, 100)}%` }}
                    />
                  </div>
                </div>

                {/* Rule Item 2 */}
                <div className="space-y-3 w-full block">
                  <div className="flex justify-between items-center gap-4 w-full">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-xs font-bold text-gray-300 uppercase tracking-wide truncate">
                        Group challenge join
                      </h3>
                      <p className="text-[11px] text-gray-500 truncate">
                        Allow for accepting a group challenge
                      </p>
                    </div>
                    <div className="flex items-center bg-[#161920] border border-gray-800 rounded-md p-1 shrink-0">
                      <button
                        type="button"
                        onClick={() =>
                          setGroupChallenge(Math.max(0, groupChallenge - 1))
                        }
                        className="p-1.5 hover:text-amber-500 text-gray-500 transition"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="w-8 text-center text-xs font-bold font-mono text-amber-500">
                        {groupChallenge}
                      </span>
                      <button
                        type="button"
                        onClick={() => setGroupChallenge(groupChallenge + 1)}
                        className="p-1.5 hover:text-amber-500 text-gray-500 transition"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                  </div>
                  <div className="w-full bg-gray-900 h-1 rounded overflow-hidden block">
                    <div
                      className="bg-amber-500 h-full rounded transition-all duration-300"
                      style={{ width: `${Math.min(groupChallenge * 8, 100)}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Live Summary Metrics */}
            <div className="p-5 bg-[#11141a]/40 border border-gray-900/40 rounded-xl space-y-2.5 text-xs w-full block">
              <span className="text-[10px] font-bold font-mono text-amber-500/80 uppercase tracking-wider block mb-1">
                Live Preview
              </span>
              <div className="flex justify-between items-center text-gray-400 gap-4 w-full">
                <span>Daily check-in value:</span>
                <span className="font-mono text-amber-500 font-semibold shrink-0">
                  +{dailyCheckIn} pts
                </span>
              </div>
              <div className="flex justify-between items-center text-gray-400 gap-4 w-full">
                <span>Group challenge status:</span>
                <span className="font-mono text-purple-400 font-semibold shrink-0">
                  +{groupChallenge} pts
                </span>
              </div>
              <div className="flex justify-between items-center text-gray-400 border-t border-gray-900/60 pt-2.5 mt-1 gap-4 w-full">
                <span>Total Daily Value:</span>
                <span className="font-mono text-emerald-400 font-bold shrink-0">
                  +{dailyCheckIn + groupChallenge} pts
                </span>
              </div>
            </div>
          </div>

          {/* Right Block: Level Milestones Management List */}
          <div className="bg-[#11141a] border border-gray-900/60 rounded-xl p-6 shadow-xl w-full lg:flex-1 block">
            <div className="flex justify-between items-center mb-6 gap-4 w-full">
              <div>
                <h2 className="text-sm font-bold tracking-wide text-white font-mono uppercase block">
                  Level Milestones
                </h2>
                <p className="text-[11px] text-gray-500 mt-0.5 block">
                  Set point thresholds for tier advancement
                </p>
              </div>
              <button
                type="button"
                onClick={openAddModal}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-[#b88e2f] hover:bg-[#a47e26] text-[#0d0f12] text-xs font-bold font-mono rounded-full uppercase tracking-wider transition active:scale-95 shrink-0"
              >
                <Plus size={13} />
                Add New
              </button>
            </div>

            {/* Rendered Threshold Rows */}
            <div className="space-y-2.5 w-full block">
              {milestones.map((milestone) => (
                <div
                  key={milestone.id}
                  className="flex justify-between items-center bg-[#151922]/80 border border-gray-900/40 rounded-lg p-3.5 hover:border-gray-800 transition w-full gap-4"
                >
                  <span className="text-xs font-bold text-gray-300 font-mono tracking-wide truncate">
                    {milestone.name}
                  </span>
                  <div className="flex items-center gap-4 shrink-0">
                    <span className="text-xs font-bold font-mono text-amber-500/90">
                      {milestone.points} pts
                    </span>
                    <button
                      type="button"
                      onClick={() => openEditModal(milestone)}
                      className="p-1 text-gray-500 hover:text-white transition rounded"
                    >
                      <Edit2 size={13} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* --- Add New Level Modal --- */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs">
          <div className="w-full max-w-sm bg-[#11141a] border border-gray-800/80 rounded-xl shadow-2xl overflow-hidden">
            <div className="flex justify-between items-center px-5 py-4 border-b border-gray-900/60">
              <h3 className="text-sm font-bold font-mono text-white uppercase tracking-wider">
                New Level
              </h3>
              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                className="text-gray-500 hover:text-white transition"
              >
                <X size={16} />
              </button>
            </div>
            <form onSubmit={handleAddLevel} className="p-5 space-y-4">
              <div>
                <label className="block text-[10px] font-bold font-mono uppercase tracking-wider text-gray-400 mb-1.5">
                  Level Name
                </label>
                <input
                  type="text"
                  placeholder="Write here..."
                  value={modalLevelName}
                  onChange={(e) => setModalLevelName(e.target.value)}
                  className="w-full px-3 py-2 bg-[#161920] border border-gray-800 rounded-md text-xs text-gray-300 placeholder-gray-600 focus:outline-none focus:border-amber-500/40"
                  required
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold font-mono uppercase tracking-wider text-gray-400 mb-1.5">
                  Level Point
                </label>
                <input
                  type="number"
                  placeholder="Write here..."
                  value={modalLevelPoints}
                  onChange={(e) => setModalLevelPoints(e.target.value)}
                  className="w-full px-3 py-2 bg-[#161920] border border-gray-800 rounded-md text-xs text-gray-300 placeholder-gray-600 focus:outline-none focus:border-amber-500/40"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 mt-2 bg-[#b88e2f] hover:bg-[#a47e26] text-[#0d0f12] text-xs font-bold rounded-full uppercase tracking-wider transition"
              >
                Save & Publish Level
              </button>
            </form>
          </div>
        </div>
      )}

      {/* --- Edit Existing Level Modal --- */}
      {isEditModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs">
          <div className="w-full max-w-sm bg-[#11141a] border border-gray-800/80 rounded-xl shadow-2xl overflow-hidden">
            <div className="flex justify-between items-center px-5 py-4 border-b border-gray-900/60">
              <h3 className="text-sm font-bold font-mono text-white uppercase tracking-wider">
                Edit Level
              </h3>
              <button
                type="button"
                onClick={() => setIsEditModalOpen(false)}
                className="text-gray-500 hover:text-white transition"
              >
                <X size={16} />
              </button>
            </div>
            <form onSubmit={handleEditLevel} className="p-5 space-y-4">
              <div>
                <label className="block text-[10px] font-bold font-mono uppercase tracking-wider text-gray-400 mb-1.5">
                  Level Name
                </label>
                <input
                  type="text"
                  value={modalLevelName}
                  onChange={(e) => setModalLevelName(e.target.value)}
                  className="w-full px-3 py-2 bg-[#161920] border border-gray-800 rounded-md text-xs text-gray-300 focus:outline-none focus:border-amber-500/40"
                  required
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold font-mono uppercase tracking-wider text-gray-400 mb-1.5">
                  Level Point
                </label>
                <input
                  type="number"
                  value={modalLevelPoints}
                  onChange={(e) => setModalLevelPoints(e.target.value)}
                  className="w-full px-3 py-2 bg-[#161920] border border-gray-800 rounded-md text-xs text-gray-300 focus:outline-none focus:border-amber-500/40"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 mt-2 bg-gray-700 hover:bg-gray-600 text-white text-xs font-bold rounded-full uppercase tracking-wider transition"
              >
                Save & Update
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
