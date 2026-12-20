import { useEffect, useState } from 'react';
import { Check, ShieldCheck, X } from 'lucide-react';
import {
  collection,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore';
import { useAuth } from '../context/AuthContext';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { MembershipOrder, MembershipTier, UserProfile } from '../types';

export function AdminPanel() {
  const { isAdmin } = useAuth();
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [orders, setOrders] = useState<MembershipOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusMsg, setStatusMsg] = useState('');

  const loadAdminData = async () => {
    setLoading(true);
    try {
      const [uSnap, oSnap] = await Promise.all([
        getDocs(query(collection(db, 'users'), limit(50))),
        getDocs(query(collection(db, 'membership_orders'), orderBy('createdAt', 'desc'), limit(40))),
      ]);
      setUsers(
        uSnap.docs.map((d) => {
          const data = d.data();
          return {
            uid: String(data.uid ?? d.id),
            email: String(data.email ?? ''),
            displayName: String(data.displayName ?? ''),
            role: data.role as UserProfile['role'],
            ifaName: String(data.ifaName ?? ''),
            ifaSign: String(data.ifaSign ?? ''),
            yearsInIfa: Number(data.yearsInIfa ?? 0),
            photoUrl: String(data.photoUrl ?? ''),
            membershipTier: (data.membershipTier as MembershipTier) ?? 'free',
            isInitiated: Boolean(data.isInitiated),
            consultationPrice: Number(data.consultationPrice ?? 0),
            suspended: Boolean(data.suspended),
            termsAccepted: Boolean(data.termsAccepted),
          };
        })
      );
      setOrders(
        oSnap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            userId: String(data.userId ?? ''),
            planId: data.planId as MembershipTier,
            amountUsd: Number(data.amountUsd ?? 0),
            paymentMethod: data.paymentMethod as MembershipOrder['paymentMethod'],
            status: data.status as MembershipOrder['status'],
            referenceNote: String(data.referenceNote ?? ''),
            finalSalesAccepted: Boolean(data.finalSalesAccepted),
          };
        })
      );
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, 'users/membership_orders');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!isAdmin) return;
    void loadAdminData().catch(() => setLoading(false));
  }, [isAdmin]);

  if (!isAdmin) {
    return (
      <div className="max-w-xl mx-auto px-4 py-12">
        <div className="glass-card p-8 text-center text-sm text-muted">
          Área restringida exclusivamente al administrador de Ifá Reo Adashe.
        </div>
      </div>
    );
  }

  const handleToggleSuspend = async (u: UserProfile) => {
    try {
      await updateDoc(doc(db, 'users', u.uid), {
        suspended: !u.suspended,
        updatedAt: serverTimestamp(),
      });
      setStatusMsg(`Usuario ${u.displayName} ${!u.suspended ? 'suspendido' : 'reactivado'}.`);
      await loadAdminData();
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `users/${u.uid}`);
    }
  };

  const handleOrderDecision = async (order: MembershipOrder, decision: 'approved' | 'rejected') => {
    try {
      await updateDoc(doc(db, 'membership_orders', order.id), {
        status: decision,
        updatedAt: serverTimestamp(),
      });
      if (decision === 'approved') {
        await updateDoc(doc(db, 'users', order.userId), {
          membershipTier: order.planId,
          updatedAt: serverTimestamp(),
        });
      }
      setStatusMsg(`Solicitud ${decision === 'approved' ? 'aprobada y plan activado' : 'rechazada'}.`);
      await loadAdminData();
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `membership_orders/${order.id}`);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 pb-16 space-y-6">
      <div className="flex items-center gap-2.5">
        <ShieldCheck className="w-6 h-6 text-[#2E7D32] dark:text-[#FFD84D]" />
        <h1 className="font-serif text-[28px] font-semibold text-ink">
          Panel de Administración y Moderación
        </h1>
      </div>

      {statusMsg ? (
        <div className="glass-card p-3.5 text-xs font-semibold text-[#2E7D32] dark:text-[#49D17A]">
          {statusMsg}
        </div>
      ) : null}

      {loading ? (
        <p className="text-sm text-muted">Cargando registros…</p>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Solicitudes de membresía */}
          <section className="glass-card p-5 space-y-3">
            <h2 className="font-serif text-xl font-semibold text-ink">
              Solicitudes de membresía ({orders.length})
            </h2>
            {orders.length === 0 ? (
              <p className="text-xs text-muted">No hay solicitudes pendientes.</p>
            ) : (
              <div className="space-y-3">
                {orders.map((order) => (
                  <div
                    key={order.id}
                    className="p-3.5 rounded-2xl border border-line bg-surface space-y-2 text-xs"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-ink">
                        {order.planId === 'lifetime' ? 'Vitalicia' : 'Estudio Pro'} — $
                        {order.amountUsd.toFixed(2)} ({order.paymentMethod})
                      </span>
                      <span className="font-semibold text-[#1A6F5D] dark:text-[#FFD84D]">
                        {order.status}
                      </span>
                    </div>
                    {order.referenceNote ? (
                      <p className="text-muted">Ref.: {order.referenceNote}</p>
                    ) : null}
                    {order.status === 'pending_review' ? (
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => handleOrderDecision(order, 'approved')}
                          className="px-3 py-1.5 rounded-xl bg-[#2E7D32] text-white font-semibold inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Check className="w-3.5 h-3.5" /> Aprobar
                        </button>
                        <button
                          type="button"
                          onClick={() => handleOrderDecision(order, 'rejected')}
                          className="px-3 py-1.5 rounded-xl bg-red-500/15 text-red-700 dark:text-red-300 font-semibold inline-flex items-center gap-1 cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" /> Rechazar
                        </button>
                      </div>
                    ) : null}
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Usuarios registrados */}
          <section className="glass-card p-5 space-y-3">
            <h2 className="font-serif text-xl font-semibold text-ink">
              Usuarios registrados ({users.length})
            </h2>
            <div className="divide-y divide-line max-h-[60dvh] overflow-y-auto">
              {users.map((u) => (
                <div
                  key={u.uid}
                  className="py-3 flex flex-wrap items-center justify-between gap-2 text-xs"
                >
                  <div>
                    <p className="font-semibold text-ink">
                      {u.displayName}{' '}
                      <span className="text-muted font-normal">({u.membershipTier})</span>
                    </p>
                    <p className="text-muted">{u.email}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleToggleSuspend(u)}
                    className={`px-3 py-1.5 rounded-xl font-semibold cursor-pointer ${
                      u.suspended
                        ? 'bg-[#2E7D32] text-white'
                        : 'bg-red-500/15 text-red-700 dark:text-red-300'
                    }`}
                  >
                    {u.suspended ? 'Reactivar' : 'Suspender'}
                  </button>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
