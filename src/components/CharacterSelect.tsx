import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, Anchor, Truck } from 'lucide-react';
import {
  CHARACTERS,
  MISSIONS_BY_CHARACTER,
  USER_WASTED_MEME,
} from '../data/missions';
import { CharacterId } from '../types/game';
import { preloadImages } from '../utils/preloadImages';
import { CharacterPortrait } from './CharacterPortrait';

interface CharacterSelectProps {
  onSelectCharacter: (id: CharacterId) => void;
  onBack: () => void;
}

export function CharacterSelect({
  onSelectCharacter,
  onBack,
}: CharacterSelectProps) {
  const characterList = [CHARACTERS.jason, CHARACTERS.lucia];

  useEffect(() => {
    const firstJason = MISSIONS_BY_CHARACTER.jason[0];
    const firstLucia = MISSIONS_BY_CHARACTER.lucia[0];
    preloadImages([
      USER_WASTED_MEME,
      firstJason?.settingBackdrop,
      firstJason?.confrontationBackdrop,
      firstLucia?.settingBackdrop,
      firstLucia?.confrontationBackdrop,
    ]);
  }, []);

  return (
    <section className="flex-1 bg-[#0B0E14] py-5 px-4 sm:px-8 flex flex-col justify-center">
      <div className="max-w-[980px] w-full mx-auto space-y-5">
        {/* Compact Header */}
        <div className="flex items-end justify-between gap-3 border-b border-white/10 pb-3.5">
          <div className="space-y-1">
            <button
              type="button"
              onClick={onBack}
              className="min-h-[40px] inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F59E0B]"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
            <h1
              className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-none"
              style={{ textWrap: 'balance' }}
            >
              CHOOSE YOUR CHARACTER
            </h1>
          </div>
          <p className="text-xs text-slate-400 whitespace-nowrap">
            7 Chapters
          </p>
        </div>

        {/* Mobile-friendly Stacked Cards (Side-by-side on md+) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
          {characterList.map((char) => {
            const isJason = char.id === 'jason';
            const ArrivalIcon = isJason ? Anchor : Truck;

            return (
              <article
                key={char.id}
                className="flex flex-col bg-[#141923] border-2 border-white/15 rounded-2xl overflow-hidden shadow-xl"
              >
                <div className="relative h-60 sm:h-76 overflow-hidden bg-[#1A202D]">
                  <CharacterPortrait
                    characterId={char.id}
                    alt={`${char.fullName} (Age ${char.startingAge})`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141923] via-[#141923]/25 to-transparent" />
                  <div className="absolute top-3 left-3 bg-[#0B0E14]/90 border border-white/20 px-2.5 py-1 rounded text-xs font-mono font-bold text-[#F59E0B]">
                    AGE {char.startingAge}
                  </div>
                  <div className="absolute bottom-3 left-4 right-4">
                    <p className="text-xs font-medium text-[#F59E0B] flex items-center gap-1.5">
                      <ArrivalIcon className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{char.arrivalMethod}</span>
                    </p>
                    <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-wide">
                      {char.fullName}
                    </h2>
                  </div>
                </div>

                <div className="flex-1 p-4 sm:p-5 flex flex-col justify-between space-y-4">
                  <p className="text-sm text-slate-200 leading-snug">
                    {char.bio}
                  </p>

                  <button
                    type="button"
                    onClick={() => onSelectCharacter(char.id)}
                    className={`w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 text-base font-bold rounded-xl transition-transform active:scale-[0.98] cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-white ${
                      isJason
                        ? 'bg-[#F59E0B] hover:bg-[#FBBF24] text-slate-950'
                        : 'bg-[#FF6B6B] hover:bg-[#FF8585] text-slate-950'
                    }`}
                  >
                    <span>
                      Play {char.name} (Age {char.startingAge})
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
