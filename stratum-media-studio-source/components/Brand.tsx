export function Mark({ className = '' }: { className?: string }) {
  return <svg className={className} width="38" height="32" viewBox="0 0 42 34" fill="currentColor" aria-hidden="true"><path d="M2 28 28 2h12L14 28H2Zm10 5L34 11h8L20 33h-8Z" /></svg>;
}
export default function Brand() { return <span className="brand"><Mark /><span>STRATUM <span className="brand-light">MEDIA</span></span></span>; }
