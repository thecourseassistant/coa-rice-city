export type GamePhase =
  | 'TITLE_MENU'
  | 'CHARACTER_SELECT'
  | 'PLAYING'
  | 'DEBRIEF';

export type CharacterId = 'jason' | 'lucia';

export type MilestoneId =
  | 'make_id'
  | 'leave_school'
  | 'open_bank'
  | 'drive_car'
  | 'buy_cigarettes'
  | 'buy_fireworks'
  | 'get_married';

export type OutcomeVerdict = 'lawful' | 'misconception' | 'violation';

export interface LegalMilestone {
  id: MilestoneId;
  activity: string;
  vietnamAgeLabel: string;
  shortRule: string;
  classroomPrompt: string;
}

export interface MissionChoice {
  id: string;
  label: string;
  verdict: OutcomeVerdict;
  outcomeStamp: 'RESPECT +' | 'BUSTED · FINE' | 'WASTED · JAIL';
  consequenceLine: string;
  legalFact: string;
  respectDelta: number;
  cashDelta: number;
}

export interface MissionScene {
  id: string;
  milestoneId: MilestoneId;
  missionNumber: number;
  characterAge: number;
  locationName: string;
  district: string;
  settingBackdrop: string;
  confrontationBackdrop: string;
  panel1Caption: string;
  panel3Caption: string;
  speaker: string;
  speechBubble: string;
  questionPrompt: string;
  choices: MissionChoice[];
}

export interface CharacterProfile {
  id: CharacterId;
  name: string;
  fullName: string;
  startingAge: number;
  arrivalMethod: string;
  startingLocation: string;
  startingDistrict: string;
  accentHex: string;
  bio: string;
}

export interface DecisionRecord {
  missionId: string;
  milestoneId: MilestoneId;
  choiceLabel: string;
  verdict: OutcomeVerdict;
  respectDelta: number;
  cashDelta: number;
}
