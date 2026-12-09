type P = { className?: string; size?: number };

const base = (size = 22) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  "aria-hidden": true as const,
});

export function Traslado({ size }: P) {
  return (
    <svg {...base(size)} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 16V8a2 2 0 0 1 2-2h11l5 5v5h-2" />
      <path d="M16 6v5h5" />
      <circle cx="7" cy="17" r="2" />
      <circle cx="17" cy="17" r="2" />
      <path d="M9 17h6" />
    </svg>
  );
}

export function Cochera({ size }: P) {
  return (
    <svg {...base(size)} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 17h14l-1.5-6.5A2 2 0 0 0 15.6 9H8.4a2 2 0 0 0-1.9 1.5z" />
      <circle cx="7.5" cy="17.5" r="1.5" />
      <circle cx="16.5" cy="17.5" r="1.5" />
    </svg>
  );
}

export function Desayuno({ size }: P) {
  return (
    <svg {...base(size)} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <path d="M4 11h13v3a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z" />
      <path d="M17 12h1.5a2.5 2.5 0 0 1 0 5H16" />
    </svg>
  );
}

export function Wifi({ size }: P) {
  return (
    <svg {...base(size)} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <path d="M2 9a15 15 0 0 1 20 0" />
      <path d="M5.5 12.5a10 10 0 0 1 13 0" />
      <path d="M9 16a5 5 0 0 1 6 0" />
    </svg>
  );
}

export function Mascotas({ size }: P) {
  return (
    <svg {...base(size)} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <circle cx="6" cy="10" r="2" />
      <circle cx="10" cy="5.5" r="2" />
      <circle cx="14" cy="5.5" r="2" />
      <circle cx="18" cy="10" r="2" />
      <path d="M8 17c0-3 2-5 4-5s4 2 4 5a2.5 2.5 0 0 1-4 2 2.5 2.5 0 0 1-4-2z" />
    </svg>
  );
}

export function Tv({ size }: P) {
  return (
    <svg {...base(size)} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <rect x="3" y="5" width="18" height="12" rx="2" />
      <path d="M8 21h8" />
    </svg>
  );
}

export function Agua({ size }: P) {
  return (
    <svg {...base(size)} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z" />
    </svg>
  );
}

export function Escritorio({ size }: P) {
  return (
    <svg {...base(size)} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 20V8l8-4 8 4v12" />
      <path d="M9 20v-6h6v6" />
    </svg>
  );
}

export function Check({ size = 18 }: P) {
  return (
    <svg {...base(size)} stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

export function Punto({ size = 18 }: P) {
  return (
    <svg {...base(size)} stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

export function Chevron({ size = 18 }: P) {
  return (
    <svg {...base(size)} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 6l6 6-6 6" />
    </svg>
  );
}

export function FlechaIzq({ size = 20 }: P) {
  return (
    <svg {...base(size)} stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 5l-7 7 7 7" />
    </svg>
  );
}

export function FlechaDer({ size = 20 }: P) {
  return (
    <svg {...base(size)} stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 5l7 7-7 7" />
    </svg>
  );
}

export function Menu({ size = 22 }: P) {
  return (
    <svg {...base(size)} stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function Cerrar({ size = 22 }: P) {
  return (
    <svg {...base(size)} stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

export function WhatsApp({ size = 28 }: P) {
  return (
    <svg {...base(size)} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 21l1.7-4.6A8.5 8.5 0 1 1 8 19.6z" />
      <path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a4 4 0 0 1-2-2l.8-1-1-2z" />
    </svg>
  );
}

export function WhatsAppTrazo({ size = 20 }: P) {
  return (
    <svg {...base(size)} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 21l1.7-4.6A8.5 8.5 0 1 1 8 19.6z" />
    </svg>
  );
}

export function Facebook({ size = 18 }: P) {
  return (
    <svg {...base(size)} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 3h-2.5A3.5 3.5 0 0 0 9 6.5V9H7v3h2v9h3v-9h2.5l.5-3h-3V7a1 1 0 0 1 1-1h2z" />
    </svg>
  );
}

export function Instagram({ size = 18 }: P) {
  return (
    <svg {...base(size)} stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
    </svg>
  );
}

/** La ondita del logotipo: el canal de Venecia. */
export function Onda({ width = 74, height = 8, className }: { width?: number; height?: number; className?: string }) {
  return (
    <svg width={width} height={height} viewBox="0 0 74 8" aria-hidden className={className}>
      <path
        d="M1 4c6-4 12-4 18 0s12 4 18 0 12-4 18 0 12 4 18 0"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Separador de secciones del inicio. */
export function OndaLarga({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 1200 20" preserveAspectRatio="none" aria-hidden className={className}>
      <path
        d="M0 10 C100 0 200 20 300 10 S500 0 600 10 S800 20 900 10 S1100 0 1200 10"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        opacity="0.6"
      />
    </svg>
  );
}
