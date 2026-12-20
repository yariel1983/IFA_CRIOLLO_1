import { useEffect, useState } from 'react';
import { Check, CreditCard, Crown, Loader2, ShieldAlert, Sparkles } from 'lucide-react';
import {
  addDoc,
  collection,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  where,
} from 'firebase/firestore';
import { useAuth } from '../context/AuthContext';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { MembershipOrder, MembershipTier, PaymentMethod } from '../types';

interface MembershipPlansProps {
  onRequireLogin: () => void;
  onOpenLegal: () => void;
}

const PLANS: {
  id: MembershipTier;
  name: string;
  price: string;
  amount: number;
  cadence: string;
  highlight?: boolean;
  features: string[];
}[] = [
  {
    id: 'free',
    name: 'Estándar / No Iniciado',
    price: '$0',
    amount: 0,
    cadence: 'Gratis',
    features: [
      'Creación de cuenta y perfil básico',
      'Consulta limitada de signos de Ifá (Oddun)',
      'Acceso al directorio de babalawos y precios',
      'Incluye banners publicitarios discretos (Google AdMob)',
    ],
  },
  {
    id: 'pro',
    name: 'Membresía Awo / Estudio Pro',
    price: '$14.99',
    amount: 14.99,
    cadence: '/ mensual',
    highlight: true,
    features: [
      'Sin anuncios publicitarios (100% libre de anuncios)',
      'Acceso completo a Patakís, Suyeres, Rezos y Ebbós',
      'Subida de libros, tratados y mates de Odu (hasta 25 MB)',
      'Lectura en voz alta (audio de accesibilidad)',
      'Cámara botánica + enlace a Google Lens',
      'Comunidad de Babalawos (Q&A)',
    ],
  },
  {
    id: 'lifetime',
    name: 'Membresía Vitalicia',
    price: '$149.99',
    amount: 149.99,
    cadence: 'pago único',
    features: [
      'Sin anuncios publicitarios (100% libre de anuncios)',
      'Acceso ilimitado permanente a todas las funciones Pro',
      'Actualizaciones prioritarias de la biblioteca oficial',
      'Insignia de Awo Fundador en tu perfil',
      'Prioridad en la comunidad Q&A',
    ],
  },
];

export function MembershipPlans({ onRequireLogin, onOpenLegal }: MembershipPlansProps) {
  const { user, profile } = useAuth();
  const [selectedPlan, setSelectedPlan] = useState<MembershipTier | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('tarjeta');
  const [referenceNote, setReferenceNote] = useState('');
  const [finalSalesAccepted, setFinalSalesAccepted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [orders, setOrders] = useState<MembershipOrder[]>([]);

  useEffect(() => {
    if (!user) {
      setOrders([]);
      return;
    }
    let cancelled = false;
    const loadOrders = async () => {
      try {
        const q = query(
          collection(db, 'membership_orders'),
          where('userId', '==', user.uid),
          orderBy('createdAt', 'desc'),
          limit(10)
        );
        const snap = await getDocs(q);
        if (cancelled) return;
        const rows: MembershipOrder[] = snap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            userId: String(data.userId),
            planId: data.planId as MembershipTier,
            amountUsd: Number(data.amountUsd ?? 0),
            paymentMethod: data.paymentMethod as PaymentMethod,
            status: data.status as MembershipOrder['status'],
            referenceNote: String(data.referenceNote ?? ''),
            finalSalesAccepted: Boolean(data.finalSalesAccepted),
            createdAt: data.createdAt?.toDate?.()?.toISOString?.() ?? '',
          };
        });
        setOrders(rows);
      } catch (err) {
        handleFirestoreError(err, OperationType.LIST, 'membership_orders');
      }
    };
    void loadOrders().catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [user, success]);

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      onRequireLogin();
      return;
    }
    if (!selectedPlan || selectedPlan === 'free') return;
    setError('');
    setSuccess('');
    if (!finalSalesAccepted) {
      setError('Debe aceptar la política de ventas finales (sin devoluciones ni reembolsos).');
      return;
    }

    const plan = PLANS.find((p) => p.id === selectedPlan)!;
    setSubmitting(true);
    try {
      await addDoc(collection(db, 'membership_orders'), {
        userId: user.uid,
        planId: plan.id,
        amountUsd: plan.amount,
        paymentMethod,
        status: 'pending_review',
        referenceNote: referenceNote.trim().slice(0, 300),
        finalSalesAccepted: true,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setSuccess(
        `Solicitud de ${plan.name} (${plan.price}) registrada con método «${paymentMethod}». Un administrador revisará y activará su acceso.`
      );
      setReferenceNote('');
      setFinalSalesAccepted(false);
      setSelectedPlan(null);
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'membership_orders');
      setError('No se pudo registrar la solicitud de pago.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 pb-16 space-y-6">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold text-[#1A6F5D] dark:text-[#FFD84D] uppercase tracking-wide">
          Membresías y suscripciones · Ifá Reo Adashe
        </p>
        <h1 className="font-serif text-[30px] sm:text-[38px] font-semibold text-ink leading-tight mt-1">
          Planes y métodos de pago
        </h1>
        <p className="text-sm text-muted mt-1.5 leading-relaxed">
          Elija su nivel de acceso para estudiar Ifá afrocubano, subir libros, tratados y mates de
          Odu, escuchar lecturas en voz alta y participar en la comunidad de Babalawos.
        </p>
      </div>

      {/* Tarjetas de planes */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {PLANS.map((plan) => {
          const isCurrent = profile?.membershipTier === plan.id;
          return (
            <div
              key={plan.id}
              className={`glass-card p-6 flex flex-col justify-between ${
                plan.highlight ? 'ring-2 ring-[#FFD84D]' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1A6F5D] dark:text-[#FFD84D]">
                    {plan.id === 'lifetime' ? (
                      <Crown className="w-4 h-4" />
                    ) : plan.id === 'pro' ? (
                      <Sparkles className="w-4 h-4" />
                    ) : null}
                    {plan.id === 'pro' ? 'Más popular' : plan.id === 'lifetime' ? 'Awo Fundador' : 'Inicial'}
                  </span>
                  {isCurrent ? (
                    <span className="text-[10.5px] font-semibold px-2.5 py-0.5 rounded-full bg-[#2E7D32] text-[#FFD84D]">
                      Plan actual
                    </span>
                  ) : null}
                </div>

                <h2 className="font-serif text-xl font-semibold text-ink mt-3">{plan.name}</h2>
                <div className="mt-2 flex items-baseline gap-1.5">
                  <span className="font-serif text-3xl font-bold text-ink tabular-nums">
                    {plan.price}
                  </span>
                  <span className="text-xs text-muted">{plan.cadence}</span>
                </div>

                <ul className="mt-5 space-y-2.5 text-sm text-ink/90">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <Check
                        className="w-4 h-4 text-[#2E7D32] dark:text-[#49D17A] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                {plan.id === 'free' ? (
                  <button
                    type="button"
                    onClick={() => (!user ? onRequireLogin() : undefined)}
                    className="w-full min-h-[44px] rounded-2xl border border-line bg-surface text-ink text-sm font-semibold cursor-pointer hover:bg-recessed"
                  >
                    {user ? 'Activo por defecto' : 'Crear cuenta gratis'}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      if (!user) {
                        onRequireLogin();
                        return;
                      }
                      setSelectedPlan(plan.id);
                      setError('');
                      setSuccess('');
                    }}
                    className={`w-full min-h-[44px] rounded-2xl text-sm font-semibold cursor-pointer transition-colors ${
                      plan.highlight
                        ? 'bg-[#FFD84D] hover:bg-[#FFE600] text-[#2B4D27]'
                        : 'bg-[#2E7D32] hover:bg-[#1A6F5D] text-white'
                    }`}
                  >
                    Seleccionar {plan.id === 'lifetime' ? 'Vitalicia' : 'Estudio Pro'}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Formulario seguro de solicitud de pago */}
      {selectedPlan && selectedPlan !== 'free' ? (
        <form onSubmit={handleCheckout} className="glass-card p-6 space-y-4 max-w-2xl">
          <div className="flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-[#2E7D32] dark:text-[#FFD84D]" aria-hidden="true" />
            <h2 className="font-serif text-xl font-semibold text-ink">
              Método de pago —{' '}
              {PLANS.find((p) => p.id === selectedPlan)?.name} (
              {PLANS.find((p) => p.id === selectedPlan)?.price})
            </h2>
          </div>

          <div className="p-3.5 rounded-2xl bg-[#FFD84D]/20 border border-[#FFD84D]/50 text-xs text-ink flex items-start gap-2.5 leading-relaxed">
            <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-[#B8860B]" aria-hidden="true" />
            <span>
              <strong>Modo seguro (sin cargos automáticos):</strong> esta app no almacena números de
              tarjeta ni CVV. Seleccione su método preferido para registrar su solicitud y coordinar
              el enlace de pago oficial (Stripe / PayPal / Zelle / transferencia) con el
              administrador.
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {(
              [
                { id: 'tarjeta', label: 'Tarjeta (Stripe)' },
                { id: 'paypal', label: 'PayPal' },
                { id: 'zelle', label: 'Zelle' },
                { id: 'transferencia', label: 'Transferencia' },
              ] as { id: PaymentMethod; label: string }[]
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setPaymentMethod(m.id)}
                className={`min-h-[42px] px-3 rounded-2xl text-xs font-semibold border transition-colors cursor-pointer ${
                  paymentMethod === m.id
                    ? 'bg-[#2E7D32] text-[#FFD84D] border-[#2E7D32]'
                    : 'bg-surface text-ink border-line hover:bg-recessed'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          <label className="block">
            <span className="block text-xs font-semibold text-ink mb-1">
              Nota o referencia de contacto / comprobante (no escriba datos de tarjeta)
            </span>
            <input
              type="text"
              value={referenceNote}
              onChange={(e) => setReferenceNote(e.target.value)}
              maxLength={300}
              placeholder="Ej. Usuario PayPal, n.º de confirmación Zelle o correo de contacto..."
              className="w-full min-h-[42px] px-3.5 rounded-2xl border border-line bg-surface text-sm text-ink focus:outline-none focus:ring-2 focus:ring-[#2E7D32]/40"
            />
          </label>

          <label className="flex items-start gap-2.5 text-xs text-ink cursor-pointer">
            <input
              type="checkbox"
              checked={finalSalesAccepted}
              onChange={(e) => setFinalSalesAccepted(e.target.checked)}
              className="mt-0.5 accent-[#2E7D32]"
            />
            <span>
              Acepto que <strong>todas las ventas son finales</strong> (sin devoluciones ni
              reembolsos) conforme a los{' '}
              <button
                type="button"
                onClick={onOpenLegal}
                className="underline font-semibold text-[#1A6F5D] dark:text-[#FFD84D] cursor-pointer"
              >
                Términos Legales 2026
              </button>
              .
            </span>
          </label>

          {error ? <p className="text-xs text-red-700 dark:text-red-300">{error}</p> : null}

          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setSelectedPlan(null)}
              className="min-h-[42px] px-4 text-xs font-medium text-muted hover:text-ink cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="min-h-[44px] px-5 rounded-2xl bg-[#FFD84D] hover:bg-[#FFE600] disabled:opacity-60 text-[#2B4D27] text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
            >
              {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
              <span>Registrar solicitud de membresía</span>
            </button>
          </div>
        </form>
      ) : null}

      {success ? (
        <div className="glass-card p-4 text-sm text-[#2E7D32] dark:text-[#49D17A] border border-[#2E7D32]/30">
          {success}
        </div>
      ) : null}

      {/* Historial de solicitudes del usuario */}
      {orders.length > 0 ? (
        <div className="glass-card p-5 space-y-3">
          <h3 className="font-serif text-lg font-medium text-ink">Mis solicitudes recientes</h3>
          <div className="divide-y divide-line">
            {orders.map((order) => (
              <div
                key={order.id}
                className="py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs"
              >
                <div>
                  <span className="font-semibold text-ink">
                    {order.planId === 'lifetime' ? 'Vitalicia' : 'Estudio Pro'} — $
                    {order.amountUsd.toFixed(2)}
                  </span>
                  <span className="text-muted"> · Método: {order.paymentMethod}</span>
                </div>
                <span
                  className={`px-2.5 py-0.5 rounded-full font-semibold ${
                    order.status === 'approved'
                      ? 'bg-[#2E7D32] text-[#FFD84D]'
                      : order.status === 'rejected'
                        ? 'bg-red-500/15 text-red-700 dark:text-red-300'
                        : 'bg-[#FFD84D]/35 text-[#2B4D27]'
                  }`}
                >
                  {order.status === 'approved'
                    ? 'Aprobada'
                    : order.status === 'rejected'
                      ? 'Rechazada'
                      : 'En revisión'}
                </span>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
