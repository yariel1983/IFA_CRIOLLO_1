import { useEffect, useState } from 'react';
import { MessageSquare, Send, Star, Trash2, Users } from 'lucide-react';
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
  where,
} from 'firebase/firestore';
import { getIfaRank, useAuth } from '../context/AuthContext';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { CommunityPost, CommunityReply, PublicProfile } from '../types';

interface CommunityHubProps {
  onRequireLogin: () => void;
}

export function CommunityHub({ onRequireLogin }: CommunityHubProps) {
  const { user, profile, isAdmin } = useAuth();
  const [subTab, setSubTab] = useState<'qa' | 'directorio'>('qa');

  // Q&A state
  const [posts, setPosts] = useState<CommunityPost[]>([]);
  const [loadingPosts, setLoadingPosts] = useState(true);
  const [kind, setKind] = useState<CommunityPost['kind']>('pregunta');
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [oduTag, setOduTag] = useState('');
  const [posting, setPosting] = useState(false);
  const [error, setError] = useState('');

  // Replies
  const [openPostId, setOpenPostId] = useState<string | null>(null);
  const [repliesByPost, setRepliesByPost] = useState<Record<string, CommunityReply[]>>({});
  const [replyDraft, setReplyDraft] = useState('');
  const [sendingReply, setSendingReply] = useState(false);

  // Directory
  const [directory, setDirectory] = useState<PublicProfile[]>([]);
  const [loadingDir, setLoadingDir] = useState(false);

  const loadPosts = async () => {
    setLoadingPosts(true);
    try {
      const q = query(
        collection(db, 'community_posts'),
        where('status', '==', 'active'),
        orderBy('createdAt', 'desc'),
        limit(30)
      );
      const snap = await getDocs(q);
      setPosts(
        snap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            authorId: String(data.authorId ?? ''),
            authorName: String(data.authorName ?? ''),
            authorIfaSign: String(data.authorIfaSign ?? ''),
            authorRole: String(data.authorRole ?? ''),
            kind: (data.kind as CommunityPost['kind']) ?? 'pregunta',
            title: String(data.title ?? ''),
            body: String(data.body ?? ''),
            oduTag: String(data.oduTag ?? ''),
            status: (data.status as CommunityPost['status']) ?? 'active',
            createdAt: data.createdAt?.toDate?.()?.toISOString?.() ?? '',
          };
        })
      );
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, 'community_posts');
    } finally {
      setLoadingPosts(false);
    }
  };

  const loadDirectory = async () => {
    setLoadingDir(true);
    try {
      const q = query(
        collection(db, 'public_profiles'),
        where('isPublic', '==', true),
        limit(50)
      );
      const snap = await getDocs(q);
      setDirectory(
        snap.docs.map((d) => {
          const data = d.data();
          return {
            uid: String(data.uid ?? d.id),
            displayName: String(data.displayName ?? ''),
            role: data.role as PublicProfile['role'],
            ifaName: String(data.ifaName ?? ''),
            ifaSign: String(data.ifaSign ?? ''),
            yearsInIfa: Number(data.yearsInIfa ?? 0),
            consultationPrice: Number(data.consultationPrice ?? 0),
            bio: String(data.bio ?? ''),
            photoUrl: String(data.photoUrl ?? ''),
            isInitiated: Boolean(data.isInitiated),
            isPublic: Boolean(data.isPublic),
          };
        })
      );
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, 'public_profiles');
    } finally {
      setLoadingDir(false);
    }
  };

  useEffect(() => {
    void loadPosts().catch(() => setLoadingPosts(false));
  }, []);

  useEffect(() => {
    if (subTab === 'directorio') {
      void loadDirectory().catch(() => setLoadingDir(false));
    }
  }, [subTab]);

  const loadReplies = async (postId: string) => {
    try {
      const q = query(
        collection(db, 'community_posts', postId, 'replies'),
        where('postId', '==', postId),
        orderBy('createdAt', 'asc'),
        limit(40)
      );
      const snap = await getDocs(q);
      setRepliesByPost((prev) => ({
        ...prev,
        [postId]: snap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            postId: String(data.postId ?? postId),
            authorId: String(data.authorId ?? ''),
            authorName: String(data.authorName ?? ''),
            authorIfaSign: String(data.authorIfaSign ?? ''),
            body: String(data.body ?? ''),
            createdAt: data.createdAt?.toDate?.()?.toISOString?.() ?? '',
          };
        }),
      }));
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, `community_posts/${postId}/replies`);
    }
  };

  const handleTogglePost = (postId: string) => {
    if (openPostId === postId) {
      setOpenPostId(null);
      return;
    }
    setOpenPostId(postId);
    setReplyDraft('');
    void loadReplies(postId).catch(() => {});
  };

  const handleCreatePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !profile) {
      onRequireLogin();
      return;
    }
    setError('');
    if (title.trim().length < 3 || body.trim().length < 3) {
      setError('Escriba un título y un mensaje (mínimo 3 caracteres).');
      return;
    }
    setPosting(true);
    try {
      await addDoc(collection(db, 'community_posts'), {
        authorId: user.uid,
        authorName: profile.displayName.slice(0, 100),
        authorIfaSign: profile.ifaSign.slice(0, 80),
        authorRole: profile.role.slice(0, 40),
        kind,
        title: title.trim().slice(0, 160),
        body: body.trim().slice(0, 4000),
        oduTag: oduTag.trim().slice(0, 80),
        status: 'active',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setTitle('');
      setBody('');
      setOduTag('');
      await loadPosts();
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'community_posts');
      setError('No se pudo publicar el mensaje.');
    } finally {
      setPosting(false);
    }
  };

  const handleSendReply = async (postId: string) => {
    if (!user || !profile) {
      onRequireLogin();
      return;
    }
    if (replyDraft.trim().length < 2) return;
    setSendingReply(true);
    try {
      await addDoc(collection(db, 'community_posts', postId, 'replies'), {
        postId,
        authorId: user.uid,
        authorName: profile.displayName.slice(0, 100),
        authorIfaSign: profile.ifaSign.slice(0, 80),
        body: replyDraft.trim().slice(0, 2000),
        createdAt: serverTimestamp(),
      });
      setReplyDraft('');
      await loadReplies(postId);
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `community_posts/${postId}/replies`);
    } finally {
      setSendingReply(false);
    }
  };

  const handleDeletePost = async (postId: string) => {
    try {
      await deleteDoc(doc(db, 'community_posts', postId));
      setPosts((prev) => prev.filter((p) => p.id !== postId));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `community_posts/${postId}`);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-6 pb-16 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-[#1A6F5D] dark:text-[#FFD84D] uppercase tracking-wide">
            Comunidad · Ifá Reo Adashe
          </p>
          <h1 className="font-serif text-[28px] sm:text-[36px] font-semibold text-ink mt-1">
            Q&amp;A y Directorio de Babalawos
          </h1>
          <p className="text-sm text-muted mt-1 max-w-2xl">
            Espacio respetuoso de preguntas y respuestas entre babalawos y estudiantes, y directorio
            público de consultores registrados con sus tarifas de consulta.
          </p>
        </div>

        <div className="inline-flex p-1 rounded-2xl bg-recessed/70 border border-line">
          <button
            type="button"
            onClick={() => setSubTab('qa')}
            className={`min-h-[38px] px-4 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
              subTab === 'qa' ? 'bg-[#2E7D32] text-[#FFD84D]' : 'text-ink'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Preguntas (Q&amp;A)</span>
          </button>
          <button
            type="button"
            onClick={() => setSubTab('directorio')}
            className={`min-h-[38px] px-4 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
              subTab === 'directorio' ? 'bg-[#2E7D32] text-[#FFD84D]' : 'text-ink'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>Directorio</span>
          </button>
        </div>
      </div>

      {subTab === 'qa' ? (
        <div className="space-y-5">
          {/* Publicar nueva pregunta */}
          <form onSubmit={handleCreatePost} className="glass-card p-5 space-y-3.5">
            <h2 className="font-serif text-lg font-semibold text-ink">
              Nueva publicación o pregunta
            </h2>
            {!user ? (
              <p className="text-xs text-muted">
                <button
                  type="button"
                  onClick={onRequireLogin}
                  className="font-semibold underline text-[#1A6F5D] dark:text-[#FFD84D] cursor-pointer"
                >
                  Inicia sesión
                </button>{' '}
                para publicar preguntas o responder a la comunidad. Se exige trato respetuoso.
              </p>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <select
                    value={kind}
                    onChange={(e) => setKind(e.target.value as CommunityPost['kind'])}
                    className="min-h-[40px] px-3 rounded-2xl border border-line bg-surface text-xs text-ink"
                  >
                    <option value="pregunta">Pregunta (Q&amp;A)</option>
                    <option value="debate">Debate / Estudio</option>
                    <option value="aporte">Aporte / Consejo</option>
                  </select>
                  <input
                    type="text"
                    value={oduTag}
                    onChange={(e) => setOduTag(e.target.value)}
                    maxLength={80}
                    placeholder="Odu relacionado (ej. Ogbe Roso)"
                    className="sm:col-span-2 min-h-[40px] px-3.5 rounded-2xl border border-line bg-surface text-xs text-ink"
                  />
                </div>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  maxLength={160}
                  placeholder="Título breve de la pregunta o tema..."
                  required
                  className="w-full min-h-[42px] px-3.5 rounded-2xl border border-line bg-surface text-sm text-ink"
                />
                <textarea
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  rows={3}
                  maxLength={4000}
                  placeholder="Desarrolle su consulta con respeto y claridad..."
                  required
                  className="w-full p-3.5 rounded-2xl border border-line bg-surface text-sm text-ink"
                />
                {error ? <p className="text-xs text-red-700 dark:text-red-300">{error}</p> : null}
                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={posting}
                    className="min-h-[40px] px-5 rounded-2xl bg-[#FFD84D] hover:bg-[#FFE600] text-[#2B4D27] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{posting ? 'Publicando…' : 'Publicar'}</span>
                  </button>
                </div>
              </>
            )}
          </form>

          {loadingPosts ? (
            <p className="text-sm text-muted text-center py-6">Cargando comunidad…</p>
          ) : posts.length === 0 ? (
            <div className="glass-card p-10 text-center text-sm text-muted">
              Aún no hay publicaciones. ¡Abra el primer tema de estudio o consulta!
            </div>
          ) : (
            <div className="space-y-4">
              {posts.map((post) => {
                const isOpen = openPostId === post.id;
                const replies = repliesByPost[post.id] ?? [];
                const canDelete = isAdmin || (user && post.authorId === user.uid);
                return (
                  <article key={post.id} className="glass-card p-5 space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-[11px] font-semibold text-[#1A6F5D] dark:text-[#FFD84D] uppercase">
                          {post.kind}
                          {post.oduTag ? ` · ${post.oduTag}` : ''}
                        </p>
                        <h3 className="font-serif text-lg font-semibold text-ink mt-0.5">
                          {post.title}
                        </h3>
                        <p className="text-[11px] text-muted mt-0.5">
                          {post.authorName}
                          {post.authorIfaSign ? ` · ${post.authorIfaSign}` : ''}
                        </p>
                      </div>
                      {canDelete ? (
                        <button
                          type="button"
                          onClick={() => handleDeletePost(post.id)}
                          aria-label="Eliminar publicación"
                          className="p-1.5 rounded-lg text-muted hover:text-red-600 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      ) : null}
                    </div>

                    <p className="text-sm text-ink/90 whitespace-pre-line leading-relaxed">
                      {post.body}
                    </p>

                    <button
                      type="button"
                      onClick={() => handleTogglePost(post.id)}
                      className="text-xs font-semibold text-[#1A6F5D] dark:text-[#FFD84D] hover:underline cursor-pointer"
                    >
                      {isOpen ? 'Ocultar respuestas' : 'Ver / responder'}
                    </button>

                    {isOpen ? (
                      <div className="pt-3 border-t border-line space-y-3">
                        {replies.map((r) => (
                          <div
                            key={r.id}
                            className="p-3 rounded-2xl bg-surface/80 border border-line text-xs space-y-1"
                          >
                            <p className="font-semibold text-ink">
                              {r.authorName}
                              {r.authorIfaSign ? ` · ${r.authorIfaSign}` : ''}
                            </p>
                            <p className="text-ink/90 whitespace-pre-line">{r.body}</p>
                          </div>
                        ))}

                        {user ? (
                          <div className="flex gap-2">
                            <input
                              type="text"
                              value={replyDraft}
                              onChange={(e) => setReplyDraft(e.target.value)}
                              maxLength={2000}
                              placeholder="Escribir una respuesta..."
                              className="flex-1 min-h-[40px] px-3.5 rounded-2xl border border-line bg-surface text-xs text-ink"
                            />
                            <button
                              type="button"
                              disabled={sendingReply}
                              onClick={() => handleSendReply(post.id)}
                              className="min-h-[40px] px-4 rounded-2xl bg-[#2E7D32] hover:bg-[#1A6F5D] text-white text-xs font-semibold cursor-pointer"
                            >
                              Enviar
                            </button>
                          </div>
                        ) : null}
                      </div>
                    ) : null}
                  </article>
                );
              })}
            </div>
          )}
        </div>
      ) : (
        /* Directorio público de Babalawos y Consultores */
        <div>
          {loadingDir ? (
            <p className="text-sm text-muted text-center py-6">Cargando directorio…</p>
          ) : directory.length === 0 ? (
            <div className="glass-card p-10 text-center text-sm text-muted">
              Aún no hay babalawos visibles en el directorio. Puede activar su perfil público desde{' '}
              <strong>Mi Perfil</strong>.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {directory.map((person) => {
                const rank = getIfaRank(person.yearsInIfa);
                return (
                  <div key={person.uid} className="glass-card p-5 space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-serif text-lg font-semibold text-ink">
                          {person.displayName}
                        </h3>
                        <p className="text-xs text-[#1A6F5D] dark:text-[#FFD84D] font-medium">
                          {person.ifaName || person.role}
                          {person.ifaSign ? ` · ${person.ifaSign}` : ''}
                        </p>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-[#FFD84D] text-[#2B4D27] text-xs font-bold tabular-nums">
                        {person.consultationPrice > 0
                          ? `$${person.consultationPrice}`
                          : 'Consultar'}
                      </span>
                    </div>

                    <div className="flex items-center gap-0.5 text-[#B8860B] dark:text-[#FFD84D]">
                      {Array.from({ length: rank.stars }).map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                      ))}
                      <span className="ml-1.5 text-[11px] text-muted">
                        {person.yearsInIfa} años · {rank.label}
                      </span>
                    </div>

                    {person.bio ? (
                      <p className="text-xs text-ink/85 leading-relaxed">{person.bio}</p>
                    ) : null}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
