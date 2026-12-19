import fs from 'node:fs';
import path from 'node:path';

const INPUT = 'public/assets/aistudio/ifa_criollo_odu_256_5205947a.json';
const OUT_ODUS_DIR = 'public/data/odus';
const OUT_PATAKIS = 'public/data/patakis.json';
const OUT_MANIFEST = 'src/data/officialManifest.ts';

const MEYI_KEYS = [
  'OGBE',
  'OYEKU',
  'IWORI',
  'ODI',
  'IROSO',
  'OJUANI',
  'OBARA',
  'OKANA',
  'OGUNDA',
  'OSA',
  'IKA',
  'OTRUPON',
  'OTURA',
  'IRETE',
  'OSHE',
  'OFUN',
];

const MEYI_BITS = [
  [1, 1, 1, 1], // 0 OGBE
  [0, 0, 0, 0], // 1 OYEKU
  [0, 1, 1, 0], // 2 IWORI
  [1, 0, 0, 1], // 3 ODI
  [1, 1, 0, 0], // 4 IROSO
  [0, 0, 1, 1], // 5 OJUANI
  [1, 0, 0, 0], // 6 OBARA
  [0, 0, 0, 1], // 7 OKANA
  [1, 1, 1, 0], // 8 OGUNDA
  [0, 1, 1, 1], // 9 OSA
  [0, 1, 0, 0], // 10 IKA
  [0, 0, 1, 0], // 11 OTRUPON
  [1, 0, 1, 1], // 12 OTURA
  [1, 1, 0, 1], // 13 IRETE
  [1, 0, 1, 0], // 14 OSHE
  [0, 1, 0, 1], // 15 OFUN
];

function normalizeText(value) {
  return String(value || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s/-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function cleanPdfLines(raw) {
  if (!raw) return '';
  return raw
    .replace(/\r\n/g, '\n')
    .replace(/([A-Za-zÁÉÍÓÚÑáéíóúñ])-\n([A-Za-zÁÉÍÓÚÑáéíóúñ])/g, '$1$2')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function formatBinaryCanonical(rightIdx, leftIdx) {
  const rb = MEYI_BITS[rightIdx];
  const lb = MEYI_BITS[leftIdx];
  const sym = (b) => (b === 1 ? 'I' : '0');
  // Izquierda = 2.ª pata, Derecha = 1.ª pata (lectura tradicional Ifá criollo de derecha a izquierda)
  return [0, 1, 2, 3].map((row) => `${sym(lb[row])}  ${sym(rb[row])}`).join('\n');
}

function extractRefranes(text) {
  const m = text.match(/REFRANES\s*:?\s*\n([\s\S]{10,1600})/i);
  if (!m) return [];
  const block = m[1];
  const lines = block.split('\n');
  const out = [];
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;
    if (/^[-=]{4,}$/.test(line)) {
      if (out.length > 0) break;
      continue;
    }
    if (/^(?:ESHU|RELACI[OÓ]N|PATAKIN|DICE IFA|OBRAS|EBBO|SUYERE|REZO|NOTA|DESCRIPCI[OÓ]N)\b/i.test(line)) {
      break;
    }
    const cleaned = line.replace(/^[\d\.\-\*\u2022]+\s*/, '').trim();
    if (cleaned.length < 8) continue;
    if (/^[A-ZÁÉÍÓÚÑ0-9]/.test(cleaned) && (cleaned.endsWith('.') || out.length === 0)) {
      out.push(cleaned);
    } else if (out.length > 0 && !/^[A-ZÁÉÍÓÚÑ0-9]{1,3}\./.test(line)) {
      out[out.length - 1] = `${out[out.length - 1]} ${cleaned}`.replace(/\s+/g, ' ');
    }
    if (out.length >= 10) break;
  }
  return out.map((r) => r.replace(/-\s+/g, '').replace(/\s+/g, ' ').trim()).filter((r) => r.length >= 10 && r.length <= 240);
}

function extractRezo(text) {
  const m = text.match(/(?:^|\n)\s*REZO\s*:\s*([^\n]+(?:\n(?!\s*(?:SUYERE|EN ESTE|DESCRIPCI|OBRAS|EBBO|DICE|REFRANES|[-=]{4}))[^\n]+){0,3})/i);
  if (!m) return '';
  return cleanPdfLines(m[1]).replace(/\n+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 420);
}

function extractSuyere(text) {
  const m = text.match(/(?:^|\n)\s*SUYERE\s*:\s*([^\n]+(?:\n(?!\s*(?:REZO|EN ESTE|DESCRIPCI|OBRAS|EBBO|DICE|REFRANES|[-=]{4}))[^\n]+){0,2})/i);
  if (!m) return '';
  return cleanPdfLines(m[1]).replace(/\n+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 280);
}

function extractNace(text) {
  const m = text.match(/EN ESTE (?:OD[DU]N|SIGNO) NACE\s*:?\s*\n([\s\S]{10,1800})/i);
  if (!m) return [];
  const block = m[1];
  const items = [];
  for (const rawLine of block.split('\n')) {
    const line = rawLine.trim();
    if (!line || /^[-=]{4,}$/.test(line)) {
      if (items.length > 0 && /^[-=]{4,}$/.test(line)) break;
      continue;
    }
    if (/^(?:DESCRIPCI[OÓ]N|EWE|REZO|SUYERE|OBRAS|EBBO|DICE IFA|REFRANES|RELACI[OÓ]N)\b/i.test(line)) break;
    if (/^\d+[\.\-\)]/.test(line)) {
      items.push(line.replace(/^\d+[\.\-\)]\s*/, '').trim());
    } else if (items.length > 0) {
      items[items.length - 1] = `${items[items.length - 1]} ${line}`.replace(/\s+/g, ' ');
    } else {
      items.push(line);
    }
    if (items.length >= 12) break;
  }
  return items.map((s) => s.replace(/-\s+/g, '').trim()).filter((s) => s.length >= 6);
}

function toTitleCase(str) {
  const lower = str.toLowerCase();
  return lower.charAt(0).toUpperCase() + lower.slice(1);
}

function extractPatakies(signo, refranes) {
  const text = signo.texto.replace(/\r\n/g, '\n');
  const startMatch = text.match(/RELACI[OÓ]N DE HISTORIAS(?:\s+O\s+PATAKIN(?:ES)?)?|PATAKIN(?:ES)?\s+(?:DE|DEL)\b/i);
  if (!startMatch) return [];
  const tail = text.slice(startMatch.index);

  const headerRe = /(?:^|\n)\s*(\d{1,2})\s*[\.\-\)]+\s*([A-ZÁÉÍÓÚÑ"'¿¡\(][^\n]{3,120})/g;
  const rawMatches = [...tail.matchAll(headerRe)].filter((m) => {
    const t = m[2].replace(/\s*\/?\s*[-=]{3,}.*$/, '').trim();
    if (t.length < 4) return false;
    if (/^(?:PATAKIN|NOTA|EBBO|OBRA|REZO|SUYERE|DICE|EN ESTE|DESCRIPCI|ESHU|REFRANES|EWE|IFA NI|ORUNMILA DICE|SIGNIFICADO|SINTESIS)\b/i.test(t)) return false;
    if (/^\d+\s*(?:PESOS|DIAS|VELAS|GALLOS|PALOMAS|EYELE|AKUKO|ADIE|AÑOS|MESES|BOLAS)/i.test(t)) return false;
    if (/^[A-Za-zÁÉÍÓÚÑáéíóúñ\s]{1,14}:/.test(t)) return false;
    // Must not look like a full prose sentence in a numbered refrán/dice list (exclude when preceded directly by Refranes)
    return true;
  });

  // Require sequential / ascending pataki numbering starting near 1 to avoid stray footnotes
  const patakies = [];
  for (let i = 0; i < rawMatches.length; i++) {
    const cur = rawMatches[i];
    const num = Number(cur[1]);
    if (num < 1 || num > 60) continue;

    const startPos = cur.index;
    const endPos = i + 1 < rawMatches.length ? rawMatches[i + 1].index : tail.length;
    const chunk = tail.slice(startPos, endPos);

    // Separate header title lines (sometimes wrapped across 2 lines) from body
    const lines = chunk.replace(/^\n+/, '').split('\n');
    let title = cur[2]
      .replace(/\s*\/?\s*[-=]{3,}.*$/, '')
      .replace(/\.+\s*$/, '')
      .replace(/[-=]+\s*$/, '')
      .trim();

    let bodyStartLine = 1;
    if (lines[1] && /^\/?\s*[-=]{3,}/.test(lines[1].trim())) {
      bodyStartLine = 2;
    } else if (
      lines[1] &&
      lines[1].trim().length > 0 &&
      lines[1].trim().length <= 58 &&
      !/^(?:EBBO|REZO|PATAKIN|NOTA|SUYERE|DICE|OBRA|EWE|ESHU|IFA NI)\b/i.test(lines[1].trim()) &&
      !/:/.test(lines[1].trim()) &&
      lines[0].trim().length >= 34 &&
      !/[\.\?!]$/.test(lines[0].trim())
    ) {
      const l1 = lines[1].trim().replace(/\s*\/?\s*[-=]{3,}.*$/, '').replace(/\.+\s*$/, '').trim();
      if (l1.length >= 2) {
        title = `${title} ${l1}`.replace(/\s+/g, ' ').trim();
        bodyStartLine = 2;
        if (lines[2] && /^\/?\s*[-=]{3,}/.test(lines[2].trim())) bodyStartLine = 3;
      }
    }

    const rawBody = lines.slice(bodyStartLine).join('\n');
    const cleanedBody = cleanPdfLines(
      rawBody
        .replace(/^\/?\s*[-=]{3,}\s*$/gm, '')
        .replace(/\n\s*\[?Page\s*\d+\]?\s*\n/gi, '\n')
    );

    if (cleanedBody.length < 120) continue;

    const content = cleanedBody.length > 14000 ? cleanedBody.slice(0, 14000).trim() + '\n...' : cleanedBody;
    const previewRaw = content
      .replace(/^(?:EBBO|REZO|NOTA|PATAKIN|SUYERE)\s*:[^\n]*\n?/gim, '')
      .replace(/\s+/g, ' ')
      .trim();
    const preview = previewRaw.length > 210 ? previewRaw.slice(0, 207).trim() + '…' : previewRaw;

    patakies.push({
      id: `${signo.id}-p${num}-${i}`,
      numero: num,
      title: toTitleCase(title),
      rawTitle: title,
      odu: toTitleCase(signo.nombre),
      oduId: signo.id,
      oduNumero: signo.numero,
      casa: signo.casa,
      refran: refranes[0] || '',
      preview,
      content,
    });
  }

  return patakies;
}

fs.mkdirSync(OUT_ODUS_DIR, { recursive: true });
fs.mkdirSync(path.dirname(OUT_MANIFEST), { recursive: true });

const rawJson = JSON.parse(fs.readFileSync(INPUT, 'utf8'));
const manifestSignos = [];
const allPatakisCompact = [];

for (const s of rawJson.signos) {
  const [rightKey, leftKey] = s.id.split('-');
  const rightIndex = MEYI_KEYS.indexOf(rightKey);
  const leftIndex = MEYI_KEYS.indexOf(leftKey);
  if (rightIndex < 0 || leftIndex < 0) {
    throw new Error(`Invalid id: ${s.id}`);
  }

  const refranes = extractRefranes(s.texto);
  const rezo = extractRezo(s.texto);
  const suyere = extractSuyere(s.texto);
  const nace = extractNace(s.texto);
  const patakies = extractPatakies(s, refranes);
  const patronCanonico = formatBinaryCanonical(rightIndex, leftIndex);
  const cleanedText = cleanPdfLines(s.texto);

  // Per-Odu complete JSON (loaded on demand in OduReader)
  const oduPayload = {
    numero: s.numero,
    id: s.id,
    casa: s.casa,
    nombre: s.nombre,
    subtitulo: s.subtitulo || '',
    patronBinario: patronCanonico,
    patronBinarioOrigen: s.patronBinario,
    esMeyi: Boolean(s.esMeyi),
    paginas: s.paginas,
    palabras: s.palabras,
    estado: s.estado,
    fuentes: s.fuentes || [],
    rightIndex,
    leftIndex,
    rezo,
    suyere,
    nace,
    refranes,
    patakies: patakies.map(({ id, numero, title, preview, content }) => ({
      id,
      numero,
      title,
      preview,
      content,
    })),
    texto: cleanedText,
  };

  fs.writeFileSync(path.join(OUT_ODUS_DIR, `${s.id}.json`), JSON.stringify(oduPayload));

  // Add compact searchable record to patakis.json (full content loaded from /data/odus/{oduId}.json on click to keep search instant & lightweight!)
  for (const p of patakies) {
    allPatakisCompact.push({
      id: p.id,
      title: p.title,
      odu: p.odu,
      oduId: p.oduId,
      oduNumero: p.oduNumero,
      casa: p.casa,
      category: s.esMeyi ? 'Meyi' : 'Omoluo',
      refran: p.refran,
      content: p.preview,
      patakiNum: p.numero,
    });
  }

  manifestSignos.push({
    numero: s.numero,
    id: s.id,
    casa: s.casa,
    nombre: s.nombre,
    subtitulo: s.subtitulo || '',
    patronBinario: patronCanonico,
    esMeyi: Boolean(s.esMeyi),
    paginas: s.paginas,
    palabras: s.palabras,
    estado: s.estado,
    rightIndex,
    leftIndex,
    patakiCount: patakies.length,
    refranPrincipal: refranes[0] || '',
    searchHint: normalizeText(`${s.numero} ${s.id} ${s.casa} ${s.nombre} ${s.subtitulo || ''} ${refranes.slice(0, 2).join(' ')}`),
  });
}

fs.writeFileSync(OUT_PATAKIS, JSON.stringify(allPatakisCompact));

const manifestTs = `/* Generado automáticamente desde public/assets/aistudio/ifa_criollo_odu_256_5205947a.json */
export interface OfficialOduMeta {
  numero: number;
  id: string;
  casa: string;
  nombre: string;
  subtitulo: string;
  patronBinario: string;
  esMeyi: boolean;
  paginas: string;
  palabras: number;
  estado: string;
  rightIndex: number;
  leftIndex: number;
  patakiCount: number;
  refranPrincipal: string;
  searchHint: string;
}

export interface OfficialPatakiItem {
  id: string;
  title: string;
  odu: string;
  oduId: string;
  oduNumero: number;
  casa: string;
  category: string;
  refran: string;
  content: string;
  patakiNum: number;
}

export interface OfficialOduDetail {
  numero: number;
  id: string;
  casa: string;
  nombre: string;
  subtitulo: string;
  patronBinario: string;
  patronBinarioOrigen: string;
  esMeyi: boolean;
  paginas: string;
  palabras: number;
  estado: string;
  fuentes: string[];
  rightIndex: number;
  leftIndex: number;
  rezo: string;
  suyere: string;
  nace: string[];
  refranes: string[];
  patakies: {
    id: string;
    numero: number;
    title: string;
    preview: string;
    content: string;
  }[];
  texto: string;
}

export const OFFICIAL_DB_INFO = ${JSON.stringify(
  {
    proyecto: rawJson.proyecto,
    generadoEn: rawJson.generadoEn,
    documentoOrigen: rawJson.documentoOrigen,
    cobertura256: rawJson.cobertura256,
    totalSignos: rawJson.totalSignos,
    totalPatakies: allPatakisCompact.length,
  },
  null,
  2
)};

export const OFFICIAL_CASAS: string[] = ${JSON.stringify(
  Array.from(new Set(manifestSignos.map((s) => s.casa))),
  null,
  2
)};

export const OFFICIAL_ODU_MANIFEST: OfficialOduMeta[] = ${JSON.stringify(manifestSignos)};
`;

fs.writeFileSync(OUT_MANIFEST, manifestTs);

console.log('Generated 256 per-Odu files in', OUT_ODUS_DIR);
console.log('Total clean patakies extracted:', allPatakisCompact.length);
console.log('patakis.json size:', (fs.statSync(OUT_PATAKIS).size / 1024).toFixed(1), 'KB');
console.log('officialManifest.ts size:', (fs.statSync(OUT_MANIFEST).size / 1024).toFixed(1), 'KB');
const or = JSON.parse(fs.readFileSync(path.join(OUT_ODUS_DIR, 'OGBE-IROSO.json'), 'utf8'));
console.log('OGBE-IROSO check:', {
  numero: or.numero,
  nombre: or.nombre,
  casa: or.casa,
  paginas: or.paginas,
  palabras: or.palabras,
  refranes: or.refranes.length,
  patakies: or.patakies.map((p) => `${p.numero}. ${p.title}`),
});
