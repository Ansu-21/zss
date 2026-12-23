// The hero picture: a safety officer looking over a working site at first
// light. Drawn once and cropped differently for phones and desktops, so `id`
// keeps the gradient names unique when both are on the page. `top` is where the
// sky starts, so the crop blends into the blue above it.
export default function SiteScene({ id, viewBox, top = 0, className = "" }: { id: string; viewBox: string; top?: number; className?: string }) {
  const u = (n: string) => `url(#${id}-${n})`;
  return (
    <svg viewBox={viewBox} preserveAspectRatio="xMaxYMax slice" className={className} role="img" aria-label="Illustration: a safety officer in a white helmet and hi-vis vest directs work on a building site at sunrise">
      <defs>
        <linearGradient id={`${id}-sky`} gradientUnits="userSpaceOnUse" x1="0" y1={top} x2="0" y2="900"><stop offset="0" stopColor="#0b4ea2" /><stop offset=".62" stopColor="#1a68bd" /><stop offset="1" stopColor="#8fcbf5" /></linearGradient>
        <linearGradient id={`${id}-vest`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#f0fa55" /><stop offset="1" stopColor="#cfdd17" /></linearGradient>
        <linearGradient id={`${id}-hat`} x1="0" y1="0" x2="1" y2=".6"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#c5d6e8" /></linearGradient>
        <linearGradient id={`${id}-tank`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8cc4f0" /><stop offset="1" stopColor="#4a92d6" /></linearGradient>
        <clipPath id={`${id}-torso`}><path d="M985 900c-8-120-6-230 18-300 16-46 62-66 120-78h94c58 12 104 32 120 78 24 70 26 180 18 300Z" /></clipPath>
      </defs>
      <rect x="-400" width="2400" height="900" fill={u("sky")} />
      <circle cx="905" cy="560" r="150" fill="#d8effe" opacity=".55" />
      <circle cx="905" cy="560" r="96" fill="#f4fbff" />

      {/* far refinery */}
      <g fill="#6db1e8">
        <path d="M-400 900V790h1040v-107h78v52h160V640h46v95h90v-60h120v60h466v165Z" />
        <path d="M1036 640l5-130h12l5 130Z" />
        <circle cx="735" cy="700" r="58" />
      </g>
      <path d="M1047 508c-16-20 2-30-2-52 18 14 22 36 10 52Z" fill="#f4fbff" />

      {/* tanks */}
      <g>
        <path d="M330 900V770c0-20 180-20 180 0v130Z" fill={u("tank")} />
        <path d="M545 900V745c0-22 210-22 210 0v155Z" fill={u("tank")} />
        <path d="M330 800h180M330 850h180M545 785h210M545 840h210" stroke="#3b82c8" strokeWidth="4" />
      </g>

      {/* tower crane */}
      <g stroke="#0a3f86" fill="none" strokeLinecap="square">
        <path d="M800 900V214M836 900V214" strokeWidth="8" />
        <path d="M800 870l36-44-36-44 36-44-36-44 36-44-36-44 36-44-36-44 36-44-36-44 36-44-36-44 36-44" strokeWidth="5" />
        <path d="M690 214h560M836 180h390l24 34" strokeWidth="8" />
        <path d="m836 214 30-34 30 34 30-34 30 34 30-34 30 34 30-34 30 34 30-34 30 34 30-34 30 34 30-34 30 34" strokeWidth="4" />
        <path d="m818 118-128 96M818 118l300 62" strokeWidth="4" />
        <path d="M800 214l18-96 18 96" strokeWidth="8" />
        <path d="M960 216v108" strokeWidth="3" />
      </g>
      <path d="M690 206h60v50h-60zM840 218h44v48h-44z" fill="#0a3f86" />
      <path d="m960 322-54 34h108Z" fill="none" stroke="#0a3f86" strokeWidth="3" />
      <path d="M896 356h128v14H896zM896 376h128v14H896z" fill="#e3f12b" />

      {/* building frame with a crew on the deck */}
      <g>
        <path d="M1290 900V300h18v600ZM1420 900V300h18v600ZM1560 900V300h18v600Z" fill="#083a7c" />
        <path d="M1262 300h400v24h-400ZM1262 440h400v24h-400ZM1262 580h400v24h-400ZM1262 720h400v24h-400Z" fill="#0a3f86" />
        <path d="M1262 300h400v7h-400ZM1262 440h400v7h-400ZM1262 580h400v7h-400ZM1262 720h400v7h-400Z" fill="#3d8bd6" />
        <path d="M1308 580l112-116M1438 440l122-116M1438 720l122-116" stroke="#083a7c" strokeWidth="7" />
        <path d="M1262 262h400M1262 282h400M1272 300v-48M1366 300v-48M1460 300v-48M1554 300v-48" stroke="#e3f12b" strokeWidth="5" />
      </g>
      {[[1330, 300], [1500, 300], [1372, 440], [1522, 580]].map(([x, y]) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
          <path d="M-9 0v-32H9V0H2v-20h-4V0Z" fill="#06244d" />
          <path d="M-13-62c0-6 26-6 26 0l-2 33h-22Z" fill="#e3f12b" /><path d="M-12-46h24v5h-24z" fill="#fff" />
          <circle cy="-73" r="8" fill="#8a5a3c" /><path d="M-11-75a11 11 0 0 1 22 0Z" fill="#fff" />
        </g>
      ))}

      {/* officer */}
      <g>
        {/* raised arm */}
        <path d="M1040 606 930 560 868 440" fill="none" stroke="#0a2c5e" strokeWidth="86" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M1032 578 948 542 886 424" fill="none" stroke="#1a4d92" strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" transform="translate(-34 -6)" />
        <path d="m836 462 72-36" stroke="#e6edf4" strokeWidth="22" />
        <path d="M838 424c-8-24-10-44-4-62l-20-54c-4-12 12-20 20-8l28 44c22 0 36 12 42 32l6 24c-18 18-46 28-72 24Z" fill="#8a5a3c" />
        <path d="M838 424c-8-24-10-44-4-62l-20-54c-3-8 3-14 9-14l22 62c-10 22-8 44 0 69Z" fill="#a8734f" />
        {/* body */}
        <path d="M985 900c-8-120-6-230 18-300 16-46 62-66 120-78h94c58 12 104 32 120 78 24 70 26 180 18 300Z" fill="#0a2c5e" />
        <path d="M1337 600c42 60 60 170 62 300h-82c4-100 2-200-8-262Z" fill="#071f45" />
        <g clipPath={u("torso")}>
          <path d="M1026 900c-4-130-6-240 6-330l72-50h132l72 50c12 90 10 200 6 330Z" fill={u("vest")} />
          <path d="M1230 520h90v380h-70c14-130 10-270-20-380Z" fill="#a9b80a" opacity=".45" />
          <path d="M1078 520h34v380h-34ZM1228 520h34v380h-34Z" fill="#e9eff4" />
          <path d="M1020 742h300v40h-300ZM1020 836h300v40h-300Z" fill="#e9eff4" />
          <path d="M1228 520h34v380h-34ZM1262 742h60v40h-60ZM1262 836h60v40h-60Z" fill="#b9c8d6" />
        </g>
        <g fill="#10203a" fontWeight="800" textAnchor="middle" style={{ fontFamily: "var(--font-sans)" }}>
          <text x="1170" y="652" fontSize="33">SAFETY</text><text x="1170" y="690" fontSize="33">OFFICER</text>
        </g>
        {/* neck, head, helmet */}
        <path d="M1122 440h96v72c0 26-20 40-48 40s-48-14-48-40Z" fill="#7a4e33" />
        <path d="M1108 516c30 22 94 22 124 0l10 22c-38 30-106 30-144 0Z" fill="#0a2c5e" />
        <path d="M1090 380h160v44c0 44-34 68-80 68s-80-24-80-68Z" fill="#8a5a3c" />
        <path d="M1092 424h156c0 44-32 68-78 68s-78-24-78-68Z" fill="#1c1712" />
        <path d="M1088 398c-14-4-20 8-16 22 4 16 14 24 22 20ZM1252 398c14-4 20 8 16 22-4 16-14 24-22 20Z" fill="#8a5a3c" />
        <path d="M1062 408c-6-92 34-160 108-160s114 68 108 160c-30 14-66 20-108 20s-78-6-108-20Z" fill={u("hat")} />
        <path d="M1152 250c12-6 24-6 36 0l4 176h-44Z" fill="#fff" /><path d="M1192 426l-4-176 12 4 6 171Z" fill="#a9bfd4" />
        <path d="M1054 398c36 20 74 27 116 27s80-7 116-27l2 18c-34 22-74 30-118 30s-84-8-118-30Z" fill="#dfe9f2" />
        <path d="M1120 440h100v16h-100z" fill="#10203a" /><circle cx="1170" cy="448" r="13" fill="#e3f12b" />
      </g>
    </svg>
  );
}
