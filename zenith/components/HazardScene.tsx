// The picture behind "Spot the hazards". The clickable areas in SpotHazards
// are percentages of this 800 by 600 drawing, so move both together.
function Worker({ x, y, flip = false, vest = "#e3f12b", children }: { x: number; y: number; flip?: boolean; vest?: string; children?: React.ReactNode }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
      <path d="M-15 0v-48h30V0H4v-34h-8V0Z" fill="#10203a" />
      <path d="M-18-94c0-10 36-10 36 0l-2 50h-32Z" fill={vest} />
      <path d="M-17-70h34v8h-34z" fill="#fff" />
      <circle cy="-110" r="12" fill="#8a5a3c" />
      <path d="M-17-112a17 17 0 0 1 34 0h5v4h-39Z" fill="#fff" />
      {children}
    </g>
  );
}

const drum = (x: number) => (
  <g key={x} transform={`translate(${x} 470)`}>
    <rect width="38" height="58" rx="4" fill="#c4122f" />
    <path d="M0 18h38M0 40h38" stroke="#8f0c21" strokeWidth="4" />
    <path d="M19 21c1 5 7 7 7 12a7 7 0 0 1-14 0c0-4 4-6 7-12Z" fill="#fff" />
  </g>
);

export default function HazardScene({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 800 600" className={className} role="img" aria-label="Illustration of a building site with five safety hazards">
      <rect width="800" height="600" fill="#a9d6f7" />
      <path d="M0 420h800v-60h-70v-50h-60v70H560v-40h-90v60H0Z" fill="#8cc4f0" />
      <rect y="528" width="800" height="72" fill="#c9c3b4" />
      <path d="M0 528h800v7H0z" fill="#aba48f" />

      {/* building: the upper rail stops short of the edge */}
      <path d="M24 528V140h16v388ZM196 528V140h16v388ZM384 528V262h16v266Z" fill="#083a7c" />
      <path d="M0 256h404v18H0ZM0 392h404v18H0Z" fill="#0b4ea2" />
      <path d="M0 134h216v14H0z" fill="#0b4ea2" />
      <path d="M0 204h262M0 228h262M60 256v-60M160 256v-60M258 256v-60" stroke="#e3f12b" strokeWidth="6" fill="none" />
      <path d="M0 340h404M0 364h404M90 392v-60M246 392v-60M392 392v-60" stroke="#e3f12b" strokeWidth="6" fill="none" />
      <Worker x={352} y={256}><path d="M8-86l34 12" stroke="#10203a" strokeWidth="10" strokeLinecap="round" /></Worker>
      <Worker x={150} y={392}><path d="M8-84l22 22" stroke="#10203a" strokeWidth="10" strokeLinecap="round" /><path d="M24-68h22v28H24z" fill="#fff" stroke="#10203a" strokeWidth="3" /></Worker>

      {/* welding beside fuel drums */}
      {[22, 64].map(drum)}
      <g transform="translate(196 528)">
        <path d="M-14 0v-30h34V0Z" fill="#10203a" />
        <path d="M-16-72c0-10 34-10 34 0l4 44h-40Z" fill="#7b4a1e" />
        <path d="M-10-64l-32 26" stroke="#7b4a1e" strokeWidth="12" strokeLinecap="round" />
        <path d="M-18-104h26c8 0 12 8 12 16s-6 14-14 14h-20Z" fill="#303a4b" /><path d="M-18-98h8v12h-8z" fill="#8fc3ff" />
      </g>
      <path d="M118 500h36v28h-36z" fill="#66758c" />
      <g stroke="#ff8a00" strokeWidth="4" strokeLinecap="round"><path d="m146 488-18-14M142 494l-26-2M146 480l-6-22M150 480l8-18M138 502l-20 8" /></g>
      <circle cx="150" cy="490" r="9" fill="#fff6c2" />

      {/* damaged cable in a puddle */}
      <ellipse cx="392" cy="560" rx="88" ry="19" fill="#4a92d6" /><ellipse cx="376" cy="556" rx="44" ry="7" fill="#a9d6f7" />
      <path d="M264 578c40 6 70-30 108-22M408 552c30-14 60 20 110-12" stroke="#10203a" strokeWidth="8" fill="none" strokeLinecap="round" />
      <path d="M372 556l12-6M372 556l13 3M408 552l-11-7M408 552l-12 3" stroke="#c4621a" strokeWidth="4" strokeLinecap="round" />
      <path d="m396 516-14 20h11l-6 16 19-23h-11l7-13Z" fill="#f9c600" stroke="#10203a" strokeWidth="2" />

      {/* load over a worker */}
      <path d="M470 26h330v16H470z" fill="#0a3f86" /><path d="M574 42h28v16h-28z" fill="#0a3f86" />
      <path d="M588 58v110" stroke="#10203a" strokeWidth="4" />
      <path d="m588 168-54 44M588 168l54 44" stroke="#10203a" strokeWidth="4" fill="none" />
      <g transform="rotate(-4 588 236)"><path d="M514 212h148v20H514zM514 238h148v20H514z" fill="#8f5a2a" /><path d="M514 232h148v6H514z" fill="#5f3a18" /></g>
      <Worker x={588} y={528} flip><path d="M8-84l18 26" stroke="#10203a" strokeWidth="10" strokeLinecap="round" /></Worker>

      {/* fire exit behind boxes */}
      <path d="M668 330h132v198H668z" fill="#dfe5ec" /><path d="M660 318h140v14H660z" fill="#66758c" />
      <path d="M700 392h72v136h-72z" fill="#00794a" /><path d="M758 458h7v18h-7z" fill="#fff" />
      <path d="M690 348h92v32h-92z" fill="#00794a" />
      <text x="736" y="371" textAnchor="middle" fontSize="20" fontWeight="800" fill="#fff" style={{ fontFamily: "var(--font-sans)" }}>EXIT</text>
      <g fill="#c98d4b" stroke="#8f5a2a" strokeWidth="3"><path d="M682 478h50v50h-50zM734 470h58v58h-58zM704 428h52v44h-52z" /><path d="M707 478v18M763 470v20M730 428v16" /></g>
    </svg>
  );
}
