import {
  Award,
  MessageSquare,
  RotateCcw,
  Siren,
  Users,
} from 'lucide-react';
import { LEGAL_MILESTONES, MILESTONE_ORDER } from '../data/missions';
import { CharacterProfile, DecisionRecord } from '../types/game';

interface DebriefScreenProps {
  character: CharacterProfile;
  respect: number;
  cash: number;
  decisions: DecisionRecord[];
  onPlayAgain: () => void;
  onSwitchCharacter: () => void;
}

export function DebriefScreen({
  character,
  respect,
  cash,
  decisions,
  onPlayAgain,
  onSwitchCharacter,
}: DebriefScreenProps) {
  const respectCount = decisions.filter((d) => d.verdict === 'lawful').length;

  const outcomeTitle =
    respectCount >= 6
      ? 'RICE CITY KINGPIN OF LAW'
      : respectCount >= 4
      ? 'STREET-SMART SURVIVOR'
      : 'MOST WANTED ROOKIE';

  return (
    <section className="flex-1 bg-[#0B0E14] py-6 px-4 sm:px-8">
      <div className="max-w-[980px] mx-auto space-y-6">
        {/* Outcome Banner */}
        <div className="bg-[#141923] border border-white/10 rounded-2xl p-5 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-[#F59E0B] tracking-wide">
              Run Complete · {character.fullName}
            </p>
            <h1
              className="font-display text-3xl sm:text-5xl font-extrabold text-white leading-none"
              style={{ textWrap: 'balance' }}
            >
              {outcomeTitle}
            </h1>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-3 md:pt-0 border-t md:border-t-0 md:border-l border-white/10 md:pl-6 shrink-0">
            <div>
              <p className="text-[11px] text-slate-400">Respect +</p>
              <p className="font-mono text-xl sm:text-2xl font-bold text-emerald-400 tabular-nums mt-0.5">
                {respectCount}/{MILESTONE_ORDER.length}
              </p>
            </div>
            <div>
              <p className="text-[11px] text-slate-400">Score</p>
              <p className="font-mono text-xl sm:text-2xl font-bold text-white tabular-nums mt-0.5">
                {respect}
              </p>
            </div>
            <div>
              <p className="text-[11px] text-slate-400">Cash</p>
              <p className="font-mono text-xl sm:text-2xl font-bold text-[#F59E0B] tabular-nums mt-0.5">
                ${cash}
              </p>
            </div>
          </div>
        </div>

        {/* Mobile Card Recap (No Horizontal Table Scroll on Phones) */}
        <div className="bg-[#141923] border border-white/10 rounded-2xl overflow-hidden">
          <div className="px-5 py-4 border-b border-white/10">
            <h2 className="font-display text-2xl font-bold text-white">
              What Ages Can You Do Things?
            </h2>
          </div>

          {/* Mobile Stacked Cards */}
          <div className="divide-y divide-white/10 md:hidden">
            {MILESTONE_ORDER.map((id) => {
              const milestone = LEGAL_MILESTONES[id];
              const decision = decisions.find((d) => d.milestoneId === id);

              return (
                <div key={id} className="p-4 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-white">
                      {milestone.activity}
                    </span>
                    {decision?.verdict === 'lawful' ? (
                      <span className="inline-flex items-center gap-1 text-emerald-400 text-xs font-bold font-display tracking-wide">
                        <Award className="w-3.5 h-3.5 shrink-0" />
                        <span>RESPECT +</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-rose-400 text-xs font-bold font-display tracking-wide">
                        <Siren className="w-3.5 h-3.5 shrink-0" />
                        <span>
                          {decision?.verdict === 'violation'
                            ? 'WASTED'
                            : 'BUSTED'}
                        </span>
                      </span>
                    )}
                  </div>
                  <p className="font-mono text-xs font-bold text-[#F59E0B] tabular-nums">
                    {milestone.vietnamAgeLabel}
                  </p>
                  <p className="text-xs text-slate-300 leading-snug">
                    {milestone.shortRule}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Desktop Table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 bg-[#0F131C] text-xs font-semibold text-slate-400">
                  <th className="py-3 px-6">Action</th>
                  <th className="py-3 px-4">Legal Age</th>
                  <th className="py-3 px-4">Result</th>
                  <th className="py-3 px-6">Quick Rule</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-sm">
                {MILESTONE_ORDER.map((id) => {
                  const milestone = LEGAL_MILESTONES[id];
                  const decision = decisions.find((d) => d.milestoneId === id);

                  return (
                    <tr key={id} className="hover:bg-white/[0.02]">
                      <td className="py-3.5 px-6 font-semibold text-white whitespace-nowrap">
                        {milestone.activity}
                      </td>
                      <td className="py-3.5 px-4 font-mono font-bold text-[#F59E0B] tabular-nums whitespace-nowrap">
                        {milestone.vietnamAgeLabel}
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        {decision?.verdict === 'lawful' ? (
                          <span className="inline-flex items-center gap-1.5 text-emerald-400 font-bold font-display tracking-wide">
                            <Award className="w-4 h-4 shrink-0" />
                            <span>RESPECT +</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 text-rose-400 font-bold font-display tracking-wide">
                            <Siren className="w-4 h-4 shrink-0" />
                            <span>
                              {decision?.verdict === 'violation'
                                ? 'WASTED'
                                : 'BUSTED'}
                            </span>
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-6 text-slate-300">
                        {milestone.shortRule}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Short Warm-Up Discussion Prompts */}
        <div className="bg-[#141923] border border-white/10 rounded-2xl p-5 space-y-3.5">
          <div className="flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-[#F59E0B]" />
            <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
              Class Warm-Up Talk
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="p-3.5 rounded-xl bg-[#0F131C] border border-white/5 space-y-1">
              <p className="font-mono text-xs text-[#F59E0B]">Prompt 01</p>
              <p className="text-xs sm:text-sm text-slate-200">
                {LEGAL_MILESTONES.make_id.classroomPrompt}
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-[#0F131C] border border-white/5 space-y-1">
              <p className="font-mono text-xs text-[#F59E0B]">Prompt 02</p>
              <p className="text-xs sm:text-sm text-slate-200">
                {LEGAL_MILESTONES.drive_car.classroomPrompt}
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-[#0F131C] border border-white/5 space-y-1">
              <p className="font-mono text-xs text-[#F59E0B]">Prompt 03</p>
              <p className="text-xs sm:text-sm text-slate-200">
                {LEGAL_MILESTONES.get_married.classroomPrompt}
              </p>
            </div>
          </div>
        </div>

        {/* Full-width Mobile Bottom Actions */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pb-4">
          <button
            type="button"
            onClick={onPlayAgain}
            className="min-h-[48px] sm:order-2 inline-flex items-center justify-center gap-2 px-6 py-3 text-base font-bold text-slate-950 bg-[#F59E0B] hover:bg-[#FBBF24] active:scale-[0.98] rounded-xl transition-all whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Play Again</span>
          </button>

          <button
            type="button"
            onClick={onSwitchCharacter}
            className="min-h-[48px] sm:order-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#141923] hover:bg-[#1E2534] border border-white/15 rounded-xl transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F59E0B]"
          >
            <Users className="w-4 h-4 text-[#FF6B6B]" />
            <span>Switch Character</span>
          </button>
        </div>
      </div>
    </section>
  );
}
