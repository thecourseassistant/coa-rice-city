import { useState } from 'react';
import { RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { CharacterSelect } from './components/CharacterSelect';
import { DebriefScreen } from './components/DebriefScreen';
import { TitleScreen } from './components/TitleScreen';
import { VisualNovelStage } from './components/VisualNovelStage';
import { CHARACTERS, MISSIONS_BY_CHARACTER } from './data/missions';
import {
  CharacterId,
  DecisionRecord,
  GamePhase,
  MissionChoice,
} from './types/game';
import { soundEngine } from './utils/sound';

const INITIAL_RESPECT = 50;
const INITIAL_CASH = 500;

export default function App() {
  const [phase, setPhase] = useState<GamePhase>('TITLE_MENU');
  const [characterId, setCharacterId] = useState<CharacterId>('jason');
  const [missionIndex, setMissionIndex] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<MissionChoice | null>(null);
  const [respect, setRespect] = useState(INITIAL_RESPECT);
  const [cash, setCash] = useState(INITIAL_CASH);
  const [decisions, setDecisions] = useState<DecisionRecord[]>([]);
  const [isMuted, setIsMuted] = useState(false);

  const activeCharacter = CHARACTERS[characterId];
  const activeMissions = MISSIONS_BY_CHARACTER[characterId];
  const currentMission = activeMissions[missionIndex];

  const resetProgress = () => {
    setMissionIndex(0);
    setSelectedChoice(null);
    setRespect(INITIAL_RESPECT);
    setCash(INITIAL_CASH);
    setDecisions([]);
  };

  const handleStartFromTitle = () => {
    soundEngine.startBackgroundMusic();
    setPhase('CHARACTER_SELECT');
  };

  const handleSelectCharacter = (id: CharacterId) => {
    soundEngine.startBackgroundMusic();
    setCharacterId(id);
    resetProgress();
    setPhase('PLAYING');
  };

  const handleChoose = (choice: MissionChoice) => {
    if (selectedChoice || !currentMission) return;

    if (choice.verdict === 'lawful') {
      soundEngine.playRespect();
    } else {
      soundEngine.playWasted();
    }

    setSelectedChoice(choice);
    setRespect((prev) => Math.max(0, prev + choice.respectDelta));
    setCash((prev) => Math.max(0, prev + choice.cashDelta));

    setDecisions((prev) => [
      ...prev,
      {
        missionId: currentMission.id,
        milestoneId: currentMission.milestoneId,
        choiceLabel: choice.label,
        verdict: choice.verdict,
        respectDelta: choice.respectDelta,
        cashDelta: choice.cashDelta,
      },
    ]);
  };

  const handleContinue = () => {
    soundEngine.resumeBackgroundMusic();
    setSelectedChoice(null);
    if (missionIndex + 1 < activeMissions.length) {
      setMissionIndex((prev) => prev + 1);
    } else {
      setPhase('DEBRIEF');
    }
  };

  const handleRestartToTitle = () => {
    soundEngine.stopBackgroundMusic();
    resetProgress();
    setPhase('TITLE_MENU');
  };

  const handlePlayAgainSameChar = () => {
    soundEngine.startBackgroundMusic();
    resetProgress();
    setPhase('PLAYING');
  };

  const handleSwitchCharacter = () => {
    soundEngine.startBackgroundMusic();
    resetProgress();
    setPhase('CHARACTER_SELECT');
  };

  const toggleSound = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    soundEngine.setMuted(nextMuted);
  };

  return (
    <div className="min-h-dvh flex flex-col bg-[#0B0E14] text-slate-100">
      {/* Compact Mobile-Friendly Top Bar (56px height <= 15% cap) */}
      <header className="sticky top-0 z-40 h-14 bg-[#0B0E14]/95 backdrop-blur-md border-b border-white/10">
        <div className="max-w-[1200px] h-full mx-auto px-4 sm:px-8 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={handleRestartToTitle}
            className="font-rage font-normal not-italic text-2xl sm:text-3xl tracking-wide text-[#FF85D0] hover:text-[#F59E0B] transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[44px] flex items-center focus-visible:outline-2 focus-visible:outline-[#F59E0B]"
          >
            Rice City
          </button>

          <div className="flex items-center gap-2 sm:gap-4 shrink-0">
            {phase === 'PLAYING' && currentMission && (
              <div className="hidden md:flex items-center gap-3 text-sm font-mono tabular-nums whitespace-nowrap">
                <span className="font-sans font-semibold text-white">
                  {activeCharacter.name} (Age {currentMission.characterAge})
                </span>
                <span className="text-slate-600" aria-hidden="true">
                  ·
                </span>
                <span className="text-emerald-400">Respect {respect}</span>
                <span className="text-slate-600" aria-hidden="true">
                  ·
                </span>
                <span className="text-[#F59E0B]">${cash}</span>
              </div>
            )}

            <button
              type="button"
              onClick={toggleSound}
              aria-label={isMuted ? 'Unmute sound' : 'Mute sound'}
              className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center gap-1.5 px-2 text-xs sm:text-sm text-slate-300 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F59E0B]"
            >
              {isMuted ? (
                <VolumeX className="w-5 h-5" />
              ) : (
                <Volume2 className="w-5 h-5" />
              )}
              <span className="hidden sm:inline">
                {isMuted ? 'Muted' : 'Sound'}
              </span>
            </button>

            {phase === 'TITLE_MENU' ? (
              <button
                type="button"
                onClick={handleStartFromTitle}
                className="min-h-[40px] px-4 py-2 text-xs sm:text-sm font-bold text-slate-950 bg-[#F59E0B] hover:bg-[#FBBF24] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
              >
                Play
              </button>
            ) : (
              <button
                type="button"
                onClick={handleRestartToTitle}
                className="min-h-[40px] inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/15 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F59E0B]"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Restart</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Stage */}
      <main className="flex-1 flex flex-col">
        {phase === 'TITLE_MENU' && (
          <TitleScreen onStart={handleStartFromTitle} />
        )}

        {phase === 'CHARACTER_SELECT' && (
          <CharacterSelect
            onSelectCharacter={handleSelectCharacter}
            onBack={() => setPhase('TITLE_MENU')}
          />
        )}

        {phase === 'PLAYING' && currentMission && (
          <VisualNovelStage
            key={currentMission.id}
            character={activeCharacter}
            mission={currentMission}
            totalMissions={activeMissions.length}
            respect={respect}
            cash={cash}
            selectedChoice={selectedChoice}
            onChoose={handleChoose}
            onContinue={handleContinue}
          />
        )}

        {phase === 'DEBRIEF' && (
          <DebriefScreen
            character={activeCharacter}
            respect={respect}
            cash={cash}
            decisions={decisions}
            onPlayAgain={handlePlayAgainSameChar}
            onSwitchCharacter={handleSwitchCharacter}
          />
        )}
      </main>
    </div>
  );
}
