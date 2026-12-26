import type { Motif, Work } from "@/lib/types";

// ลายปกวาดด้วยโค้ดทั้งหมด ไม่มีรูปปกจริง
const ART: Record<Motif, (c: string) => React.ReactNode> = {
  sun: (c) => (<><circle cx="60" cy="122" r="34" fill={c} />{Array.from({ length: 12 }, (_, i) => (<rect key={i} x="58" y="72" width="4" height="10" fill={c} transform={`rotate(${i * 30} 60 122)`} />))}</>),
  waves: (c) => (<>{[104, 120, 136, 152, 168].map((y, i) => (<path key={y} d={`M-10 ${y} q 16.5 -14 33 0 t 33 0 t 33 0 t 33 0 t 33 0`} transform={`translate(${i % 2 ? -14 : 0} 0)`} fill="none" stroke={c} strokeWidth="5" />))}</>),
  window: (c) => (<><path d="M34 170 V112 a26 26 0 0 1 52 0 V170 Z" fill={c} /><path d="M60 86 V170 M34 128 H86" stroke="#0004" strokeWidth="3" /></>),
  moon: (c) => (<><path d="M78 92 a34 34 0 1 0 14 54 a28 28 0 1 1 -14 -54 Z" fill={c} />{[[24, 92], [98, 100], [30, 162], [104, 164], [92, 122]].map(([x, y]) => (<circle key={`${x}-${y}`} cx={x} cy={y} r="2.4" fill={c} />))}</>),
  hills: (c) => (<><circle cx="88" cy="102" r="11" fill={c} /><path d="M-4 152 L34 106 L66 152 Z" fill={c} opacity=".55" /><path d="M24 184 V166 L76 118 L130 176 V184 Z" fill={c} /></>),
  petals: (c) => (<>{Array.from({ length: 8 }, (_, i) => (<ellipse key={i} cx="60" cy="104" rx="9" ry="21" fill={c} transform={`rotate(${i * 45} 60 128)`} />))}</>),
  stripes: (c) => (<>{[0, 1, 2, 3, 4].map((i) => (<path key={i} d={`M-10 ${128 + i * 20} L130 ${88 + i * 20}`} stroke={c} strokeWidth={10 - i * 1.6} />))}</>),
  steps: (c) => (<>{[0, 1, 2, 3, 4].map((i) => (<rect key={i} x={i * 24} y={160 - i * 17} width="24" height={30 + i * 17} fill={c} opacity={1 - i * 0.13} />))}</>),
};

export function Cover({ work, className = "" }: { work: Work; className?: string }) {
  const [bg, art, ink] = work.colors;
  return (
    <span className={`cover ${className}`} style={{ background: bg, color: ink }} role="img" aria-label={`ปก ${work.title}`}>
      <svg viewBox="0 0 120 180" aria-hidden="true">{ART[work.motif](art)}</svg>
      <span className="cover-title" aria-hidden="true">{work.title}</span>
    </span>
  );
}
