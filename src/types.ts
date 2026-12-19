/** 1 = concha boca arriba (cóncava, I) | 0 = concha boca abajo (convexa, 0 / II) */
export type ShellState = 1 | 0;

/** Cuatro conchas ordenadas de arriba (índice 0) hacia abajo (índice 3). */
export type LegBits = [ShellState, ShellState, ShellState, ShellState];

export type NotationMode = 'criollo' | 'clasico';

export type ActiveTab = 'ekuele' | 'odus' | 'patakis' | 'tratados' | 'libreta';

export type FontScale = 'sm' | 'md' | 'lg';

export type ReadingOrientation = 'Estudio' | 'Iré' | 'Osogbo';

export interface OduPataki {
  titulo: string;
  texto: string[];
  nota?: string;
}

export interface OduTreatise {
  rezo: string;
  suyere?: string;
  nace: string[];
  descripcion: string[];
  refranes: string[];
  diceIfa: string[];
  orientacion?: {
    ire: string;
    osogbo: string;
  };
  ewes: string[];
  orishas: string[];
  prohibiciones?: string[];
  ebo: string[];
  obras?: string[];
  pataki: OduPataki;
  patakies?: OduPataki[];
  fuente: string;
}

export interface MeyiDef {
  index: number;
  rank: number;
  key: string;
  shortName: string;
  fullName: string;
  altName?: string;
  bits: LegBits;
  polaridad: 'Masculino' | 'Femenino';
  elemento: string;
  esencia: string;
  colores: string;
  orishas: string[];
  ewes: string[];
  refranClave: string;
  sintesis: string;
  treatise: OduTreatise;
}

export interface OduEntry {
  id: string;
  number: number;
  rightIndex: number;
  leftIndex: number;
  name: string;
  standardCombo: string;
  aliases: string[];
  isMeyi: boolean;
  rightName: string;
  leftName: string;
  rightBits: LegBits;
  leftBits: LegBits;
  bitsKey: string;
  hasFullTreatise: boolean;
  treatise?: OduTreatise;
  summary: string;
  orishas: string[];
  ewes: string[];
  refranes: string[];
  handRule: string;
  searchBlob: string;
}

export type DocCategory =
  | 'Oráculo'
  | 'Liturgia'
  | 'Botánica'
  | 'Ceremonial'
  | 'Glosario'
  | 'Personal';

export interface TreatiseSection {
  heading: string;
  paragraphs?: string[];
  items?: { label: string; detail: string }[];
  quote?: string;
}

export interface TreatiseDoc {
  id: string;
  title: string;
  subtitle: string;
  category: DocCategory;
  readMinutes: number;
  coverImage?: string;
  coverAlt?: string;
  source: string;
  sections: TreatiseSection[];
  isCustom?: boolean;
  updatedAt?: string;
}

export interface ReadingRecord {
  id: string;
  oduId: string;
  timestamp: string;
  orientation: ReadingOrientation;
  note: string;
}

export interface AppPreferences {
  theme: 'light' | 'dark';
  notation: NotationMode;
  showShellMarks: boolean;
  soundEnabled: boolean;
  fontScale: FontScale;
}
