import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  MapPin,
} from 'lucide-react';
import {
  LEGAL_MILESTONES,
  MISSIONS_BY_CHARACTER,
  USER_WASTED_MEME,
} from '../data/missions';
import {
  CharacterProfile,
  MissionChoice,
  MissionScene,
} from '../types/game';
import { preloadImages } from '../utils/preloadImages';
import { CharacterPortrait, getSituationPanelSrc } from './CharacterPortrait';

interface VisualNovelStageProps {
  character: CharacterProfile;
  mission: MissionScene;
  totalMissions: number;
  respect: number;
  cash: number;
  selectedChoice: MissionChoice | null;
  onChoose: (choice: MissionChoice) => void;
  onContinue: () => void;
}

export function VisualNovelStage({
  character,
  mission,
  totalMissions,
  respect,
  cash,
  selectedChoice,
  onChoose,
  onContinue,
}: VisualNovelStageProps) {
  // Show one comic strip picture at a time (0 = Scene, 1 = Character, 2 = Question)
  const [panelStep, setPanelStep] = useState<0 | 1 | 2>(0);
  const [imgErr, setImgErr] = useState(false);

  const orderedChoices = useMemo(() => mission.choices, [mission]);
  const milestone = LEGAL_MILESTONES[mission.milestoneId];

  useEffect(() => {
    const nextMission =
      MISSIONS_BY_CHARACTER[character.id][mission.missionNumber];
    preloadImages([
      mission.settingBackdrop,
      getSituationPanelSrc(character.id, mission.milestoneId),
      mission.confrontationBackdrop,
      USER_WASTED_MEME,
      nextMission?.settingBackdrop,
      nextMission
        ? getSituationPanelSrc(character.id, nextMission.milestoneId)
        : undefined,
      nextMission?.confrontationBackdrop,
    ]);
  }, [character.id, mission]);

  const isWasted = selectedChoice && selectedChoice.verdict !== 'lawful';
  const isFullJailWasted = selectedChoice?.verdict === 'violation';
  const isRespectPlus = selectedChoice?.verdict === 'lawful';

  const handleNextPanel = () => {
    setImgErr(false);
    setPanelStep((prev) => (prev < 2 ? ((prev + 1) as 0 | 1 | 2) : prev));
  };

  const handlePrevPanel = () => {
    setImgErr(false);
    setPanelStep((prev) => (prev > 0 ? ((prev - 1) as 0 | 1 | 2) : prev));
  };

  return (
    <section className="flex-1 bg-[#0B0E14] py-3 px-3 sm:px-6 flex flex-col justify-between sm:justify-center">
      <div className="max-w-[760px] w-full mx-auto space-y-3">
        {/* Compact Top Info Line */}
        <div className="flex items-center justify-between gap-2 px-1 text-xs">
          <div className="flex items-center gap-1.5 min-w-0">
            <MapPin className="w-3.5 h-3.5 text-[#F59E0B] shrink-0" />
            <span className="font-semibold text-white truncate">
              {mission.locationName} · {milestone.activity}
            </span>
          </div>

          <div className="flex items-center gap-2.5 font-mono tabular-nums shrink-0">
            <span className="md:hidden text-emerald-400 font-semibold">
              R:{respect}
            </span>
            <span className="md:hidden text-[#F59E0B] font-semibold">
              ${cash}
            </span>
            <span className="text-slate-400">
              {mission.missionNumber}/{totalMissions}
            </span>
          </div>
        </div>

        {/* SINGLE-FRAME CLEAR COMIC PICTURE */}
        <div className="relative bg-black p-1.5 border-2 border-black rounded-2xl shadow-[0_10px_28px_rgba(0,0,0,0.75)]">
          <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#141923]">
            {/* 1. WRONG ANSWER -> Show ONLY the user's Wasted meme image */}
            {isWasted ? (
              <div className="relative w-full h-full">
                {!imgErr ? (
                  <img
                    src={USER_WASTED_MEME}
                    alt="Wasted police meme"
                    referrerPolicy="no-referrer"
                    onError={() => setImgErr(true)}
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  <div className="w-full h-full bg-rose-950/50 flex items-center justify-center">
                    <span className="font-display text-5xl font-extrabold text-rose-500">
                      WASTED
                    </span>
                  </div>
                )}
                {/* Top WASTED Stamp (leaves "Nà Ní??" completely clear at bottom) */}
                <div className="absolute top-0 inset-x-0 bg-gradient-to-b from-black/85 via-black/55 to-transparent pt-3 pb-6 px-4 text-center">
                  <p className="font-display text-4xl sm:text-6xl font-extrabold tracking-[0.14em] text-rose-500 drop-shadow-[0_3px_10px_rgba(0,0,0,0.9)] leading-none">
                    {isFullJailWasted ? 'WASTED' : 'BUSTED'}
                  </p>
                  <p className="text-xs sm:text-sm font-bold text-white mt-1 drop-shadow">
                    {selectedChoice.consequenceLine}
                  </p>
                </div>
              </div>
            ) : isRespectPlus ? (
              /* 2. RIGHT ANSWER -> Character panel + RESPECT + celebration */
              <div className="relative w-full h-full">
                <CharacterPortrait
                  characterId={character.id}
                  milestoneId={mission.milestoneId}
                  alt={`${character.fullName} celebrates`}
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/55 px-4 text-center">
                  <div className="w-full max-w-md py-3.5 px-5 bg-black/85 border-y-2 border-[#F59E0B]">
                    <p className="font-display text-5xl sm:text-6xl font-extrabold tracking-[0.1em] text-[#F59E0B] leading-none">
                      RESPECT +
                    </p>
                    <p className="text-xs sm:text-base font-semibold text-white mt-1.5">
                      {selectedChoice.consequenceLine}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              /* 3. STORY COMIC STRIP: ONE PICTURE AT A TIME (Panel 1 -> Panel 2 -> Panel 3) */
              <>
                {panelStep === 0 && (
                  <>
                    {!imgErr ? (
                      <img
                        key={mission.settingBackdrop}
                        src={mission.settingBackdrop}
                        alt={mission.panel1Caption}
                        referrerPolicy="no-referrer"
                        onError={() => setImgErr(true)}
                        className="w-full h-full object-cover object-center"
                      />
                    ) : (
                      <div className="w-full h-full bg-[#1A202D]" />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                    <div className="absolute top-3 left-3 bg-[#F59E0B] text-slate-950 font-display text-xs sm:text-sm font-extrabold tracking-wide px-3 py-1 border-2 border-black shadow-[2px_2px_0_#000]">
                      PART 1 OF 3
                    </div>
                    <div className="absolute bottom-3 left-3 right-3 bg-black/80 border border-white/15 rounded-lg px-3.5 py-2.5">
                      <p className="text-sm sm:text-base font-bold text-white">
                        {mission.panel1Caption}
                      </p>
                    </div>
                  </>
                )}

                {panelStep === 1 && (
                  <>
                    <CharacterPortrait
                      characterId={character.id}
                      milestoneId={mission.milestoneId}
                      alt={`${character.fullName} at age ${mission.characterAge}`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                    <div className="absolute top-3 left-3 bg-white text-slate-950 font-display text-xs sm:text-sm font-extrabold tracking-wide px-3 py-1 border-2 border-black shadow-[2px_2px_0_#000]">
                      PART 2 OF 3
                    </div>
                    <div className="absolute bottom-3 left-3 right-3 bg-black/80 border border-white/15 rounded-lg px-3.5 py-2.5">
                      <p className="text-sm sm:text-base font-bold text-white">
                        {character.fullName} · {mission.characterAge} years old
                      </p>
                    </div>
                  </>
                )}

                {panelStep === 2 && (
                  <>
                    {!imgErr ? (
                      <img
                        key={mission.confrontationBackdrop}
                        src={mission.confrontationBackdrop}
                        alt={mission.panel3Caption}
                        referrerPolicy="no-referrer"
                        onError={() => setImgErr(true)}
                        className="w-full h-full object-cover object-center"
                      />
                    ) : (
                      <div className="w-full h-full bg-[#1A202D]" />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                    <div className="absolute top-3 left-3 bg-black/85 text-white font-display text-xs sm:text-sm font-extrabold tracking-wide px-3 py-1 border border-white/25">
                      PART 3 OF 3 · {mission.panel3Caption.toUpperCase()}
                    </div>
                    <div className="absolute bottom-3 left-3 right-3 bg-white text-slate-950 rounded-xl px-4 py-3 border-2 border-black shadow-[3px_3px_0_#000]">
                      <p className="text-xs font-extrabold text-[#B45309]">
                        {mission.speaker}
                      </p>
                      <p className="text-sm sm:text-base font-bold leading-snug mt-0.5">
                        {mission.speechBubble}
                      </p>
                    </div>
                  </>
                )}
              </>
            )}
          </div>
        </div>

        {/* Step Controls (Panels 1–2) OR Question Choices (Panel 3) OR Outcome */}
        <div className="bg-[#141923] border border-white/10 rounded-2xl p-4 sm:p-5 shadow-xl">
          {selectedChoice ? (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
              <div className="space-y-1 flex-1">
                <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono tabular-nums">
                  {isRespectPlus ? (
                    <span className="inline-flex items-center gap-1 font-bold text-emerald-400">
                      <Award className="w-3.5 h-3.5" />
                      <span>RESPECT +{selectedChoice.respectDelta}</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 font-bold text-rose-400">
                      <AlertTriangle className="w-3.5 h-3.5" />
                      <span>RESPECT {selectedChoice.respectDelta}</span>
                    </span>
                  )}
                  <span className="text-slate-600" aria-hidden="true">
                    ·
                  </span>
                  <span
                    className={
                      selectedChoice.cashDelta >= 0
                        ? 'font-bold text-[#F59E0B]'
                        : 'font-bold text-rose-400'
                    }
                  >
                    {selectedChoice.cashDelta >= 0
                      ? `+$${selectedChoice.cashDelta}`
                      : `-$${Math.abs(selectedChoice.cashDelta)}`}
                  </span>
                </div>

                <p className="text-sm sm:text-base font-semibold text-slate-100 leading-snug">
                  {selectedChoice.legalFact}
                </p>
              </div>

              <button
                type="button"
                onClick={onContinue}
                className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 text-sm sm:text-base font-bold text-slate-950 bg-[#F59E0B] hover:bg-[#FBBF24] active:scale-[0.98] rounded-xl transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
              >
                <span>
                  {mission.missionNumber < totalMissions
                    ? 'Next Chapter'
                    : 'Final Score'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : panelStep < 2 ? (
            /* One-at-a-time Comic Panel Navigation */
            <div className="flex items-center justify-between gap-3">
              {panelStep > 0 ? (
                <button
                  type="button"
                  onClick={handlePrevPanel}
                  className="min-h-[48px] inline-flex items-center justify-center gap-1.5 px-4 py-3 text-sm font-semibold text-slate-200 bg-[#1A202D] hover:bg-[#232B3D] border border-white/15 rounded-xl cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>
              ) : (
                <div className="flex items-center gap-1.5 pl-1" aria-hidden="true">
                  <span className="w-5 h-2 rounded-full bg-[#F59E0B]" />
                  <span className="w-2 h-2 rounded-full bg-white/20" />
                  <span className="w-2 h-2 rounded-full bg-white/20" />
                </div>
              )}

              <button
                type="button"
                onClick={handleNextPanel}
                className="flex-1 sm:flex-initial min-h-[48px] inline-flex items-center justify-center gap-2 px-7 py-3 text-base font-bold text-slate-950 bg-[#F59E0B] hover:bg-[#FBBF24] active:scale-[0.98] rounded-xl transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
              >
                <span>Next Picture</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : (
            /* Panel 3: Simple Question + Choices */
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm sm:text-base font-semibold text-[#F59E0B]">
                  {mission.questionPrompt}
                </p>
                <button
                  type="button"
                  onClick={handlePrevPanel}
                  className="text-xs font-semibold text-slate-400 hover:text-white inline-flex items-center gap-1 shrink-0 min-h-[36px] px-2 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Pictures</span>
                </button>
              </div>
              <div
                className={`grid grid-cols-1 gap-2.5 ${
                  orderedChoices.length === 2
                    ? 'sm:grid-cols-2'
                    : 'sm:grid-cols-3'
                }`}
              >
                {orderedChoices.map((choice, idx) => {
                  const letter = String.fromCharCode(65 + idx);
                  return (
                    <button
                      key={choice.id}
                      type="button"
                      onClick={() => onChoose(choice)}
                      className="min-h-[48px] flex items-center gap-3 px-4 py-3 rounded-xl bg-[#1A202D] hover:bg-[#232B3D] active:scale-[0.98] border border-white/15 hover:border-[#F59E0B] transition-all duration-150 group cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F59E0B]"
                    >
                      <span className="font-mono text-xs font-bold text-slate-950 bg-[#F59E0B] rounded px-2 py-0.5 shrink-0">
                        {letter}
                      </span>
                      <span className="text-base font-bold text-white group-hover:text-[#FBBF24] transition-colors text-left">
                        {choice.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
