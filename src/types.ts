/** 1 = concha boca arriba (cóncava, I) | 0 = concha boca abajo (convexa, 0 / II) */
export type ShellState = 1 | 0;

/** Cuatro conchas ordenadas de arriba (índice 0) hacia abajo (índice 3). */
export type LegBits = [ShellState, ShellState, ShellState, ShellState];

export type NotationMode = 'criollo' | 'clasico';

export type ActiveTab =
  | 'ekuele'
  | 'consulta'
  | 'odus'
  | 'patakis'
  | 'materiales'
  | 'tratados'
  | 'drive'
  | 'comunidad'
  | 'membresias'
  | 'libreta'
  | 'perfil'
  | 'admin'
  | 'legal';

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

export type UserRole = 'general' | 'estudiante' | 'awo' | 'consultor' | 'admin';

export type MembershipTier = 'free' | 'pro' | 'lifetime';

export type PaymentMethod = 'tarjeta' | 'paypal' | 'zelle' | 'transferencia';

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  role: UserRole;
  ifaName: string;
  ifaSign: string;
  yearsInIfa: number;
  photoUrl: string;
  membershipTier: MembershipTier;
  isInitiated: boolean;
  consultationPrice: number;
  suspended: boolean;
  termsAccepted: boolean;
}

export interface PublicProfile {
  uid: string;
  displayName: string;
  role: UserRole;
  ifaName: string;
  ifaSign: string;
  yearsInIfa: number;
  consultationPrice: number;
  bio: string;
  photoUrl: string;
  isInitiated: boolean;
  isPublic: boolean;
}

export type MaterialCategory =
  | 'Libro de Ifá'
  | 'Tratado de Ifá'
  | 'Tratado de Orisha'
  | 'Mate de Odu'
  | 'Patakí'
  | 'Suyere'
  | 'Rezo'
  | 'Refrán'
  | 'Ebbó'
  | 'Documento PDF'
  | 'Audio'
  | 'Imagen'
  | 'Otro';

export interface MaterialItem {
  id: string;
  ownerId: string;
  authorName: string;
  title: string;
  category: MaterialCategory;
  oduSign: string;
  description: string;
  tags: string[];
  fileName: string;
  fileSize: number;
  fileType: string;
  storageUrl: string;
  inlineText: string;
  visibility: 'public' | 'initiated' | 'private';
  createdAt?: string;
}

export interface CommunityPost {
  id: string;
  authorId: string;
  authorName: string;
  authorIfaSign: string;
  authorRole: string;
  kind: 'pregunta' | 'debate' | 'aporte';
  title: string;
  body: string;
  oduTag: string;
  status: 'active' | 'hidden';
  createdAt?: string;
}

export interface CommunityReply {
  id: string;
  postId: string;
  authorId: string;
  authorName: string;
  authorIfaSign: string;
  body: string;
  createdAt?: string;
}

export interface MembershipOrder {
  id: string;
  userId: string;
  planId: MembershipTier;
  amountUsd: number;
  paymentMethod: PaymentMethod;
  status: 'pending_review' | 'approved' | 'rejected';
  referenceNote: string;
  finalSalesAccepted: boolean;
  createdAt?: string;
}

