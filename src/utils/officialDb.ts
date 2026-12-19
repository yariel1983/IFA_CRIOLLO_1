import {
  OFFICIAL_CASAS,
  OFFICIAL_DB_INFO,
  OFFICIAL_ODU_MANIFEST,
  OfficialOduDetail,
  OfficialOduMeta,
  OfficialPatakiItem,
} from '../data/officialManifest';

export type { OfficialOduDetail, OfficialOduMeta, OfficialPatakiItem };
export { OFFICIAL_CASAS, OFFICIAL_DB_INFO, OFFICIAL_ODU_MANIFEST };

const ODU_BY_PAIR = new Map<string, OfficialOduMeta>(
  OFFICIAL_ODU_MANIFEST.map((m) => [`${m.rightIndex}-${m.leftIndex}`, m])
);

const ODU_BY_ID = new Map<string, OfficialOduMeta>(
  OFFICIAL_ODU_MANIFEST.map((m) => [m.id, m])
);

const ODU_CACHE = new Map<string, OfficialOduDetail>();
let patakisCache: OfficialPatakiItem[] | null = null;

export function getOfficialMetaByPair(rightIndex: number, leftIndex: number): OfficialOduMeta | undefined {
  return ODU_BY_PAIR.get(`${rightIndex}-${leftIndex}`);
}

export function getOfficialMetaById(officialId: string): OfficialOduMeta | undefined {
  return ODU_BY_ID.get(officialId);
}

export async function fetchOfficialOdu(officialId: string): Promise<OfficialOduDetail> {
  const cached = ODU_CACHE.get(officialId);
  if (cached) return cached;

  const res = await fetch(`/data/odus/${encodeURIComponent(officialId)}.json`);
  if (!res.ok) {
    throw new Error(`No se pudo cargar el Odu oficial ${officialId}`);
  }
  const detail: OfficialOduDetail = await res.json();
  ODU_CACHE.set(officialId, detail);
  return detail;
}

export async function fetchOfficialPatakis(): Promise<OfficialPatakiItem[]> {
  if (patakisCache) return patakisCache;
  const res = await fetch('/data/patakis.json');
  if (!res.ok) {
    throw new Error('No se pudo cargar el índice oficial de patakís');
  }
  const list: OfficialPatakiItem[] = await res.json();
  patakisCache = list;
  return list;
}
