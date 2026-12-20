import { Shield } from 'lucide-react';

export function LegalTermsView() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-6 pb-16">
      <div className="glass-card p-6 sm:p-8 space-y-6 text-sm leading-relaxed text-ink/92">
        <div className="flex items-start gap-3 pb-4 border-b border-line">
          <Shield className="w-6 h-6 text-[#2E7D32] dark:text-[#FFD84D] shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-semibold text-[#1A6F5D] dark:text-[#FFD84D] uppercase tracking-wide">
              Vigencia: 2026 · Todos los derechos reservados / All rights reserved
            </p>
            <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-ink mt-1">
              Términos, Privacidad y Cláusulas Legales — Ifá Reo Adashe
            </h1>
          </div>
        </div>

        <section className="space-y-1.5">
          <h2 className="font-serif text-lg font-semibold text-ink">
            1. Propiedad intelectual y exclusividad
          </h2>
          <p>
            El creador y desarrollador es el único propietario de <strong>Ifá Reo Adashe</strong>{' '}
            (anteriormente Ifá Criollo). Queda terminantemente prohibida su copia, imitación,
            reproducción total o parcial o plagio bajo cualquier modalidad, tanto en Estados Unidos
            como en el extranjero. El contenido no puede compartirse ni distribuirse sin
            autorización expresa.
          </p>
        </section>

        <section className="space-y-1.5">
          <h2 className="font-serif text-lg font-semibold text-ink">
            2. Prohibición de distribución de APK y uso por dispositivo
          </h2>
          <p>
            Se prohíbe estrictamente la copia, distribución o regalo del archivo APK. La descarga y
            el uso son exclusivos para el dispositivo del comprador; no se permiten descargas en
            otros dispositivos.
          </p>
        </section>

        <section className="space-y-1.5">
          <h2 className="font-serif text-lg font-semibold text-ink">
            3. Seguridad de cuenta y exención de responsabilidad
          </h2>
          <p>
            El usuario es el único responsable de la seguridad de su cuenta y contraseña; queda
            prohibido compartir credenciales. El desarrollador y la plataforma no asumen
            responsabilidad por hackeos, contraseñas compartidas, pérdida de documentos ni daños
            directos, indirectos, incidentales o consecuentes derivados del uso o interpretación de
            los contenidos, ni por fallos en dispositivos de los usuarios.
          </p>
        </section>

        <section className="space-y-1.5">
          <h2 className="font-serif text-lg font-semibold text-ink">
            4. Compatibilidad y política de ventas finales
          </h2>
          <p>
            Los usuarios son responsables de contar con dispositivos compatibles.{' '}
            <strong>Todas las ventas son finales:</strong> no se aceptan devoluciones ni reembolsos
            por incompatibilidad del dispositivo o cambio de opinión.
          </p>
        </section>

        <section className="space-y-1.5">
          <h2 className="font-serif text-lg font-semibold text-ink">
            5. Normas de convivencia y moderación
          </h2>
          <p>
            Se prohíbe estrictamente el lenguaje ofensivo, groserías, insultos o discusiones
            hostiles en la comunidad y sección Q&amp;A. El administrador puede suspender o bloquear de
            forma inmediata y sin previo aviso a cualquier usuario que incumpla estos términos.
          </p>
        </section>

        <section className="space-y-1.5">
          <h2 className="font-serif text-lg font-semibold text-ink">
            6. Jurisdicción y resolución de disputas
          </h2>
          <p>
            Aplican las leyes del Estado de Florida y de Estados Unidos. Cualquier controversia se
            resolverá mediante mediación y arbitraje vinculante bajo las leyes del Estado de
            Florida, renunciando a cualquier otro fuero o jurisdicción.
          </p>
        </section>

        <section className="space-y-1.5">
          <h2 className="font-serif text-lg font-semibold text-ink">
            7. Notificación de derechos de autor (DMCA)
          </h2>
          <p>
            Los titulares de derechos de autor pueden enviar una notificación formal al
            administrador incluyendo: (a) identificación clara de la obra protegida, (b) ubicación
            exacta del contenido dentro de la app, (c) datos de contacto (nombre, correo y
            teléfono), (d) declaración jurada de uso no autorizado y (e) firma física o electrónica.
            Tras verificar una notificación válida, el contenido se retirará o bloqueará de manera
            expedita.
          </p>
        </section>

        <p className="text-xs text-muted pt-4 border-t border-line">
          © 2026 Ifá Reo Adashe. Todos los derechos reservados / All rights reserved.
        </p>
      </div>
    </div>
  );
}
