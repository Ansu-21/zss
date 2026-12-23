import type { Glyph, SignKind } from "@/data/fields";

// Pictograms are drawn in a 48-unit box with currentColor, then placed on
// the ISO sign shape that matches their meaning.
const s = { fill: "none", stroke: "currentColor", strokeWidth: 4, strokeLinecap: "round", strokeLinejoin: "round" } as const;

const glyphs: Record<Glyph, React.ReactNode> = {
  flame: <path fill="currentColor" fillRule="evenodd" d="M25 2c1 9 13 14 13 27 0 9-6 16-14 16S10 38 10 29c0-7 4-11 6-16 2 3 3 5 3 8 5-4 7-11 6-19Zm0 24c-1 4-6 6-6 11 0 3 2 5 5 5s5-2 5-5c0-4-3-6-4-11Z" />,
  bell: <><path fill="currentColor" d="M24 5c-8 0-12 6-12 13v10l-4 6v2h32v-2l-4-6V18c0-7-4-13-12-13Zm-5 34a5 5 0 0 0 10 0H19Z" /><path {...s} strokeWidth={3} d="M6 20c0-6 2-10 5-13M42 20c0-6-2-10-5-13" /></>,
  extinguisher: <><path fill="currentColor" d="M15 20c0-5 3-8 8-8s8 3 8 8v24a2 2 0 0 1-2 2H17a2 2 0 0 1-2-2V20ZM19 3h8v7h-8z" /><path {...s} strokeWidth={3.5} d="M27 6h8M19 6c-7 0-10 4-10 12v7" /></>,
  helmet: <><path fill="currentColor" d="M8 28C8 17 14 10 21 9v12h6V9c7 1 13 8 13 19H8Z" /><path fill="currentColor" d="M22 6h4v13h-4zM4 31h40v3c0 2-1 3-3 3H7c-2 0-3-1-3-3v-3Z" /></>,
  bolt: <path fill="currentColor" d="M29 2 11 27h11l-5 19 20-27H25l4-17Z" />,
  fall: <><circle cx="31" cy="9" r="5" fill="currentColor" /><path {...s} strokeWidth={5} d="m27 16-8 10 9 5 2 9M19 26l-7 8M25 18l11 5M22 19l-9-4" /><path fill="currentColor" d="M2 40h14v6H2z" /></>,
  scaffold: <><path {...s} strokeWidth={3.5} d="M9 4v41M39 4v41M9 45l30-20M9 25 39 5" /><path fill="currentColor" d="M4 22h40v5H4zM4 3h40v5H4z" /></>,
  confined: <><path {...s} strokeWidth={5} strokeLinecap="butt" d="M16 5H5v38h38V5H32" /><circle cx="24" cy="12" r="5" fill="currentColor" /><path fill="currentColor" d="M15 38V24c0-3 2-5 5-5h8c3 0 5 2 5 5v14H15Z" /></>,
  load: <><path {...s} d="M24 2v7M24 9c5 0 6 7 0 8" /><path {...s} strokeWidth={3} d="m24 17-14 9M24 17l14 9" /><path fill="currentColor" d="M6 26h36v18H6z" /></>,
  flask: <><path {...s} d="M17 4h14M20 4v13L8 39c-1 3 0 5 3 5h26c3 0 4-2 3-5L28 17V4" /><path fill="currentColor" d="M16 28h16l6 12H10l6-12Z" /></>,
  cross: <path fill="currentColor" d="M17 4h14v13h13v14H31v13H17V31H4V17h13z" />,
  exit: <><path {...s} strokeWidth={5} strokeLinecap="butt" d="M27 5h16v38H27" /><path fill="currentColor" d="M4 19h16v-9l15 14-15 14v-9H4z" /></>,
  leaf: <><path fill="currentColor" d="M42 5C22 5 8 12 8 27c0 9 6 14 14 14 15 0 20-16 20-36Z" /><path fill="none" stroke="var(--cut)" strokeWidth="3" strokeLinecap="round" d="M31 16C22 22 15 30 11 41" /><path {...s} strokeWidth={3} d="M12 37 7 45" /></>,
  check: <><path fill="currentColor" d="M9 7h8a7 5 0 0 1 14 0h8v38H9V7Z" /><path fill="none" stroke="var(--cut)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" d="m16 27 6 6 11-13" /></>,
  lock: <><path {...s} strokeWidth={5} d="M15 22v-7a9 9 0 0 1 18 0v7" /><path fill="currentColor" d="M8 21h32v23H8z" /><path fill="var(--cut)" d="M24 27a4 4 0 0 0-2 7v5h4v-5a4 4 0 0 0-2-7Z" /></>,
  gear: <><circle cx="24" cy="24" r="18" fill="none" stroke="currentColor" strokeWidth="6" strokeDasharray="8.08 6.06" /><circle cx="24" cy="24" r="11.5" fill="none" stroke="currentColor" strokeWidth="9" /></>,
  rig: <><path {...s} strokeWidth={3.5} d="M20 5 10 44M28 5l10 39M18 14l13 9M30 14l-14 9M15 25l18 10M33 25 13 35" /><path fill="currentColor" d="M17 2h14v5H17zM5 42h38v4H5z" /></>,
  truck: <path fill="currentColor" fillRule="evenodd" d="M2 11h26v23h-9a6 6 0 0 0-11 0H2V11Zm29 7h8l7 9v7h-3a6 6 0 0 0-11 0h-1V18Zm4 4v6h7l-4-6h-3ZM13.500 33a4 4 0 1 1 0 8 4 4 0 0 1 0-8Zm24 0a4 4 0 1 1 0 8 4 4 0 0 1 0-8Z" />,
  eye: <><path fill="currentColor" d="M2 24C8 14 15 10 24 10s16 4 22 14c-6 10-13 14-22 14S8 34 2 24Z" /><circle cx="24" cy="24" r="9" fill="var(--cut)" /><circle cx="24" cy="24" r="4.500" fill="currentColor" /></>,
  crane: <><path {...s} strokeWidth={4} d="M16 44V6M16 9h28M16 9 5 15M16 4l22 5M37 10v12" /><path fill="currentColor" d="M30 22h14v11H30zM7 41h18v5H7zM3 12h7v8H3z" /></>,
};

const shapes: Record<SignKind, { bg: React.ReactNode; ink: string; cut: string; box: [number, number, number] }> = {
  fire: { bg: <><rect width="96" height="96" rx="9" fill="var(--sign-red)" /><rect x="4" y="4" width="88" height="88" rx="6" fill="none" stroke="#fff" strokeWidth="2.500" /></>, ink: "#fff", cut: "var(--sign-red)", box: [17, 17, 62] },
  safe: { bg: <><rect width="96" height="96" rx="9" fill="var(--safe)" /><rect x="4" y="4" width="88" height="88" rx="6" fill="none" stroke="#fff" strokeWidth="2.500" /></>, ink: "#fff", cut: "var(--safe)", box: [18, 18, 60] },
  must: { bg: <><circle cx="48" cy="48" r="48" fill="#fff" /><circle cx="48" cy="48" r="45.500" fill="#0b5cbd" /></>, ink: "#fff", cut: "#0b5cbd", box: [20, 19, 56] },
  warn: { bg: <><path d="M48 9 91 84H5Z" fill="var(--sign-yellow)" stroke="var(--sign-yellow)" strokeWidth="9.500" strokeLinejoin="round" /><path d="M48 11 89 83H7Z" fill="none" stroke="#14171c" strokeWidth="6" strokeLinejoin="round" /></>, ink: "#14171c", cut: "var(--sign-yellow)", box: [29, 38, 38] },
};

export default function Sign({ sign, size = 64, className = "" }: { sign: [SignKind, Glyph]; size?: number; className?: string }) {
  const { bg, ink, cut, box } = shapes[sign[0]];
  return (
    <svg viewBox="0 0 96 96" width={size} height={size} className={`shrink-0 ${className}`} style={{ color: ink, "--cut": cut } as React.CSSProperties} aria-hidden="true">
      {bg}
      <svg x={box[0]} y={box[1]} width={box[2]} height={box[2]} viewBox="0 0 48 48">{glyphs[sign[1]]}</svg>
    </svg>
  );
}
