import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { BG_ARRIVAL_HARBOR, USER_DUO_HERO } from '../data/missions';
import { preloadImages } from '../utils/preloadImages';
import { TEEN_JASON_PORTRAIT, TEEN_LUCIA_PORTRAIT } from './CharacterPortrait';

interface TitleScreenProps {
  onStart: () => void;
}

export function TitleScreen({ onStart }: TitleScreenProps) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    preloadImages([
      TEEN_JASON_PORTRAIT,
      TEEN_LUCIA_PORTRAIT,
      BG_ARRIVAL_HARBOR,
    ]);
  }, []);

  return (
    <section className="relative flex-1 min-h-[calc(100dvh-56px)] flex flex-col justify-end overflow-hidden">
      {/* Full-bleed User GTA VI Hero Art */}
      <div className="absolute inset-0 z-0">
        {!imgFailed ? (
          <img
            src={USER_DUO_HERO}
            alt="Jason Duval and Lucia Caminos on the Rice City pier"
            referrerPolicy="no-referrer"
            fetchPriority="high"
            decoding="async"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover object-[50%_20%]"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#2B1B2E] via-[#1B1325] to-[#0B0E14]" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0E14] via-[#0B0E14]/75 to-[#0B0E14]/20" />
      </div>

      {/* Bottom Thumb-Zone Hero Content (No 7 Street Tests bar) */}
      <div className="relative z-10 w-full max-w-[1200px] mx-auto px-5 sm:px-10 pb-8 sm:pb-14 pt-16">
        <div className="max-w-lg space-y-4">
          <h1
            className="text-white leading-[0.92]"
            style={{ textWrap: 'balance' }}
          >
            <span className="font-pricedown font-normal not-italic block text-6xl sm:text-8xl tracking-wide text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.9)]">
              COA
            </span>
            <span className="font-rage font-normal not-italic block text-5xl sm:text-7xl text-[#FF85D0] drop-shadow-[0_3px_14px_rgba(0,0,0,0.9)] -mt-1 sm:-mt-2">
              Rice City
            </span>
          </h1>

          <p className="text-sm sm:text-lg text-slate-200 leading-relaxed">
            Pick <strong className="text-white">Jason (13)</strong> or{' '}
            <strong className="text-white">Lucia (12)</strong> and grow up on
            the streets.
          </p>

          <div className="pt-2">
            <button
              type="button"
              onClick={onStart}
              className="w-full sm:w-auto min-h-[52px] inline-flex items-center justify-center gap-2.5 px-8 py-3.5 text-base font-bold text-slate-950 bg-[#F59E0B] hover:bg-[#FBBF24] rounded-xl shadow-xl transition-transform duration-150 active:scale-[0.98] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
            >
              <span>Start Story</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
