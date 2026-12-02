import { useState } from 'react';
import { CharacterId, MilestoneId } from '../types/game';

interface CharacterPortraitProps {
  characterId: CharacterId;
  milestoneId?: MilestoneId;
  className?: string;
  alt: string;
}

import teenJasonImg from '../assets/images/teen_jason_duval_1796039459767.webp';
import teenLuciaImg from '../assets/images/teen_lucia_caminos_1796039459431.webp';
import panelSchoolDuoImg from '../assets/images/panel_school_duo_1796049152825.webp';
import panelBankDuoImg from '../assets/images/panel_bank_duo_1796049154689.webp';
import panelCarDuoImg from '../assets/images/panel_car_duo_1796049155547.webp';
import panelShopDuoImg from '../assets/images/panel_shop_duo_1796049154222.webp';
import panelFireworksDuoImg from '../assets/images/panel_fireworks_duo_1796049155549.webp';
import panelMarriageProposalImg from '../assets/images/scene_peoples_committee_marriage_1796039461150.webp';

export const TEEN_JASON_PORTRAIT = teenJasonImg;
export const TEEN_LUCIA_PORTRAIT = teenLuciaImg;

interface CropSpec {
  src: string;
  viewBox?: string;
  objectPosition?: string;
}

export function getSituationPanelSrc(
  characterId: CharacterId,
  milestoneId?: MilestoneId,
): string {
  return getSituationPanel(characterId, milestoneId).src;
}

function getSituationPanel(
  characterId: CharacterId,
  milestoneId?: MilestoneId,
): CropSpec {
  if (!milestoneId || milestoneId === 'make_id') {
    return {
      src: characterId === 'jason' ? TEEN_JASON_PORTRAIT : TEEN_LUCIA_PORTRAIT,
      objectPosition: characterId === 'jason' ? '50% 0%' : '50% 20%',
    };
  }

  if (milestoneId === 'get_married') {
    return {
      src: panelMarriageProposalImg,
      viewBox:
        characterId === 'jason' ? '320 140 680 490' : '560 75 680 490',
    };
  }

  const duoSpecs: Record<
    Exclude<MilestoneId, 'make_id' | 'get_married'>,
    { src: string; jasonViewBox: string; luciaViewBox: string }
  > = {
    leave_school: {
      src: panelSchoolDuoImg,
      jasonViewBox: '0 35 780 560',
      luciaViewBox: '820 120 780 560',
    },
    open_bank: {
      src: panelBankDuoImg,
      jasonViewBox: '0 50 780 560',
      luciaViewBox: '820 150 780 560',
    },
    drive_car: {
      src: panelCarDuoImg,
      jasonViewBox: '0 230 780 560',
      luciaViewBox: '820 260 780 560',
    },
    buy_cigarettes: {
      src: panelShopDuoImg,
      jasonViewBox: '0 140 780 560',
      luciaViewBox: '820 140 780 560',
    },
    buy_fireworks: {
      src: panelFireworksDuoImg,
      jasonViewBox: '0 80 780 560',
      luciaViewBox: '820 120 780 560',
    },
  };

  const entry = duoSpecs[milestoneId];
  return {
    src: entry.src,
    viewBox: characterId === 'jason' ? entry.jasonViewBox : entry.luciaViewBox,
  };
}

export function CharacterPortrait({
  characterId,
  milestoneId,
  className = '',
  alt,
}: CharacterPortraitProps) {
  const [imgError, setImgError] = useState(false);
  const spec = getSituationPanel(characterId, milestoneId);

  if (imgError) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-[#1E293B] to-[#0B0E14] ${className}`}
      >
        <span className="font-display text-2xl font-bold text-slate-300">
          {characterId === 'jason' ? 'Jason Duval' : 'Lucia Caminos'}
        </span>
      </div>
    );
  }

  if (!spec.viewBox) {
    return (
      <img
        key={spec.src}
        src={spec.src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        style={{ objectPosition: spec.objectPosition ?? '50% 0%' }}
        className={`w-full h-full object-cover block ${className}`}
      />
    );
  }

  return (
    <svg
      key={`${spec.src}-${spec.viewBox}`}
      viewBox={spec.viewBox}
      preserveAspectRatio="xMidYMin slice"
      role="img"
      aria-label={alt}
      className={`w-full h-full block ${className}`}
    >
      <image
        href={spec.src}
        x="0"
        y="0"
        width="1600"
        height="900"
        preserveAspectRatio="none"
        onError={() => setImgError(true)}
      />
    </svg>
  );
}
