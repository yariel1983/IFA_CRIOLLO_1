import { GoogleAuthProvider, onAuthStateChanged, signInWithPopup, User } from 'firebase/auth';
import { auth } from './firebase';

export const WORKSPACE_SCOPES = [
  'https://www.googleapis.com/auth/drive.readonly',
  'https://www.googleapis.com/auth/documents.readonly',
] as const;

const workspaceProvider = new GoogleAuthProvider();
for (const scope of WORKSPACE_SCOPES) {
  workspaceProvider.addScope(scope);
}
workspaceProvider.setCustomParameters({ prompt: 'select_account' });

// Caché estrictamente en memoria (nunca localStorage ni sessionStorage)
let cachedWorkspaceToken: string | null = null;
let isConnecting = false;
let authListenerInitialized = false;

function ensureAuthListener() {
  if (authListenerInitialized) return;
  authListenerInitialized = true;
  onAuthStateChanged(auth, (user) => {
    if (!user && !isConnecting) {
      cachedWorkspaceToken = null;
    }
  });
}

export function getWorkspaceAccessToken(): string | null {
  ensureAuthListener();
  return cachedWorkspaceToken;
}

export function clearWorkspaceAccessToken(): void {
  cachedWorkspaceToken = null;
}

export async function connectGoogleWorkspace(): Promise<{
  user: User;
  accessToken: string;
}> {
  ensureAuthListener();
  isConnecting = true;
  try {
    const result = await signInWithPopup(auth, workspaceProvider);
    const credential = GoogleAuthProvider.credentialFromResult(result);
    if (!credential?.accessToken) {
      throw new Error('No se obtuvo un token de acceso válido para Google Drive y Docs.');
    }
    cachedWorkspaceToken = credential.accessToken;
    return { user: result.user, accessToken: credential.accessToken };
  } finally {
    isConnecting = false;
  }
}

export interface DriveFileItem {
  id: string;
  name: string;
  mimeType: string;
  modifiedTime?: string;
  size?: string;
  webViewLink?: string;
}

function escapeDriveQueryValue(raw: string): string {
  return raw.replace(/\\/g, '\\\\').replace(/'/g, "\\'").trim();
}

export class WorkspaceUnauthorizedError extends Error {
  constructor() {
    super('La sesión de Google Drive expiró. Vuelve a conectar tu cuenta.');
    this.name = 'WorkspaceUnauthorizedError';
  }
}

export async function listDriveDocuments(
  accessToken: string,
  searchTerm: string
): Promise<DriveFileItem[]> {
  const filters = [
    'trashed = false',
    "(mimeType = 'application/vnd.google-apps.document' or mimeType = 'text/plain' or mimeType = 'text/markdown' or mimeType = 'application/json' or mimeType = 'application/pdf')",
  ];

  const escaped = escapeDriveQueryValue(searchTerm);
  if (escaped) {
    filters.push(`name contains '${escaped}'`);
  }

  const params = new URLSearchParams({
    q: filters.join(' and '),
    pageSize: '25',
    orderBy: 'modifiedTime desc',
    fields: 'files(id,name,mimeType,modifiedTime,size,webViewLink)',
  });

  const res = await fetch(`https://www.googleapis.com/drive/v3/files?${params.toString()}`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });

  if (res.status === 401) {
    clearWorkspaceAccessToken();
    throw new WorkspaceUnauthorizedError();
  }
  if (!res.ok) {
    throw new Error(`Google Drive respondió con error (${res.status}).`);
  }

  const data = (await res.json()) as { files?: DriveFileItem[] };
  return Array.isArray(data.files) ? data.files : [];
}

interface DocsParagraphElement {
  textRun?: { content?: string };
}

interface DocsStructuralElement {
  paragraph?: {
    elements?: DocsParagraphElement[];
    paragraphStyle?: { namedStyleType?: string };
  };
  table?: {
    tableRows?: {
      tableCells?: {
        content?: DocsStructuralElement[];
      }[];
    }[];
  };
}

function extractDocsText(elements: DocsStructuralElement[] = []): string {
  const parts: string[] = [];

  for (const el of elements) {
    if (el.paragraph?.elements) {
      const line = el.paragraph.elements.map((pe) => pe.textRun?.content ?? '').join('');
      if (line.trim().length > 0) {
        const styleType = el.paragraph.paragraphStyle?.namedStyleType ?? '';
        if (styleType.startsWith('HEADING_')) {
          parts.push(`## ${line.trim()}`);
        } else {
          parts.push(line.replace(/\n$/, ''));
        }
      }
    } else if (el.table?.tableRows) {
      for (const row of el.table.tableRows) {
        const rowText = (row.tableCells ?? [])
          .map((cell) => extractDocsText(cell.content ?? []).replace(/\n+/g, ' ').trim())
          .filter(Boolean)
          .join(' | ');
        if (rowText) parts.push(rowText);
      }
    }
  }

  return parts.join('\n\n').trim();
}

export async function readDriveFileText(
  accessToken: string,
  file: DriveFileItem
): Promise<{ text: string; readable: boolean }> {
  if (file.mimeType === 'application/vnd.google-apps.document') {
    const res = await fetch(
      `https://docs.googleapis.com/v1/documents/${encodeURIComponent(file.id)}`,
      { headers: { Authorization: `Bearer ${accessToken}` } }
    );
    if (res.status === 401) {
      clearWorkspaceAccessToken();
      throw new WorkspaceUnauthorizedError();
    }
    if (!res.ok) {
      throw new Error(`Google Docs respondió con error (${res.status}).`);
    }
    const docData = (await res.json()) as {
      body?: { content?: DocsStructuralElement[] };
    };
    const text = extractDocsText(docData.body?.content ?? []);
    return { text, readable: true };
  }

  if (
    file.mimeType === 'text/plain' ||
    file.mimeType === 'text/markdown' ||
    file.mimeType === 'application/json'
  ) {
    const res = await fetch(
      `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(file.id)}?alt=media`,
      { headers: { Authorization: `Bearer ${accessToken}` } }
    );
    if (res.status === 401) {
      clearWorkspaceAccessToken();
      throw new WorkspaceUnauthorizedError();
    }
    if (!res.ok) {
      throw new Error(`No se pudo descargar el texto de Drive (${res.status}).`);
    }
    const text = (await res.text()).slice(0, 250_000);
    return { text, readable: true };
  }

  return {
    text: 'Este archivo está en formato PDF o binario. Puedes abrirlo directamente en Google Drive con el enlace superior o pegarlo en la Biblioteca si deseas leerlo aquí.',
    readable: false,
  };
}
