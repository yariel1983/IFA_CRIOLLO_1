import { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Edit3,
  FileAudio,
  FileImage,
  FileText,
  Lock,
  Search,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import { getDownloadURL, ref, uploadBytesResumable } from 'firebase/storage';
import { useAuth } from '../context/AuthContext';
import { db, handleFirestoreError, OperationType, storage } from '../lib/firebase';
import { MaterialCategory, MaterialItem } from '../types';
import { OFFICIAL_ODU_MANIFEST } from '../utils/officialDb';
import { AudioReadButton } from './AudioReadButton';

interface MaterialUploaderProps {
  onRequireLogin: () => void;
  onOpenMemberships: () => void;
  onUploadComplete?: (item: MaterialItem) => void;
}

const CATEGORIES: MaterialCategory[] = [
  'Libro de Ifá',
  'Tratado de Ifá',
  'Tratado de Orisha',
  'Mate de Odu',
  'Patakí',
  'Suyere',
  'Rezo',
  'Refrán',
  'Ebbó',
  'Documento PDF',
  'Audio',
  'Imagen',
  'Otro',
];

const MAX_SIZE_MB = 25;
const MAX_SIZE_BYTES = MAX_SIZE_MB * 1024 * 1024;
const ALLOWED_EXT = /\.(pdf|doc|docx|txt|md|png|jpg|jpeg|webp|mp3|m4a|wav)$/i;

function formatBytes(bytes: number): string {
  if (bytes <= 0) return '0 KB';
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function categoryIcon(cat: MaterialCategory) {
  if (cat === 'Audio') return <FileAudio className="w-4 h-4" />;
  if (cat === 'Imagen') return <FileImage className="w-4 h-4" />;
  if (cat === 'Libro de Ifá' || cat === 'Tratado de Ifá' || cat === 'Tratado de Orisha' || cat === 'Mate de Odu') {
    return <BookOpen className="w-4 h-4" />;
  }
  return <FileText className="w-4 h-4" />;
}

export function MaterialUploader({
  onRequireLogin,
  onOpenMemberships,
  onUploadComplete,
}: MaterialUploaderProps) {
  const { user, profile, isAdmin, hasProAccess } = useAuth();
  const [items, setItems] = useState<MaterialItem[]>([]);
  const [loadingList, setLoadingList] = useState(true);
  const [filterCat, setFilterCat] = useState<'Todos' | MaterialCategory>('Todos');
  const [searchTerm, setSearchTerm] = useState('');

  // Form state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<MaterialCategory>('Libro de Ifá');
  const [oduSign, setOduSign] = useState('General / Todos');
  const [description, setDescription] = useState('');
  const [tagsRaw, setTagsRaw] = useState('');
  const [inlineText, setInlineText] = useState('');
  const [visibility, setVisibility] = useState<'public' | 'initiated' | 'private'>('public');

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [readingItem, setReadingItem] = useState<MaterialItem | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);

  const loadMaterials = async () => {
    setLoadingList(true);
    try {
      const colRef = collection(db, 'materials');
      const map = new Map<string, MaterialItem>();

      const pubQ = query(
        colRef,
        where('visibility', '==', 'public'),
        orderBy('createdAt', 'desc'),
        limit(40)
      );
      const pubSnap = await getDocs(pubQ);
      pubSnap.docs.forEach((d) => {
        const data = d.data();
        map.set(d.id, {
          id: d.id,
          ownerId: String(data.ownerId ?? ''),
          authorName: String(data.authorName ?? ''),
          title: String(data.title ?? ''),
          category: (data.category as MaterialCategory) ?? 'Otro',
          oduSign: String(data.oduSign ?? 'General / Todos'),
          description: String(data.description ?? ''),
          tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
          fileName: String(data.fileName ?? ''),
          fileSize: Number(data.fileSize ?? 0),
          fileType: String(data.fileType ?? ''),
          storageUrl: String(data.storageUrl ?? ''),
          inlineText: String(data.inlineText ?? ''),
          visibility: (data.visibility as MaterialItem['visibility']) ?? 'public',
          createdAt: data.createdAt?.toDate?.()?.toISOString?.() ?? '',
        });
      });

      if (user) {
        const ownQ = query(
          colRef,
          where('ownerId', '==', user.uid),
          orderBy('createdAt', 'desc'),
          limit(40)
        );
        const ownSnap = await getDocs(ownQ);
        ownSnap.docs.forEach((d) => {
          const data = d.data();
          map.set(d.id, {
            id: d.id,
            ownerId: String(data.ownerId ?? ''),
            authorName: String(data.authorName ?? ''),
            title: String(data.title ?? ''),
            category: (data.category as MaterialCategory) ?? 'Otro',
            oduSign: String(data.oduSign ?? 'General / Todos'),
            description: String(data.description ?? ''),
            tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
            fileName: String(data.fileName ?? ''),
            fileSize: Number(data.fileSize ?? 0),
            fileType: String(data.fileType ?? ''),
            storageUrl: String(data.storageUrl ?? ''),
            inlineText: String(data.inlineText ?? ''),
            visibility: (data.visibility as MaterialItem['visibility']) ?? 'public',
            createdAt: data.createdAt?.toDate?.()?.toISOString?.() ?? '',
          });
        });

        const initQ = query(
          colRef,
          where('visibility', '==', 'initiated'),
          orderBy('createdAt', 'desc'),
          limit(40)
        );
        const initSnap = await getDocs(initQ);
        initSnap.docs.forEach((d) => {
          const data = d.data();
          map.set(d.id, {
            id: d.id,
            ownerId: String(data.ownerId ?? ''),
            authorName: String(data.authorName ?? ''),
            title: String(data.title ?? ''),
            category: (data.category as MaterialCategory) ?? 'Otro',
            oduSign: String(data.oduSign ?? 'General / Todos'),
            description: String(data.description ?? ''),
            tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
            fileName: String(data.fileName ?? ''),
            fileSize: Number(data.fileSize ?? 0),
            fileType: String(data.fileType ?? ''),
            storageUrl: String(data.storageUrl ?? ''),
            inlineText: String(data.inlineText ?? ''),
            visibility: (data.visibility as MaterialItem['visibility']) ?? 'initiated',
            createdAt: data.createdAt?.toDate?.()?.toISOString?.() ?? '',
          });
        });
      }

      setItems(
        Array.from(map.values()).sort((a, b) =>
          (b.createdAt ?? '').localeCompare(a.createdAt ?? '')
        )
      );
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, 'materials');
    } finally {
      setLoadingList(false);
    }
  };

  useEffect(() => {
    void loadMaterials().catch(() => {
      setLoadingList(false);
    });
  }, [user?.uid]);

  const validateAndSetFile = (file: File | null) => {
    setError('');
    if (!file) return;
    if (!ALLOWED_EXT.test(file.name)) {
      setError('Formato no permitido. Use PDF, DOC, DOCX, TXT, PNG, JPG, WEBP, MP3, M4A o WAV.');
      return;
    }
    if (file.size > MAX_SIZE_BYTES) {
      setError(`El archivo supera el máximo permitido de ${MAX_SIZE_MB} MB.`);
      return;
    }
    setSelectedFile(file);
    if (!title.trim()) {
      setTitle(file.name.replace(/\.[^/.]+$/, '').replace(/[_-]+/g, ' ').slice(0, 140));
    }
    if (/\.pdf$/i.test(file.name) && category === 'Otro') setCategory('Documento PDF');
    if (/\.(mp3|m4a|wav)$/i.test(file.name)) setCategory('Audio');
    if (/\.(png|jpg|jpeg|webp)$/i.test(file.name)) setCategory('Imagen');
    if (/\.(txt|md)$/i.test(file.name) && file.size <= 100_000) {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setInlineText(reader.result.slice(0, 99000));
        }
      };
      reader.readAsText(file, 'utf-8');
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setTitle('');
    setCategory('Libro de Ifá');
    setOduSign('General / Todos');
    setDescription('');
    setTagsRaw('');
    setInlineText('');
    setVisibility('public');
    setSelectedFile(null);
    setUploadProgress(0);
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !profile) {
      onRequireLogin();
      return;
    }
    setError('');
    setNotice('');
    if (title.trim().length < 2) {
      setError('El título es obligatorio (mínimo 2 caracteres).');
      return;
    }

    const tags = tagsRaw
      .split(',')
      .map((t) => t.trim().slice(0, 40))
      .filter(Boolean)
      .slice(0, 10);

    setSubmitting(true);
    try {
      if (editingId) {
        await updateDoc(doc(db, 'materials', editingId), {
          title: title.trim().slice(0, 140),
          category,
          oduSign: oduSign.slice(0, 80),
          description: description.trim().slice(0, 1200),
          tags,
          visibility,
          inlineText: inlineText.slice(0, 100000),
          updatedAt: serverTimestamp(),
        });
        setNotice('Material actualizado correctamente.');
        resetForm();
        await loadMaterials();
        return;
      }

      let storageUrl = '';
      if (selectedFile) {
        const safeName = selectedFile.name.replace(/[^a-zA-Z0-9._-]/g, '_').slice(0, 100);
        const fileRefStorage = ref(storage, `materials/${user.uid}/${Date.now()}_${safeName}`);
        try {
          storageUrl = await new Promise<string>((resolve, reject) => {
            const task = uploadBytesResumable(fileRefStorage, selectedFile);
            task.on(
              'state_changed',
              (snap) => {
                setUploadProgress(
                  Math.round((snap.bytesTransferred / snap.totalBytes) * 100)
                );
              },
              (err) => reject(err),
              async () => {
                const url = await getDownloadURL(task.snapshot.ref);
                resolve(url);
              }
            );
          });
        } catch {
          setNotice(
            'El archivo se registró en la ficha, pero el almacenamiento en la nube aún requiere habilitar Firebase Storage en su proyecto.'
          );
          storageUrl = '';
        }
      }

      const payload = {
        ownerId: user.uid,
        authorName: profile.displayName.slice(0, 100),
        title: title.trim().slice(0, 140),
        category,
        oduSign: oduSign.slice(0, 80),
        description: description.trim().slice(0, 1200),
        tags,
        fileName: selectedFile?.name.slice(0, 180) ?? '',
        fileSize: selectedFile?.size ?? 0,
        fileType: selectedFile?.type.slice(0, 120) ?? '',
        storageUrl,
        inlineText: inlineText.slice(0, 100000),
        visibility,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };

      const created = await addDoc(collection(db, 'materials'), payload);
      const itemObj: MaterialItem = {
        id: created.id,
        ...payload,
        createdAt: new Date().toISOString(),
      };
      onUploadComplete?.(itemObj);
      if (!notice) setNotice('Material subido correctamente a la biblioteca.');
      resetForm();
      await loadMaterials();
    } catch (err) {
      handleFirestoreError(err, editingId ? OperationType.UPDATE : OperationType.CREATE, 'materials');
      setError('No se pudo guardar el material.');
    } finally {
      setSubmitting(false);
      setUploadProgress(0);
    }
  };

  const handleEdit = (item: MaterialItem) => {
    setEditingId(item.id);
    setTitle(item.title);
    setCategory(item.category);
    setOduSign(item.oduSign);
    setDescription(item.description);
    setTagsRaw(item.tags.join(', '));
    setInlineText(item.inlineText);
    setVisibility(item.visibility);
    setSelectedFile(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'materials', id));
      setItems((prev) => prev.filter((x) => x.id !== id));
      if (readingItem?.id === id) setReadingItem(null);
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `materials/${id}`);
    }
  };

  const filteredItems = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return items.filter((item) => {
      if (filterCat !== 'Todos' && item.category !== filterCat) return false;
      if (!q) return true;
      return `${item.title} ${item.category} ${item.oduSign} ${item.description} ${item.tags.join(' ')} ${item.authorName}`
        .toLowerCase()
        .includes(q);
    });
  }, [items, filterCat, searchTerm]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 pb-16 space-y-6">
      <div>
        <p className="text-xs font-semibold text-[#1A6F5D] dark:text-[#FFD84D] uppercase tracking-wide">
          Biblioteca comunitaria · Ifá Reo Adashe
        </p>
        <h1 className="font-serif text-[28px] sm:text-[36px] font-semibold text-ink leading-tight mt-1">
          Libros de Ifá, Tratados y Mates de Odu
        </h1>
        <p className="text-sm text-muted mt-1 max-w-2xl">
          Agregue y organice libros de Ifá, tratados de Ifá u Orisha, mates de Odu de Ifá, patakís,
          rezos, suyeres, ebós, audios o documentos PDF (hasta {MAX_SIZE_MB} MB por archivo).
        </p>
      </div>

      {/* Formulario protegido */}
      {!user ? (
        <div className="glass-card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Lock className="w-5 h-5 text-[#2E7D32] dark:text-[#FFD84D] shrink-0 mt-0.5" />
            <div>
              <h2 className="font-serif text-lg font-semibold text-ink">
                Inicia sesión para subir materiales
              </h2>
              <p className="text-xs text-muted mt-0.5">
                Los usuarios registrados pueden agregar libros de Ifá, tratados de Orisha y mates
                de Odu. Los usuarios no iniciados solo pueden consultar materiales públicos.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onRequireLogin}
            className="min-h-[42px] px-5 rounded-2xl bg-[#FFD84D] hover:bg-[#FFE600] text-[#2B4D27] text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
          >
            Iniciar sesión
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="glass-card p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-serif text-xl font-semibold text-ink">
              {editingId ? 'Editar material' : 'Subir Material'}
            </h2>
            {editingId ? (
              <button
                type="button"
                onClick={resetForm}
                className="text-xs font-medium text-muted hover:text-ink cursor-pointer"
              >
                Cancelar edición
              </button>
            ) : null}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            <label className="block md:col-span-2">
              <span className="block text-xs font-semibold text-ink mb-1">Título *</span>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                maxLength={140}
                required
                placeholder="Ej. Tratado de Oshún / Mate de Ogbe Roso / Libro de Ewes..."
                className="w-full min-h-[42px] px-3.5 rounded-2xl border border-line bg-surface text-sm text-ink focus:outline-none focus:ring-2 focus:ring-[#2E7D32]/40"
              />
            </label>

            <label className="block">
              <span className="block text-xs font-semibold text-ink mb-1">Categoría</span>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as MaterialCategory)}
                className="w-full min-h-[42px] px-3 rounded-2xl border border-line bg-surface text-sm text-ink focus:outline-none focus:ring-2 focus:ring-[#2E7D32]/40"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            <label className="block">
              <span className="block text-xs font-semibold text-ink mb-1">Odun / Signo asociado</span>
              <select
                value={oduSign}
                onChange={(e) => setOduSign(e.target.value)}
                className="w-full min-h-[42px] px-3 rounded-2xl border border-line bg-surface text-sm text-ink focus:outline-none focus:ring-2 focus:ring-[#2E7D32]/40"
              >
                <option value="General / Todos">General / Todos</option>
                {OFFICIAL_ODU_MANIFEST.map((m) => (
                  <option key={m.id} value={m.nombre}>
                    #{m.numero} — {m.nombre}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="block text-xs font-semibold text-ink mb-1">Etiquetas (opcional)</span>
              <input
                type="text"
                value={tagsRaw}
                onChange={(e) => setTagsRaw(e.target.value)}
                placeholder="shango, ebbo, historia..."
                className="w-full min-h-[42px] px-3.5 rounded-2xl border border-line bg-surface text-sm text-ink focus:outline-none focus:ring-2 focus:ring-[#2E7D32]/40"
              />
            </label>

            <label className="block">
              <span className="block text-xs font-semibold text-ink mb-1">Visibilidad</span>
              <select
                value={visibility}
                onChange={(e) =>
                  setVisibility(e.target.value as 'public' | 'initiated' | 'private')
                }
                className="w-full min-h-[42px] px-3 rounded-2xl border border-line bg-surface text-sm text-ink focus:outline-none focus:ring-2 focus:ring-[#2E7D32]/40"
              >
                <option value="public">Público (todos)</option>
                <option value="initiated">Solo iniciados / Pro</option>
                <option value="private">Privado (solo yo)</option>
              </select>
            </label>
          </div>

          <label className="block">
            <span className="block text-xs font-semibold text-ink mb-1">Descripción breve</span>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={2}
              maxLength={1200}
              placeholder="Resumen del libro, tratado o mate de Odu..."
              className="w-full p-3.5 rounded-2xl border border-line bg-surface text-sm text-ink focus:outline-none focus:ring-2 focus:ring-[#2E7D32]/40"
            />
          </label>

          <label className="block">
            <span className="block text-xs font-semibold text-ink mb-1">
              Texto del mate, rezo, tratado o notas (opcional, lectura en voz alta incluida)
            </span>
            <textarea
              value={inlineText}
              onChange={(e) => setInlineText(e.target.value)}
              rows={3}
              maxLength={100000}
              placeholder="Pegue aquí el texto si desea leerlo y escucharlo directamente en la app..."
              className="w-full p-3.5 rounded-2xl border border-line bg-surface text-sm text-ink focus:outline-none focus:ring-2 focus:ring-[#2E7D32]/40"
            />
          </label>

          {!editingId ? (
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragActive(true);
              }}
              onDragLeave={() => setDragActive(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragActive(false);
                validateAndSetFile(e.dataTransfer.files?.[0] ?? null);
              }}
              className={`rounded-2xl border-2 border-dashed p-5 text-center transition-colors ${
                dragActive
                  ? 'border-[#2E7D32] bg-[#49D17A]/15'
                  : 'border-line bg-surface/60'
              }`}
            >
              <input
                ref={fileRef}
                type="file"
                accept=".pdf,.doc,.docx,.txt,.md,.png,.jpg,.jpeg,.webp,.mp3,.m4a,.wav"
                onChange={(e) => validateAndSetFile(e.target.files?.[0] ?? null)}
                className="hidden"
              />
              {selectedFile ? (
                <div className="flex flex-wrap items-center justify-between gap-3 text-left">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-[#2E7D32]/15 text-[#2E7D32] dark:text-[#FFD84D] flex items-center justify-center shrink-0">
                      {categoryIcon(category)}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-ink truncate">{selectedFile.name}</p>
                      <p className="text-xs text-muted tabular-nums">
                        {formatBytes(selectedFile.size)} · {selectedFile.type || 'Archivo'}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedFile(null)}
                    className="px-3 py-1.5 rounded-xl text-xs font-medium text-red-700 dark:text-red-300 hover:bg-red-500/10 cursor-pointer"
                  >
                    Quitar
                  </button>
                </div>
              ) : (
                <div className="space-y-2">
                  <Upload className="w-6 h-6 text-[#2E7D32] dark:text-[#FFD84D] mx-auto" />
                  <p className="text-xs text-muted">
                    Arrastre su archivo aquí o{' '}
                    <button
                      type="button"
                      onClick={() => fileRef.current?.click()}
                      className="font-semibold text-[#1A6F5D] dark:text-[#FFD84D] underline cursor-pointer"
                    >
                      selecciónelo de su dispositivo
                    </button>
                  </p>
                  <p className="text-[11px] text-muted/80">
                    PDF, DOC/DOCX, TXT, PNG/JPG/WEBP, MP3/M4A/WAV · Máx. {MAX_SIZE_MB} MB
                  </p>
                </div>
              )}
            </div>
          ) : null}

          {uploadProgress > 0 && submitting ? (
            <div className="space-y-1">
              <progress
                value={uploadProgress}
                max={100}
                aria-label="Progreso de subida"
                className="block w-full h-2 rounded-full overflow-hidden appearance-none bg-recessed [&::-webkit-progress-bar]:bg-recessed [&::-webkit-progress-value]:bg-[#2E7D32] [&::-moz-progress-bar]:bg-[#2E7D32]"
              />
              <p className="text-[11px] text-muted tabular-nums">Subiendo… {uploadProgress}%</p>
            </div>
          ) : null}

          {error ? <p className="text-xs text-red-700 dark:text-red-300">{error}</p> : null}
          {notice ? (
            <p className="text-xs text-[#2E7D32] dark:text-[#49D17A] bg-[#49D17A]/15 border border-[#2E7D32]/25 rounded-xl px-3 py-2">
              {notice}
            </p>
          ) : null}

          <div className="flex flex-wrap items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={resetForm}
              className="min-h-[42px] px-4 rounded-2xl border border-line bg-surface hover:bg-recessed text-ink text-xs font-medium cursor-pointer"
            >
              Limpiar
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="min-h-[44px] px-6 rounded-2xl bg-[#FFD84D] hover:bg-[#FFE600] disabled:opacity-60 text-[#2B4D27] text-sm font-semibold cursor-pointer"
            >
              {submitting ? 'Guardando…' : editingId ? 'Guardar cambios' : 'Subir Material'}
            </button>
          </div>
        </form>
      )}

      {/* Filtros y lista de materiales */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar libros, tratados, mates de Odu o etiquetas..."
              className="w-full min-h-[42px] pl-10 pr-4 rounded-2xl border border-line bg-surface text-sm text-ink focus:outline-none focus:ring-2 focus:ring-[#2E7D32]/40"
            />
          </div>
          <select
            value={filterCat}
            onChange={(e) => setFilterCat(e.target.value as 'Todos' | MaterialCategory)}
            className="min-h-[42px] px-3.5 rounded-2xl border border-line bg-surface text-sm text-ink sm:w-[210px]"
          >
            <option value="Todos">Todas las categorías</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        {loadingList ? (
          <p className="text-sm text-muted py-6 text-center">Cargando materiales…</p>
        ) : filteredItems.length === 0 ? (
          <div className="glass-card p-10 text-center text-sm text-muted">
            Aún no hay materiales en esta categoría. ¡Suba el primer libro, tratado o mate de Odu!
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredItems.map((item) => {
              const locked =
                item.visibility === 'initiated' &&
                !hasProAccess &&
                item.ownerId !== user?.uid;
              const canManage = isAdmin || (user && item.ownerId === user.uid);
              return (
                <article
                  key={item.id}
                  className="glass-card p-5 flex flex-col justify-between gap-3"
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#2E7D32] text-[#FFD84D]">
                        {categoryIcon(item.category)}
                        {item.category}
                      </span>
                      {locked ? (
                        <Lock className="w-4 h-4 text-[#B8860B]" aria-label="Solo iniciados" />
                      ) : null}
                    </div>
                    <h3 className="font-serif text-lg font-semibold text-ink leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs text-muted">
                      Signo: {item.oduSign} · Por {item.authorName}
                    </p>
                    {item.description ? (
                      <p className="text-xs text-ink/85 line-clamp-3 leading-relaxed">
                        {item.description}
                      </p>
                    ) : null}
                  </div>

                  <div className="pt-3 border-t border-line flex items-center justify-between gap-2">
                    {locked ? (
                      <button
                        type="button"
                        onClick={onOpenMemberships}
                        className="text-xs font-semibold text-[#1A6F5D] dark:text-[#FFD84D] hover:underline cursor-pointer"
                      >
                        Requiere Membresía Pro
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setReadingItem(item)}
                        className="text-xs font-semibold text-[#1A6F5D] dark:text-[#FFD84D] hover:underline cursor-pointer"
                      >
                        Abrir material →
                      </button>
                    )}

                    {canManage ? (
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => handleEdit(item)}
                          aria-label="Editar material"
                          className="p-1.5 rounded-lg text-muted hover:text-ink hover:bg-recessed cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(item.id)}
                          aria-label="Eliminar material"
                          className="p-1.5 rounded-lg text-muted hover:text-red-600 hover:bg-red-500/10 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ) : null}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Modal de lectura de material */}
      {readingItem ? (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setReadingItem(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[88dvh] glass-card bg-[#FFF9E6] dark:bg-[#102A1B] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 bg-[#2E7D32] text-[#FFF9E6] flex items-start justify-between gap-3">
              <div>
                <p className="text-xs text-[#FFD84D]">
                  {readingItem.category} · {readingItem.oduSign}
                </p>
                <h2 className="font-serif text-xl font-semibold mt-0.5">{readingItem.title}</h2>
              </div>
              <button
                type="button"
                onClick={() => setReadingItem(null)}
                aria-label="Cerrar"
                className="p-2 rounded-xl hover:bg-white/15 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 overflow-y-auto space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs text-muted">Subido por {readingItem.authorName}</p>
                {readingItem.inlineText || readingItem.description ? (
                  <AudioReadButton
                    text={`${readingItem.title}. ${readingItem.description} ${readingItem.inlineText}`}
                  />
                ) : null}
              </div>

              {readingItem.description ? (
                <p className="text-sm text-ink leading-relaxed">{readingItem.description}</p>
              ) : null}

              {readingItem.inlineText ? (
                <div className="p-4 rounded-2xl border border-line bg-surface whitespace-pre-line text-sm leading-relaxed text-ink">
                  {readingItem.inlineText}
                </div>
              ) : null}

              {readingItem.storageUrl && readingItem.storageUrl.startsWith('https://') ? (
                <a
                  href={readingItem.storageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 min-h-[42px] px-4 rounded-2xl bg-[#FFD84D] hover:bg-[#FFE600] text-[#2B4D27] text-sm font-semibold"
                >
                  <Upload className="w-4 h-4" />
                  <span>Abrir / descargar {readingItem.fileName || 'archivo'}</span>
                </a>
              ) : readingItem.fileName ? (
                <p className="text-xs text-muted">
                  Archivo registrado: {readingItem.fileName} ({formatBytes(readingItem.fileSize)}).
                </p>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
