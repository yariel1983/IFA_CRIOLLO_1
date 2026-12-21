/**
 * Verdadero únicamente en la vista previa privada de desarrollo de AI Studio (`ais-dev-*`),
 * protegida por la sesión de Google del propietario del proyecto.
 *
 * En enlaces compartidos (`ais-pre-*`) o dominios públicos siempre devuelve `false`
 * para mantener bloqueado el acceso sin registro.
 */
export function isOwnerDevPreview(): boolean {
  if (typeof window === 'undefined') return false;
  return window.location.hostname.startsWith('ais-dev-');
}
