import { LegBits, MeyiDef, OduEntry, OduTreatise, ShellState } from '../types';
import { MEYIS } from './meyis';
import { OMOLUOS_TREATISES_A } from './omoluosA';
import { OMOLUOS_TREATISES_B } from './omoluosB';
import { OMOLUOS_TREATISES_C } from './omoluosC';
import { OMOLUOS_TREATISES_D } from './omoluosD';
import { OMOLUOS_TREATISES_E } from './omoluosE';
import { OMOLUOS_TREATISES_F } from './omoluosF';
import { MEYI_ENRICHMENTS } from './enrichmentMeyis';

const FULL_OMOLUO_MAP: Record<string, OduTreatise> = {
  ...OMOLUOS_TREATISES_A,
  ...OMOLUOS_TREATISES_B,
  ...OMOLUOS_TREATISES_C,
  ...OMOLUOS_TREATISES_D,
  ...OMOLUOS_TREATISES_E,
  ...OMOLUOS_TREATISES_F,
};

/**
 * Matriz canónica 16x16 de nombres tradicionales del Ifá criollo afrocubano.
 * Fila = pata derecha (1.ª, mayor). Columna = pata izquierda (2.ª).
 * Cada entrada: [nombreCriolloPrincipal, ...aliasOpcionales]
 */
const CRIOLLO_NAMES: [string, ...string[]][][] = [
  // 0: Ogbe (Eyiogbe)
  [
    ['Baba Eyiogbe', 'Eyiogbe Meyi', 'Ogbe Meyi'],
    ['Ogbe Yekun', 'Ogbe Yeku'],
    ['Ogbe Weñe', 'Ogbe Iwori', 'Ogbe Weeñe'],
    ['Ogbe Di', 'Ogbe Oddi', 'Ogbe Odi'],
    ['Ogbe Roso', 'Ogbe Roso Untele', 'Ogbe Iroso'],
    ['Ogbe Wale', 'Ogbe Ojuani', 'Ogbe Juani'],
    ['Ogbe Bara', 'Ogbe Obara'],
    ['Ogbe Kana', 'Ogbe Okana'],
    ['Ogbe Yono', 'Ogbe Ogunda'],
    ['Ogbe Sa', 'Ogbe Osa'],
    ['Ogbe Ka', 'Ogbe Ika'],
    ['Ogbe Tumako', 'Ogbe Otrupon', 'Ogbe Trupon'],
    ['Ogbe Tua', 'Ogbe Tua Nialara', 'Ogbe Otura'],
    ['Ogbe Ate', 'Ogbe Irete', 'Ogbe Recunte'],
    ['Ogbe She', 'Ogbe Oshe'],
    ['Ogbe Fun', 'Ogbe Fun Funlo', 'Ogbe Ofun'],
  ],
  // 1: Oyekun
  [
    ['Oyekun Nilobe', 'Oyekun Ogbe', 'Oyekun Logbe'],
    ['Oyekun Meyi', 'Baba Oyekun Meyi'],
    ['Oyekun Piti', 'Oyekun Biri', 'Oyekun Iwori'],
    ['Oyekun Di', 'Oyekun Odi', 'Oyekun Oddi'],
    ['Oyekun Biroso', 'Oyekun Iroso', 'Oyekun Roso'],
    ['Oyekun Juani', 'Oyekun Ojuani'],
    ['Oyekun Bara', 'Oyekun Obara'],
    ['Oyekun Foloko Kana', 'Oyekun Okana', 'Oyekun Peleka'],
    ['Oyekun Tekunda', 'Oyekun Ogunda'],
    ['Oyekun Birekusa', 'Oyekun Osa', 'Oyekun Birikusa'],
    ['Oyekun Bika', 'Oyekun Ika', 'Oyekun Bika Lomi'],
    ['Oyekun Batrupon', 'Oyekun Otrupon'],
    ['Oyekun Tesia', 'Oyekun Otura'],
    ['Oyekun Birete', 'Oyekun Irete'],
    ['Oyekun Pakioshe', 'Oyekun Oshe'],
    ['Oyekun Berdura', 'Oyekun Ofun', 'Oyekun Bedura'],
  ],
  // 2: Iwori
  [
    ['Iwori Bogbe', 'Iwori Ogbe', 'Iwori Lobe'],
    ['Iwori Yekun', 'Iwori Oyekun'],
    ['Iwori Meyi', 'Baba Iwori Meyi'],
    ['Iwori Odi', 'Iwori Bode', 'Iwori Oddi'],
    ['Iwori Koso', 'Iwori Iroso', 'Iwori Roso'],
    ['Iwori Juani', 'Iwori Ojuani'],
    ['Iwori Obere', 'Iwori Obara', 'Iwori Bara'],
    ['Iwori Kana', 'Iwori Okana'],
    ['Iwori Ogunda', 'Iwori Oggunda'],
    ['Iwori Bosaso', 'Iwori Osa', 'Iwori Sa'],
    ['Iwori Boka', 'Iwori Ika', 'Iwori Ka'],
    ['Iwori Batrupon', 'Iwori Otrupon', 'Iwori Turupon'],
    ['Iwori Turale', 'Iwori Otura', 'Iwori Rote'],
    ['Iwori Rote', 'Iwori Irete', 'Iwori Rete'],
    ['Iwori Boshe', 'Iwori Oshe', 'Iwori She'],
    ['Iwori Bofun', 'Iwori Ofun', 'Iwori Fun'],
  ],
  // 3: Odi
  [
    ['Erdibre', 'Odi Ogbe', 'Odi Lobe'],
    ['Odi Yekun', 'Odi Oyekun'],
    ['Odi Oro', 'Odi Iwori'],
    ['Odi Meyi', 'Oddi Meyi', 'Baba Odi Meyi'],
    ['Odi Roso', 'Odi Iroso'],
    ['Odi Omoni', 'Odi Ojuani', 'Odi Juani'],
    ['Odi Bara', 'Odi Obara'],
    ['Odi Kana', 'Odi Okana'],
    ['Odi Ogunda', 'Odi Oggunda'],
    ['Odi Sa', 'Odi Osa'],
    ['Odi Ka', 'Odi Ika'],
    ['Odi Trupon', 'Odi Otrupon', 'Odi Batrupon'],
    ['Odi Tauro', 'Odi Otura', 'Odi Atakofeno'],
    ['Odi Leke', 'Odi Irete', 'Odi Rete'],
    ['Odi She', 'Odi Oshe'],
    ['Odi Fumbo', 'Odi Ofun', 'Odi Fun'],
  ],
  // 4: Iroso
  [
    ['Iroso Umbo', 'Iroso Ogbe', 'Iroso Lobe'],
    ['Iroso Yekun', 'Iroso Matelekun', 'Iroso Oyekun'],
    ['Iroso Iwori', 'Iroso Yewu'],
    ['Iroso Di', 'Iroso Odi', 'Iroso Oddi'],
    ['Iroso Meyi', 'Irosun Meyi', 'Baba Iroso Meyi'],
    ['Iroso Juani', 'Iroso Ojuani'],
    ['Iroso Gana', 'Iroso Bara', 'Iroso Obara'],
    ['Iroso Kalu', 'Iroso Kana', 'Iroso Okana'],
    ['Iroso Tolda', 'Iroso Ogunda'],
    ['Iroso Sa', 'Iroso Osa'],
    ['Iroso Ka', 'Iroso Ika'],
    ['Iroso Batrupon', 'Iroso Otrupon'],
    ['Iroso Turara', 'Iroso Otura', 'Iroso Tura'],
    ['Iroso Ate', 'Iroso Irete', 'Iroso Unkuemi'],
    ['Iroso She', 'Iroso Oshe'],
    ['Iroso Fun', 'Iroso Ofun', 'Iroso Fumbo'],
  ],
  // 5: Ojuani
  [
    ['Ojuani Shobe', 'Ojuani Shobi', 'Ojuani Ogbe'],
    ['Ojuani Yekun', 'Ojuani Oyekun'],
    ['Ojuani Tanshela', 'Ojuani Iwori'],
    ['Ojuani Nishidi', 'Ojuani Odi', 'Ojuani Shidi'],
    ['Ojuani Hermoso', 'Ojuani Iroso', 'Ojuani Amoso'],
    ['Ojuani Meyi', 'Owonrin Meyi', 'Baba Ojuani Meyi'],
    ['Ojuani Lozure', 'Ojuani Bara', 'Ojuani Obara'],
    ['Ojuani Pokon', 'Ojuani Okana', 'Ojuani Kana'],
    ['Ojuani Dawan', 'Ojuani Ogunda', 'Ojuani Alawan'],
    ['Ojuani Bosa', 'Ojuani Osa', 'Ojuani Sa'],
    ['Ojuani Boka', 'Ojuani Ika', 'Ojuani Ka'],
    ['Ojuani Batrupon', 'Ojuani Otrupon'],
    ['Ojuani Alakentu', 'Ojuani Otura'],
    ['Ojuani Birete', 'Ojuani Irete'],
    ['Ojuani Boshe', 'Ojuani Oshe'],
    ['Ojuani Bofun', 'Ojuani Ofun', 'Ojuani Fun'],
  ],
  // 6: Obara
  [
    ['Obara Bogbe', 'Obara Ogbe', 'Obara Lobe'],
    ['Obara Yekun', 'Obara Kuye', 'Obara Oyekun'],
    ['Obara Wereko', 'Obara Iwori'],
    ['Obara Dila', 'Obara Odi', 'Obara Di'],
    ['Obara Koso', 'Obara Iroso', 'Obara Roso'],
    ['Obara Juani', 'Obara Ojuani'],
    ['Obara Meyi', 'Baba Obara Meyi'],
    ['Obara Kana', 'Obara Okana'],
    ['Obara Kuña', 'Obara Ogunda', 'Obara Guna'],
    ['Obara Sa', 'Obara Osa'],
    ['Obara Kasika', 'Obara Ika', 'Obara Ka'],
    ['Obara Tumbun', 'Obara Otrupon', 'Obara Trupon'],
    ['Obara Kushiyo', 'Obara Otura'],
    ['Obara Kete', 'Obara Irete', 'Obara Rete'],
    ['Obara Moroshe', 'Obara Oshe', 'Obara She'],
    ['Obara Fun', 'Obara Ofun'],
  ],
  // 7: Okana
  [
    ['Okana Sode', 'Okana Ogbe', 'Okana Lobe'],
    ['Okana Yekun', 'Okana Oyekun'],
    ['Okana Gio', 'Okana Iwori', 'Okana Jío'],
    ['Okana Di', 'Okana Odi'],
    ['Okana Roso', 'Okana Iroso'],
    ['Okana Yabile', 'Okana Ojuani', 'Okana Juani'],
    ['Okana Bara', 'Okana Obara'],
    ['Okana Meyi', 'Okanran Meyi', 'Baba Okana Meyi'],
    ['Okana Ogunda', 'Okana Kuku', 'Okana Oggunda'],
    ['Okana Sa', 'Okana Sa Bilari', 'Okana Osa'],
    ['Okana Ka', 'Okana Ika'],
    ['Okana Trupon', 'Okana Otrupon'],
    ['Okana Turale', 'Okana Otura'],
    ['Okana Wete', 'Okana Irete', 'Okana Rete'],
    ['Okana She', 'Okana Oshe'],
    ['Okana Fun', 'Okana Ofun'],
  ],
  // 8: Ogunda
  [
    ['Ogunda Bede', 'Ogunda Biode', 'Ogunda Ogbe'],
    ['Ogunda Yekun', 'Ogunda Aiku', 'Ogunda Oyekun'],
    ['Ogunda Kuanaye', 'Ogunda Iwori'],
    ['Ogunda Dio', 'Ogunda Odi', 'Ogunda Di'],
    ['Ogunda Koroso', 'Ogunda Iroso', 'Ogunda Roso'],
    ['Ogunda Leni', 'Ogunda Ojuani', 'Ogunda Juani'],
    ['Ogunda Bambo', 'Ogunda Obara', 'Ogunda Bara'],
    ['Ogunda Ko', 'Ogunda Okana', 'Ogunda Foloko Kana'],
    ['Ogunda Meyi', 'Oggunda Meyi', 'Baba Ogunda Meyi'],
    ['Ogunda Masa', 'Ogunda Osa', 'Ogunda Sa'],
    ['Ogunda Ka', 'Ogunda Ika'],
    ['Ogunda Trupon', 'Ogunda Otrupon'],
    ['Ogunda Tetura', 'Ogunda Otura'],
    ['Ogunda Kete', 'Ogunda Irete', 'Ogunda Rete'],
    ['Ogunda She', 'Ogunda Oshe'],
    ['Ogunda Fun', 'Ogunda Ofun'],
  ],
  // 9: Osa
  [
    ['Osa Lofobeyo', 'Osa Ogbe', 'Osa Loforbeyo'],
    ['Osa Yekun', 'Osa Oyekun'],
    ['Osa Wo', 'Osa Iwori', 'Osa Woriwo'],
    ['Osa Di', 'Osa Odi', 'Osa Oddi'],
    ['Osa Roso', 'Osa Iroso'],
    ['Osa Loni', 'Osa Ojuani', 'Osa Juani'],
    ['Osa Shepe', 'Osa Obara', 'Osa Bara'],
    ['Osa Kana', 'Osa Okana'],
    ['Osa Kuleya', 'Osa Ogunda'],
    ['Osa Meyi', 'Ossa Meyi', 'Baba Osa Meyi'],
    ['Osa Ka', 'Osa Ika'],
    ['Osa Trupon', 'Osa Otrupon'],
    ['Osa Ure', 'Osa Otura', 'Osa Tura'],
    ['Osa Rete', 'Osa Irete', 'Osa Orete'],
    ['Osa She', 'Osa Oshe'],
    ['Osa Fun', 'Osa Ofun'],
  ],
  // 10: Ika
  [
    ['Ika Bemi', 'Ika Ogbe', 'Ika Lobe'],
    ['Ika Yekun', 'Ika Bikun', 'Ika Oyekun'],
    ['Ika Fe', 'Ika Iwori', 'Ika Wori'],
    ['Ika Di', 'Ika Odi'],
    ['Ika Roso', 'Ika Iroso'],
    ['Ika Junko', 'Ika Ojuani', 'Ika Juani'],
    ['Ika Bara', 'Ika Obara'],
    ['Ika Kana', 'Ika Okana'],
    ['Ika Ogunda', 'Ika Oggunda'],
    ['Ika Sa', 'Ika Osa'],
    ['Ika Meyi', 'Ikka Meyi', 'Baba Ika Meyi'],
    ['Ika Trupon', 'Ika Otrupon'],
    ['Ika Fogueró', 'Ika Otura', 'Ika Tura'],
    ['Ika Rete', 'Ika Irete'],
    ['Ika Fa', 'Ika Oshe', 'Ika She'],
    ['Ika Fun', 'Ika Ofun'],
  ],
  // 11: Otrupon
  [
    ['Otrupon Bekonwa', 'Otrupon Ogbe'],
    ['Otrupon Yekun', 'Otrupon Oyekun'],
    ['Otrupon Adakino', 'Otrupon Iwori'],
    ['Otrupon Di', 'Otrupon Odi'],
    ['Otrupon Koso', 'Otrupon Iroso', 'Otrupon Roso'],
    ['Otrupon Ñao', 'Otrupon Ojuani', 'Otrupon Juani'],
    ['Otrupon Baraife', 'Otrupon Obara', 'Otrupon Bara'],
    ['Otrupon Kana', 'Otrupon Okana'],
    ['Otrupon Anguede', 'Otrupon Ogunda', 'Otrupon Ka'],
    ['Otrupon Sa', 'Otrupon Osa'],
    ['Otrupon Ka', 'Otrupon Ika'],
    ['Otrupon Meyi', 'Ologbon Meyi', 'Baba Otrupon Meyi'],
    ['Otrupon Tauro', 'Otrupon Otura'],
    ['Otrupon Birete', 'Otrupon Irete'],
    ['Otrupon She', 'Otrupon Oshe'],
    ['Otrupon Balofun', 'Otrupon Ofun', 'Otrupon Fun'],
  ],
  // 12: Otura
  [
    ['Otura Niko', 'Otura Ogbe', 'Otura Lobe'],
    ['Otura Yekun', 'Otura Oyekun'],
    ['Otura Pompeyo', 'Otura Iwori'],
    ['Otura Diablo', 'Otura Odi', 'Otura Di'],
    ['Otura Mun', 'Otura Iroso', 'Otura Roso'],
    ['Otura Juani', 'Otura Ojuani'],
    ['Otura Bara', 'Otura Muni', 'Otura Obara'],
    ['Otura Tiku', 'Otura Okana', 'Otura Kana'],
    ['Otura Aira', 'Otura Ogunda'],
    ['Otura Sa', 'Otura Osa'],
    ['Otura Ka', 'Otura Ika'],
    ['Otura Trupon', 'Otura Otrupon'],
    ['Otura Meyi', 'Baba Otura Meyi'],
    ['Otura Tiyu', 'Otura Irete', 'Otura Rete'],
    ['Otura She', 'Otura Oshe'],
    ['Otura Adakoy', 'Otura Ofun', 'Otura Fun'],
  ],
  // 13: Irete
  [
    ['Irete Untelu', 'Irete Ogbe', 'Irete Lobe'],
    ['Irete Yekun', 'Irete Oyekun'],
    ['Irete Yero', 'Irete Iwori'],
    ['Irete Untedi', 'Irete Odi', 'Irete Di'],
    ['Irete Lazo', 'Irete Iroso', 'Irete Roso'],
    ['Irete Wan Wan', 'Irete Ojuani', 'Irete Juani'],
    ['Irete Oba', 'Irete Obara', 'Irete Bara'],
    ['Irete Kana', 'Irete Okana'],
    ['Irete Kutan', 'Irete Ogunda'],
    ['Irete Ansa', 'Irete Osa', 'Irete Sa'],
    ['Irete Ka', 'Ika / Irete Ika'],
    ['Irete Batrupon', 'Irete Otrupon'],
    ['Irete Suka', 'Irete Sukankola', 'Irete Otura'],
    ['Irete Meyi', 'Baba Irete Meyi'],
    ['Irete Unfa', 'Irete Oshe', 'Irete Fa'],
    ['Irete File', 'Irete Ofun', 'Irete Fun'],
  ],
  // 14: Oshe
  [
    ['Oshe Nilobe', 'Oshe Ogbe', 'Oshe Lobe'],
    ['Oshe Yekun', 'Oshe Oyekun'],
    ['Oshe Paure', 'Oshe Iwori'],
    ['Oshe Di', 'Oshe Odi'],
    ['Oshe Leso', 'Oshe Iroso', 'Oshe Roso'],
    ['Oshe Niwo', 'Oshe Ojuani', 'Oshe Juani'],
    ['Oshe Bara', 'Oshe Obara'],
    ['Oshe Foloko Kana', 'Oshe Okana', 'Oshe Kana'],
    ['Oshe Omoluo', 'Oshe Ogunda'],
    ['Oshe Sa', 'Oshe Osa'],
    ['Oshe Ka', 'Oshe Ika'],
    ['Oshe Trupon', 'Oshe Otrupon'],
    ['Oshe Tura', 'Oshe Otura'],
    ['Oshe Bile', 'Oshe Irete'],
    ['Oshe Meyi', 'Osshe Meyi', 'Baba Oshe Meyi'],
    ['Oshe Fun', 'Oshe Ofun'],
  ],
  // 15: Ofun
  [
    ['Ofun Nalbe', 'Ofun Ogbe', 'Ofun Lobe'],
    ['Ofun Yemilo', 'Ofun Oyekun', 'Ofun Yekun'],
    ['Ofun Gando', 'Ofun Iwori'],
    ['Ofun Di', 'Ofun Odi'],
    ['Ofun Biroso', 'Ofun Iroso', 'Ofun Roso'],
    ['Ofun Funi', 'Ofun Ojuani', 'Ofun Juani'],
    ['Ofun Susu', 'Ofun Obara', 'Ofun Bara'],
    ['Ofun Kana', 'Ofun Okana'],
    ['Ofun Funda', 'Ofun Ogunda'],
    ['Ofun Sa', 'Ofun Osa'],
    ['Ofun Kamal', 'Ofun Ika', 'Ofun Ka'],
    ['Ofun Batrupon', 'Ofun Otrupon'],
    ['Ofun Tempola', 'Ofun Otura'],
    ['Ofun Bile', 'Ofun Irete'],
    ['Ofun She', 'Ofun Shewe', 'Ofun Oshe'],
    ['Ofun Meyi', 'Oragun', 'Baba Ofun Meyi'],
  ],
];

// Corrige el alias duplicado en Iwori Turale / Irete Ka / Otrupon Anguede
CRIOLLO_NAMES[2][12] = ['Iwori Turale', 'Iwori Otura'];
CRIOLLO_NAMES[11][8] = ['Otrupon Anguede', 'Otrupon Ogunda'];
CRIOLLO_NAMES[13][10] = ['Irete Ka', 'Irete Ika'];

export function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s/-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function slugify(value: string): string {
  return normalizeText(value).replace(/[\s/]+/g, '-');
}

export function bitsToKey(rightBits: LegBits, leftBits: LegBits): string {
  return `${rightBits.join('')}:${leftBits.join('')}`;
}

export function formatLegNotation(bits: LegBits, mode: 'criollo' | 'clasico'): string[] {
  return bits.map((b) => (b === 1 ? 'I' : mode === 'criollo' ? '0' : 'II'));
}

function uniqueList(items: string[]): string[] {
  return Array.from(new Set(items));
}

/**
 * Regla clásica de mano (Igbó) en Ifá criollo para pedir mano derecha o izquierda:
 * - Todos los 16 Meyi piden mano izquierda directamente.
 * - Omoluos: mayormente piden izquierda los que nacen con signos mayores o reglas clásicas;
 *   aquí indicamos de forma clara y honesta la regla clásica según jerarquía criolla.
 */
function describeHandRule(rightIndex: number, leftIndex: number): string {
  if (rightIndex === leftIndex) {
    return 'Signo mayor (Meyi) · En consulta con igbó pide la mano izquierda directamente.';
  }
  const pairKey = `${rightIndex}-${leftIndex}`;
  const alwaysLeftSpecials = new Set([
    '0-1',
    '1-0',
    '2-0',
    '3-0',
    '4-0',
    '5-0',
    '6-0',
    '7-0',
    '8-0',
    '9-0',
    '10-0',
    '11-0',
    '12-0',
    '13-0',
    '14-0',
    '15-0',
    '14-12',
    '12-14',
  ]);
  if (alwaysLeftSpecials.has(pairKey)) {
    return 'Omoluo de referencia mayor · Según costumbre de rama, suele pedir izquierda o cotejarse con un segundo testigo.';
  }
  return rightIndex < leftIndex
    ? `Omoluo (${MEYIS[rightIndex].shortName} mayor que ${MEYIS[leftIndex].shortName}) · En igbó se coteja la antigüedad frente al segundo testigo.`
    : `Omoluo (${MEYIS[rightIndex].shortName} menor que ${MEYIS[leftIndex].shortName}) · En igbó se coteja la antigüedad frente al segundo testigo.`;
}

function buildOmoluoSummary(right: MeyiDef, left: MeyiDef): string {
  return `Combina en la primera pata (derecha) la fuerza de ${right.fullName} —${right.esencia.toLowerCase()}— con el matiz de ${left.fullName} en la segunda pata (izquierda) —${left.esencia.toLowerCase()}—.`;
}

function enrichMeyiTreatise(meyi: MeyiDef): OduTreatise {
  const extra = MEYI_ENRICHMENTS[meyi.index];
  if (!extra) return meyi.treatise;
  return {
    ...meyi.treatise,
    nace: uniqueList([...meyi.treatise.nace, ...extra.extraNace]),
    diceIfa: uniqueList([...meyi.treatise.diceIfa, ...extra.extraDiceIfa]),
    prohibiciones: uniqueList([
      ...(meyi.treatise.prohibiciones ?? []),
      ...extra.extraProhibiciones,
    ]),
    orientacion: extra.orientacion,
    obras: extra.obras,
    patakies: [...(meyi.treatise.patakies ?? []), ...extra.extraPatakies],
  };
}

function enrichOmoluoTreatise(
  treatise: OduTreatise,
  right: MeyiDef,
  left: MeyiDef
): OduTreatise {
  const rightEssence = right.esencia.toLowerCase();
  const leftEssence = left.esencia.toLowerCase();
  const rightExtra = MEYI_ENRICHMENTS[right.index];
  const leftExtra = MEYI_ENRICHMENTS[left.index];

  const obras = treatise.obras?.length
    ? treatise.obras
    : uniqueList([
        ...(rightExtra?.obras.slice(0, 1) ?? []),
        ...(leftExtra?.obras.slice(0, 1) ?? []),
      ]);

  const orientacion = treatise.orientacion ?? {
    ire: `Abre por ${right.shortName} (${rightEssence}) y sella por ${left.shortName} (${leftEssence}). En Iré afirma el bienestar junto a ${treatise.orishas.slice(0, 2).join(' y ')}.`,
    osogbo: `En Osogbo llama a cuidar ${rightEssence} y ${leftEssence}, atender a Eggun y confirmar en consulta con babalawo.`,
  };

  return {
    ...treatise,
    orientacion,
    obras,
  };
}

function buildSynthesizedTreatise(
  right: MeyiDef,
  left: MeyiDef,
  primaryName: string,
  orishas: string[],
  ewes: string[],
  refranes: string[]
): OduTreatise {
  const rightEssence = right.esencia.toLowerCase();
  const leftEssence = left.esencia.toLowerCase();
  const leadOrisha = orishas[0] ?? 'Orunmila';
  const secondOrisha = orishas[1] ?? 'Obatalá';
  const thirdOrisha = orishas[2] ?? 'Elegguá';
  const rightExtra = MEYI_ENRICHMENTS[right.index];
  const leftExtra = MEYI_ENRICHMENTS[left.index];

  const rightDice = right.treatise.diceIfa[0];
  const leftDice = left.treatise.diceIfa[0];
  const rightProh = right.treatise.prohibiciones?.[0] ?? rightExtra?.extraProhibiciones[0];
  const leftProh = left.treatise.prohibiciones?.[0] ?? leftExtra?.extraProhibiciones[0];
  const prohibiciones = uniqueList(
    [rightProh, leftProh].filter((p): p is string => Boolean(p))
  );

  const obras = uniqueList([
    ...(rightExtra?.obras.slice(0, 1) ?? []),
    ...(leftExtra?.obras.slice(0, 1) ?? []),
  ]);

  const orientacion = {
    ire: `Abre por ${right.shortName} (${rightEssence}) y sella por ${left.shortName} (${leftEssence}). Cuando viene en Iré, favorece claridad, respaldo de ${leadOrisha} y ${secondOrisha} y crecimiento firme.`,
    osogbo: `En Osogbo advierte descuido de ${rightEssence} o de ${leftEssence}. Conviene escuchar consejo de mayores, atender a Eggun y confirmar en consulta con babalawo.`,
  };

  return {
    rezo: `${primaryName} adifafun ${leadOrisha.toLowerCase()}, lordafun ${secondOrisha.toLowerCase()}, maferefún ${thirdOrisha.toLowerCase()}, orunmila lorugbó.`,
    suyere: `${primaryName.toLowerCase()} ifá ire, ${right.shortName.toLowerCase()} ${left.shortName.toLowerCase()} odara, ashé bo ashé to.`,
    nace: [
      `En Ifá afrocubano, la unión de ${right.fullName} (${right.elemento.toLowerCase()}) en la primera pata con ${left.fullName} (${left.elemento.toLowerCase()}) en la segunda.`,
      `El mandato de sostener ${rightEssence} para afirmar el Iré del signo.`,
      `La vigilancia sobre ${leftEssence} para esquivar el Osogbo y afirmar la cabeza (Lerí).`,
      right.treatise.nace[0] ?? `La raíz espiritual propia de ${right.fullName}.`,
    ],
    descripcion: [
      `${primaryName} (${right.shortName} ${left.shortName}) es un Omoluo del Ifá afrocubano que abre su lectura por ${right.fullName} en la pata derecha (1.ª) y la cierra con ${left.fullName} en la izquierda (2.ª). ${right.sintesis}`,
      `Al conjugarse ambas patas, ${left.fullName} recuerda atender ${leftEssence}, cuidar la relación con ${leadOrisha}, ${secondOrisha} y Eggun, y confirmar con su padrino o babalawo si el signo viene en Iré o en Osogbo antes de marcar obras.`,
    ],
    refranes,
    diceIfa: [
      rightDice ?? `Ifá dice que cuide con firmeza todo lo relacionado con ${rightEssence}.`,
      leftDice ?? `Ifá dice que sostenga el equilibrio atendiendo ${leftEssence}.`,
      `No desoiga a ${leadOrisha} ni a los mayores de su rama; en ${primaryName} la obediencia y la humildad evitan pérdidas.`,
      `Antes de tomar decisiones grandes, refresque su Lerí y revise si hay deuda pendiente con Eggun o con ${secondOrisha}.`,
    ],
    orientacion,
    ewes,
    orishas,
    ...(prohibiciones.length > 0 ? { prohibiciones } : {}),
    ebo: [
      `Referencia de estudio (Ifá afrocubano): atención a Eggun y a ${leadOrisha} / ${secondOrisha} con omí tuto, itánas, ekú, eyá, awadó, epó, oñí, otí y derechos de estudio.`,
      `Aclaración de tradición: el ebó exacto en el tablero de Ifá (y el iyefá correspondiente) lo marca únicamente un babalawo consagrado en consulta.`,
    ],
    obras,
    pataki: {
      titulo: `La enseñanza de ${right.shortName} y ${left.shortName} ante Orunmila`,
      texto: [
        `Cuentan en estudio de Ifá afrocubano que cuando se reunieron los caminos de ${right.fullName} —marcado por ${rightEssence}— y de ${left.fullName} —marcado por ${leftEssence}—, cada uno bajó ante Olofin creyendo bastarse por sí solo.`,
        `Orunmila les mostró en el tablero que la pata derecha abre la palabra (${right.elemento.toLowerCase()}) y la izquierda la sella (${left.elemento.toLowerCase()}). Al hacer ebó juntos y respetar a Eggun nació la firmeza de ${primaryName}: caminar con respeto, limpieza y ashé.`,
      ],
    },
    fuente: `Síntesis de Ifá afrocubano de ${primaryName}. No mezcla patakís de los Meyis; pulse las tarjetas de ambas patas arriba para leer ${right.fullName} o ${left.fullName} por separado.`,
  };
}

function buildCatalog(): OduEntry[] {
  const entries: OduEntry[] = [];
  const usedIds = new Set<string>();

  // Helper to push with unique slug
  const pushEntry = (rightIndex: number, leftIndex: number, number: number) => {
    const right = MEYIS[rightIndex];
    const left = MEYIS[leftIndex];
    const isMeyi = rightIndex === leftIndex;
    const [primaryName, ...aliases] = CRIOLLO_NAMES[rightIndex][leftIndex];

    let id = slugify(primaryName);
    if (usedIds.has(id)) {
      id = `${id}-${rightIndex}-${leftIndex}`;
    }
    usedIds.add(id);

    const standardCombo = isMeyi
      ? `${right.shortName} Meyi`
      : `${right.shortName} ${left.shortName}`;

    const rawOmoluo = FULL_OMOLUO_MAP[`${rightIndex}-${leftIndex}`];
    const fullTreatise = isMeyi
      ? enrichMeyiTreatise(right)
      : rawOmoluo
        ? enrichOmoluoTreatise(rawOmoluo, right, left)
        : undefined;

    const orishas = fullTreatise
      ? fullTreatise.orishas
      : uniqueList([...right.orishas.slice(0, 3), ...left.orishas.slice(0, 3)]);

    const ewes = fullTreatise
      ? fullTreatise.ewes
      : uniqueList([...right.ewes.slice(0, 3), ...left.ewes.slice(0, 3)]);

    const refranes = fullTreatise
      ? fullTreatise.refranes
      : uniqueList([
          right.refranClave,
          left.refranClave,
          right.treatise.refranes[1] ?? right.refranClave,
        ]);

    const resolvedTreatise =
      fullTreatise ??
      buildSynthesizedTreatise(right, left, primaryName, orishas, ewes, refranes);

    const summary = isMeyi
      ? right.sintesis
      : fullTreatise
        ? fullTreatise.descripcion[0]
        : buildOmoluoSummary(right, left);

    const rightCriollo = right.bits.map((b) => (b === 1 ? 'I' : '0')).join('');
    const leftCriollo = left.bits.map((b) => (b === 1 ? 'I' : '0')).join('');

    const searchBlob = normalizeText(
      [
        primaryName,
        standardCombo,
        ...aliases,
        right.fullName,
        left.fullName,
        String(number),
        isMeyi ? 'meyi mayor' : 'omoluo',
        rightCriollo,
        leftCriollo,
        `${rightCriollo} ${leftCriollo}`,
        ...orishas,
        ...ewes,
        ...refranes,
        summary,
      ].join(' ')
    );

    entries.push({
      id,
      number,
      rightIndex,
      leftIndex,
      name: primaryName,
      standardCombo,
      aliases,
      isMeyi,
      rightName: right.shortName,
      leftName: left.shortName,
      rightBits: [...right.bits] as LegBits,
      leftBits: [...left.bits] as LegBits,
      bitsKey: bitsToKey(right.bits, left.bits),
      hasFullTreatise: Boolean(fullTreatise),
      treatise: resolvedTreatise,
      summary,
      orishas,
      ewes,
      refranes,
      handRule: describeHandRule(rightIndex, leftIndex),
      searchBlob,
    });
  };

  // 1..16: Los 16 Meyis
  for (let i = 0; i < 16; i++) {
    pushEntry(i, i, i + 1);
  }

  // 17..256: Los 240 Omoluos agrupados por familia de la pata derecha
  let seq = 17;
  for (let r = 0; r < 16; r++) {
    for (let l = 0; l < 16; l++) {
      if (r === l) continue;
      pushEntry(r, l, seq++);
    }
  }

  return entries;
}

export const ALL_ODUS: OduEntry[] = buildCatalog();

const BY_ID = new Map<string, OduEntry>(ALL_ODUS.map((o) => [o.id, o]));
const BY_BITS = new Map<string, OduEntry>(ALL_ODUS.map((o) => [o.bitsKey, o]));
const BY_PAIR = new Map<string, OduEntry>(
  ALL_ODUS.map((o) => [`${o.rightIndex}-${o.leftIndex}`, o])
);
const MEYI_BY_BITS = new Map<string, MeyiDef>(MEYIS.map((m) => [m.bits.join(''), m]));

export const FULL_TREATISE_COUNT = ALL_ODUS.filter((o) => o.hasFullTreatise).length;

export function getMeyiByBits(bits: LegBits): MeyiDef {
  return MEYI_BY_BITS.get(bits.join('')) ?? MEYIS[0];
}

export function getOduByBits(rightBits: LegBits, leftBits: LegBits): OduEntry {
  return BY_BITS.get(bitsToKey(rightBits, leftBits)) ?? ALL_ODUS[0];
}

export function getOduById(id: string): OduEntry | undefined {
  return BY_ID.get(id);
}

export function getOduByPair(rightIndex: number, leftIndex: number): OduEntry {
  return BY_PAIR.get(`${rightIndex}-${leftIndex}`) ?? ALL_ODUS[0];
}

/** Invierte pata derecha e izquierda (ej. Oshe Tura <-> Otura She). */
export function getInverseOdu(odu: OduEntry): OduEntry {
  return getOduByPair(odu.leftIndex, odu.rightIndex);
}

/** Invierte las 8 conchas a su cara contraria (ej. Eyiogbe <-> Oyekun Meyi). */
export function getOppositeOdu(odu: OduEntry): OduEntry {
  const flip = (b: LegBits): LegBits => b.map((s) => (s === 1 ? 0 : 1) as ShellState) as LegBits;
  return getOduByBits(flip(odu.rightBits), flip(odu.leftBits));
}

export function randomLegBits(): LegBits {
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    const arr = new Uint8Array(4);
    crypto.getRandomValues(arr);
    return [
      (arr[0] & 1) as ShellState,
      (arr[1] & 1) as ShellState,
      (arr[2] & 1) as ShellState,
      (arr[3] & 1) as ShellState,
    ];
  }
  return [
    (Math.random() < 0.5 ? 1 : 0) as ShellState,
    (Math.random() < 0.5 ? 1 : 0) as ShellState,
    (Math.random() < 0.5 ? 1 : 0) as ShellState,
    (Math.random() < 0.5 ? 1 : 0) as ShellState,
  ];
}

export function searchOdus(
  query: string,
  options?: {
    scope?: 'all' | 'meyi' | 'full' | 'notes';
    familyIndex?: number | null;
    notedIds?: Set<string>;
  }
): OduEntry[] {
  const scope = options?.scope ?? 'all';
  const familyIndex = options?.familyIndex ?? null;
  const notedIds = options?.notedIds;
  const tokens = normalizeText(query).split(' ').filter(Boolean);

  return ALL_ODUS.filter((odu) => {
    if (scope === 'meyi' && !odu.isMeyi) return false;
    if (scope === 'full' && !odu.hasFullTreatise) return false;
    if (scope === 'notes' && (!notedIds || !notedIds.has(odu.id))) return false;
    if (familyIndex !== null && odu.rightIndex !== familyIndex) return false;
    if (tokens.length === 0) return true;
    return tokens.every((tok) => odu.searchBlob.includes(tok));
  });
}
