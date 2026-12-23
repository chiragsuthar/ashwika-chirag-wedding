// Hand-drawn SVG decoration: paper-cut leaves, monogram plaque, drapes, rose vines, bouquet and ceremony icons.
import { type ReactNode } from "react";

const LEAF = "M0 0 C 8 -20, 34 -27, 58 -3 C 40 17, 12 17, 0 0 Z";

/** One paper-cut stem with leaves, growing from the bottom corner. */
function Stem({ x, y, angle, n, step, size }: { x: number; y: number; angle: number; n: number; step: number; size: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <path d={`M0 0 Q ${n * step * 0.5} -14 ${n * step} 0`} fill="none" stroke="#9fac8a" strokeWidth={size * 9} strokeLinecap="round" />
      {Array.from({ length: n }, (_, i) => {
        const s = size * (1.15 - (i / n) * 0.5), px = (i + 0.7) * step, py = -14 * 4 * 0.5 * (px / (n * step)) * (1 - px / (n * step));
        return <path key={i} d={LEAF} fill={i % 3 ? "#9fac8a" : "#a9b595"} transform={`translate(${px} ${py}) rotate(${i % 2 ? 52 : -52}) scale(${s})`} />;
      })}
      <path d={LEAF} fill="#a9b595" transform={`translate(${n * step - 4} 0) scale(${size * 0.7})`} />
    </g>
  );
}
export function PaperLeaves({ flip = false }: { flip?: boolean }) {
  return (
    <svg viewBox="0 0 600 900" preserveAspectRatio="xMinYMax slice" aria-hidden className={`absolute inset-0 h-full w-full overflow-visible ${flip ? "-scale-x-100 max-sm:translate-x-20" : "max-sm:-translate-x-20"}`}
      style={{ filter: "drop-shadow(0 3px 3px rgb(50 60 38 / .38))" }}>
      <Stem x={110} y={930} angle={-58} n={8} step={74} size={1.15} />
      <Stem x={-30} y={560} angle={42} n={5} step={66} size={1} />
      <Stem x={190} y={-40} angle={66} n={5} step={62} size={0.85} />
    </svg>
  );
}

/** Fine ink wreath with the couple's initials. */
export function Monogram({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden className={`relative inline-grid place-items-center ${className}`}>
      <svg viewBox="-60 -60 120 120" className="absolute inset-0 h-full w-full" fill="none" stroke="currentColor" strokeWidth=".7" strokeLinecap="round">
        <circle r="45" strokeOpacity=".7" />
        {Array.from({ length: 30 }, (_, i) => {
          const k = i % 3, a = i * 12;
          return (
            <g key={i} transform={`rotate(${a}) translate(0 -45) rotate(${i % 2 ? 62 : 38})`}>
              {k === 0 && <><path d="M0 0 L0 -13" />{[3, 6, 9, 12].map((y) => <path key={y} d={`M0 ${-y} l-3 -3 M0 ${-y} l3 -3`} />)}</>}
              {k === 1 && <path d="M0 0 C -4 -4 -4 -9 0 -13 C 4 -9 4 -4 0 0 M0 0 L0 -10" />}
              {k === 2 && <><path d="M0 0 Q 2 -6 0 -11" /><circle cy="-12" r="1.3" /><path d="M1 -5 l4 -3" /><circle cx="6" cy="-8.6" r="1.1" /></>}
            </g>
          );
        })}
      </svg>
      <svg viewBox="-60 -60 120 120" className="relative h-full w-full" fill="currentColor" style={{ fontFamily: '"Great Vibes", cursive' }}>
        <text x="-15" y="10" fontSize="42" textAnchor="middle">A</text><text x="17" y="21" fontSize="42" textAnchor="middle">C</text>
      </svg>
    </span>
  );
}

/** Cream plaque that seals the cover. */
export function Plaque() {
  const d = "M78 2 C88 12 102 10 118 12 C122 24 134 30 154 30 V156 C134 156 122 162 118 174 C102 176 88 174 78 184 C68 174 54 176 38 174 C34 162 22 156 2 156 V30 C22 30 34 24 38 12 C54 10 68 12 78 2Z";
  return (
    <span className="relative grid h-[240px] w-[202px] place-items-center text-[#4d4437] sm:h-[290px] sm:w-[244px]">
      <svg viewBox="0 0 156 186" aria-hidden className="absolute inset-0 h-full w-full" style={{ filter: "drop-shadow(0 8px 12px rgb(45 55 35 / .45))" }}>
        <defs><linearGradient id="plq" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fbf6ea" /><stop offset="1" stopColor="#e6dac2" /></linearGradient></defs>
        <path d={d} fill="url(#plq)" stroke="#c9b48a" strokeWidth="1" />
        <path d={d} fill="none" stroke="#c9b48a" strokeWidth=".8" transform="translate(7.8 9.3) scale(.9)" />
      </svg>
      <Monogram className="h-[150px] w-[150px] sm:h-[184px] sm:w-[184px]" />
    </span>
  );
}

/* ---------- white drapes ---------- */
function Curtain({ id }: { id: string }) {
  const n = 9, W = 190;
  const edge = (u: number) => `C ${W * u} 220, ${W * u * 0.86} 400, ${W * u * 0.6} 520 C ${W * u * 0.72} 640, ${W * u} 760, ${W * u * 1.05} 900`;
  const back = (u: number) => `C ${W * u} 760, ${W * u * 0.72} 640, ${W * u * 0.6} 520 C ${W * u * 0.86} 400, ${W * u} 220, ${W * u} 0`;
  return (
    <svg viewBox="0 0 200 900" preserveAspectRatio="none" aria-hidden className="h-full w-full">
      <defs>
        <linearGradient id={`${id}f`}><stop stopColor="#d3cdc0" /><stop offset=".3" stopColor="#fbf9f4" /><stop offset=".62" stopColor="#f1ede4" /><stop offset="1" stopColor="#c4bdae" /></linearGradient>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#e2c37a" /><stop offset=".5" stopColor="#b08a3f" /><stop offset="1" stopColor="#d9b764" /></linearGradient>
      </defs>
      {Array.from({ length: n }, (_, i) => {
        const a = i / n, b = (i + 1) / n;
        return <path key={i} d={`M${W * a} 0 ${edge(a)} L${W * b * 1.05} 900 ${back(b)} Z`} fill={`url(#${id}f)`} />;
      })}
      <path d="M0 505 Q 60 527 118 512 L118 526 Q 60 543 0 521 Z" fill={`url(#${id}g)`} />
      <g fill={`url(#${id}g)`}><circle cx="82" cy="534" r="9" /><path d="M74 542 h16 l5 52 h-26 z" /></g>
      <path d="M76 550 l-3 42 M82 548 v45 M88 550 l3 42" stroke="#8d6c2c" strokeWidth="1" />
    </svg>
  );
}
function Swags() {
  const swag = (x0: number, x1: number, depth: number, k: number) => {
    const n = 6, m = (x0 + x1) / 2;
    return (
      <g key={k}>
        {Array.from({ length: n }, (_, i) => {
          const a = Math.pow(i / n, 0.85) * depth * 2, b = Math.pow((i + 1) / n, 0.85) * depth * 2;
          return <path key={i} d={`M${x0} -4 Q${m} ${a} ${x1} -4 Q${m} ${b + 2} ${x0} -4 Z`} fill="url(#swg)" />;
        })}
      </g>
    );
  };
  return (
    <svg viewBox="0 0 1200 170" preserveAspectRatio="none" aria-hidden className="h-full w-full" style={{ filter: "drop-shadow(0 5px 6px rgb(110 95 65 / .28))" }}>
      <defs><linearGradient id="swg" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#ddd7cb" /><stop offset=".45" stopColor="#fbf9f4" /><stop offset=".8" stopColor="#f2eee5" /><stop offset="1" stopColor="#d3ccbe" /></linearGradient></defs>
      {swag(-60, 420, 108, 0)}{swag(780, 1260, 108, 2)}{swag(370, 830, 126, 1)}
      <rect width="1200" height="7" fill="#e6e0d3" />
    </svg>
  );
}
export function Drapes() {
  const side = "drape-side absolute top-0 h-[620px] w-[clamp(58px,15vw,200px)] sm:h-[860px]";
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 z-[1]">
      <div className={`${side} left-0`}><Curtain id="cl" /></div>
      <div className={`${side} right-0`}><div className="h-full -scale-x-100"><Curtain id="cr" /></div></div>
      <div className="absolute inset-x-0 top-0 h-28 sm:h-44"><Swags /></div>
    </div>
  );
}

/* ---------- flowers ---------- */
function Rose({ x, y, s = 1, c = "#dba6a2", r = 0 }: { x: number; y: number; s?: number; c?: string; r?: number }) {
  const ring = (n: number, d: number, rad: number, o: number, off = 0) =>
    Array.from({ length: n }, (_, i) => <ellipse key={`${d}${i}`} transform={`rotate(${(360 / n) * i + off}) translate(0 ${-d})`} rx={rad} ry={rad * 0.86} fillOpacity={o} stroke="#fff" strokeOpacity=".45" strokeWidth=".7" />);
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} fill={c}>
      {ring(6, 12, 10, 0.75)}{ring(5, 7, 8, 0.85, 30)}{ring(4, 3.4, 5.4, 1, 12)}
      <path d="M-3 0 a3 3 0 1 1 3 3 a5 5 0 0 0 5 -5" fill="none" stroke="#7d4a48" strokeOpacity=".45" strokeWidth="1" />
    </g>
  );
}
/** Pastel bouquet along the foot of the couple's photo. */
export function Bouquet({ className = "" }: { className?: string }) {
  const leaves = [[72, 84, 196], [62, 98, 172], [92, 74, 218], [118, 74, 240], [282, 74, 300], [308, 74, 322], [328, 84, -16], [338, 98, 8], [152, 84, 236], [248, 84, 304], [84, 108, 160], [316, 108, 20]];
  const roses = [[70, 82, 1.05, "#e3b0ab"], [106, 74, 1.3, "#d49a96"], [146, 88, 1.1, "#f0cdb8"], [180, 78, 1.35, "#e8bdb8"], [220, 80, 1.2, "#cdb3cf"], [256, 88, 1.15, "#efcfae"], [294, 74, 1.3, "#d49a96"], [332, 82, 1.05, "#e3b0ab"], [126, 104, 0.8, "#cdb3cf"], [200, 104, 0.9, "#f3dcd0"], [276, 104, 0.8, "#e3b0ab"]] as const;
  return (
    <svg viewBox="0 0 400 130" aria-hidden className={className}>
      {leaves.map(([x, y, a], i) => <path key={i} d={LEAF} transform={`translate(${x} ${y}) rotate(${a}) scale(.78)`} fill={i % 2 ? "#8ea78c" : "#a7b99c"} stroke="#6d8a6d" strokeOpacity=".35" />)}
      {[[44, 74], [82, 50], [128, 56], [272, 56], [318, 50], [356, 74]].map(([x, y], i) => <g key={i} fill="#fff" stroke="#c9b48a" strokeWidth=".6"><circle cx={x} cy={y} r="3" /><circle cx={x + 7} cy={y + 5} r="2.4" /><circle cx={x - 6} cy={y + 6} r="2.2" /></g>)}
      {roses.map(([x, y, s, c], i) => <Rose key={i} x={x} y={y} s={s} c={c} r={i * 40} />)}
    </svg>
  );
}

const bloom = (x: number, y: number, s: number) =>
  `<g transform='translate(${x} ${y}) scale(${s})'>${[0, 72, 144, 216, 288].map((a) => `<ellipse transform='rotate(${a}) translate(0 -4.6)' rx='3.7' ry='4.4' fill='%23dca3a2' stroke='%23c98c88' stroke-width='.4'/>`).join("")}<circle r='2' fill='%23b66f70'/></g>`;
const lf = (x: number, y: number, a: number, s = 1) => `<path transform='translate(${x} ${y}) rotate(${a}) scale(${s})' d='M0 0C3 -5 9 -6 13 0C9 4 3 4 0 0Z' fill='%23688a63'/>`;
const VINE = `url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='44' height='240' viewBox='0 0 44 240'><path d='M22 0C29 40 15 80 22 120S15 200 22 240' fill='none' stroke='%237f9a74' stroke-width='1.6'/>${[8, 34, 62, 88, 128, 152, 178, 206, 228].map((y, i) => lf(22, y, i % 2 ? 205 : -28) + lf(22, y + 9, i % 2 ? 22 : 160, 0.8)).join("")}${bloom(29, 48, 1.15)}${bloom(15, 108, 1)}${bloom(28, 168, 1.1)}${bloom(16, 218, 0.85)}</svg>")`;
/** Rose vines climbing both edges of the page. */
export function Vines() {
  const cls = "pointer-events-none absolute top-0 bottom-0 z-0 w-[22px] bg-[length:100%_auto] bg-repeat-y sm:w-11";
  return <div aria-hidden><div className={`${cls} left-0 sm:left-2`} style={{ backgroundImage: VINE }} /><div className={`${cls} right-0 -scale-x-100 sm:right-2`} style={{ backgroundImage: VINE }} /></div>;
}

/* ---------- ceremony icons, for the events without line art from the card ---------- */
const P = "#efcfcb", G = "#cfd8c0", Y = "#f0dcae";
export const ICONS: Record<string, ReactNode> = {
  rings: <><circle cx="38" cy="56" r="21" /><circle cx="62" cy="56" r="21" /><path d="M62 35 l-9 -10 5 -7 h8 l5 7 z" fill={P} /><path d="M53 25 h18 M58 18 l4 17 4 -17" /></>,
  scroll: <><path d="M24 22 h46 q8 0 8 8 v42 h-46 v-42 q0 -8 -8 -8 q-8 0 -8 8 v6 h16" fill="#fffaf0" /><path d="M32 72 q0 8 8 8 h40 q8 0 8 -8 h-42" fill={Y} /><path d="M42 48 h26 M42 56 h26 M42 64 h16" /><path d="M55 28 c5 6 5 11 0 13 c-5 -2 -5 -7 0 -13z" fill={P} /></>,
  mandap: <><path d="M14 38 Q32 32 50 12 Q68 32 86 38 Z" fill={P} /><path d="M50 12 v-6 M20 38 v46 M80 38 v46 M27 38 v46 M73 38 v46 M12 84 h76" /><path d="M27 38 q6 14 -7 26 M73 38 q-6 14 7 26" fill={P} /><path d="M27 40 q11 13 23 0 q12 13 23 0" /><path d="M38 84 q0 -12 12 -12 t12 12 z" fill={G} /><path d="M50 71 c5 -5 3 -9 0 -14 c-3 5 -5 9 0 14z" fill={Y} /></>,
  havan: <><path d="M22 60 h56 l-7 11 h-42 z M31 71 h38 l-5 10 h-28 z" fill={Y} /><path d="M50 58 c-19 -8 -11 -23 -3 -31 c0 7 4 8 5 -9 c14 12 19 32 -2 40z" fill={P} /><path d="M50 57 c-7 -4 -5 -11 0 -16 c5 5 7 12 0 16z" fill={Y} /><path d="M18 81 h64" /></>,
  gift: <><path d="M22 44 h56 v38 h-56 z" fill={P} /><path d="M17 33 h66 v11 h-66 z" fill={Y} /><path d="M50 33 v49 M50 33 c-18 0 -21 -17 -9 -17 c7 0 9 10 9 17 c0 -7 2 -17 9 -17 c12 0 9 17 -9 17z" /></>,
  dinner: <><path d="M20 62 a30 30 0 0 1 60 0 z" fill={G} /><circle cx="50" cy="28" r="4" fill={Y} /><path d="M12 62 h76 l-6 8 h-64 z" fill={Y} /><path d="M31 56 a20 20 0 0 1 13 -15 M36 78 h28" /></>,
  doli: <><path d="M6 32 Q50 20 94 32" /><path d="M28 44 Q50 14 72 44 z" fill={P} /><path d="M28 44 h44 v32 h-44 z" fill="#fffaf0" /><path d="M50 44 q-3 18 -20 24 M50 44 q3 18 20 24 M28 44 q5 6 11 0 q5 6 11 0 q5 6 11 0 q5 6 11 0" fill={P} /><path d="M24 76 h52 M30 76 v7 M70 76 v7 M50 26 v-5" /></>,
};
export function Icon({ name }: { name: string }) {
  return <svg viewBox="0 0 100 92" aria-hidden className="h-24 w-24" fill="none" stroke="#a07c35" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round">{ICONS[name]}</svg>;
}
