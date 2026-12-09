/** The study, drawn as a lit stage set. viewBox 1000×600; hotspots are placed in % over this. */
export function StudyIllustration() {
  const books = [
    ["#5a1a26", 14], ["#2b3a3f", 10], ["#7a6234", 12], ["#3d2a2a", 9], ["#1f2a24", 13],
    ["#6b1d2e", 11], ["#4a4030", 10], ["#2a2f45", 12], ["#6b5a2e", 9], ["#3a1620", 14],
  ] as const;
  const shelfY = [140, 220, 300];

  return (
    <svg
      viewBox="0 0 1000 600"
      className="absolute inset-0 h-full w-full"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="A wood-panelled study at night, a desk at its centre"
    >
      <defs>
        <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a0f17" />
          <stop offset="1" stopColor="#170a0f" />
        </linearGradient>
        <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1c1410" />
          <stop offset="1" stopColor="#0a0706" />
        </linearGradient>
        <linearGradient id="wood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4a3524" />
          <stop offset="1" stopColor="#24180f" />
        </linearGradient>
        <linearGradient id="moon" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fa6c4" stopOpacity="0.55" />
          <stop offset="1" stopColor="#8fa6c4" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="lamp" cx="42%" cy="62%" r="45%">
          <stop offset="0" stopColor="#ffd98a" stopOpacity="0.55" />
          <stop offset="0.5" stopColor="#c9a96a" stopOpacity="0.15" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="fire" cx="50%" cy="85%" r="60%">
          <stop offset="0" stopColor="#ff8a3d" stopOpacity="0.6" />
          <stop offset="1" stopColor="#ff8a3d" stopOpacity="0" />
        </radialGradient>
        <pattern id="paper" width="36" height="36" patternUnits="userSpaceOnUse">
          <rect width="36" height="36" fill="none" />
          <path d="M18 6 l6 8 -6 8 -6 -8z" fill="#c9a96a" opacity="0.06" />
        </pattern>
      </defs>

      {/* wall */}
      <rect x="0" y="0" width="1000" height="390" fill="url(#wall)" />
      <rect x="0" y="0" width="1000" height="390" fill="url(#paper)" />
      {/* wainscot */}
      <rect x="0" y="300" width="1000" height="90" fill="url(#wood)" opacity="0.75" />
      {Array.from({ length: 10 }).map((_, i) => (
        <rect key={i} x={20 + i * 100} y="312" width="76" height="66" fill="none" stroke="#c9a96a" strokeOpacity="0.1" />
      ))}
      <rect x="0" y="296" width="1000" height="6" fill="#c9a96a" opacity="0.25" />
      {/* floor */}
      <rect x="0" y="390" width="1000" height="210" fill="url(#floor)" />
      {Array.from({ length: 12 }).map((_, i) => (
        <line key={i} x1="0" x2="1000" y1={400 + i * 18} y2={400 + i * 18} stroke="#000" strokeOpacity="0.35" />
      ))}
      {/* rug */}
      <ellipse cx="520" cy="520" rx="330" ry="62" fill="#3a0f19" />
      <ellipse cx="520" cy="520" rx="310" ry="54" fill="none" stroke="#c9a96a" strokeOpacity="0.35" />
      <ellipse cx="520" cy="520" rx="260" ry="42" fill="none" stroke="#c9a96a" strokeOpacity="0.15" strokeDasharray="4 6" />

      {/* door */}
      <g>
        <rect x="36" y="96" width="140" height="300" fill="#20150e" stroke="#c9a96a" strokeOpacity="0.3" />
        <rect x="52" y="116" width="108" height="110" fill="#2c1d12" stroke="#000" strokeOpacity="0.5" />
        <rect x="52" y="246" width="108" height="130" fill="#2c1d12" stroke="#000" strokeOpacity="0.5" />
        <circle cx="146" cy="260" r="7" fill="#c9a96a" />
        <rect x="140" y="272" width="12" height="18" rx="2" fill="#c9a96a" opacity="0.8" />
        {/* splintered strike plate */}
        <path d="M168 250 l8 6 -5 8 7 6 -4 10" stroke="#7a5a3a" strokeWidth="2" fill="none" />
      </g>

      {/* bookcase */}
      <g>
        <rect x="200" y="50" width="172" height="340" fill="#1e140d" stroke="#c9a96a" strokeOpacity="0.28" />
        {shelfY.map((y, si) => {
          let x = 210;
          return (
            <g key={y}>
              {books.map(([fill, w], i) => {
                const bx = x;
                x += w + 2;
                if (bx + w > 364) return null;
                const h = 54 + ((i * 7 + si * 11) % 20);
                return <rect key={i} x={bx} y={y - h} width={w} height={h} fill={fill} stroke="#000" strokeOpacity="0.4" />;
              })}
              <rect x="204" y={y} width="164" height="6" fill="#3a2a1a" />
            </g>
          );
        })}
        <rect x="204" y="380" width="164" height="6" fill="#3a2a1a" />
        {/* spectacle case */}
        <g>
          <rect x="262" y="287" width="26" height="13" rx="3" fill="#6b4a2a" stroke="#e4d3a8" strokeOpacity="0.5" />
          <circle cx="275" cy="293" r="2" fill="#e4d3a8" opacity="0.6" />
        </g>
      </g>

      {/* window */}
      <g>
        <rect x="410" y="48" width="190" height="244" fill="#0a1220" stroke="#c9a96a" strokeOpacity="0.4" strokeWidth="3" />
        <rect x="410" y="48" width="190" height="244" fill="url(#moon)" />
        <line x1="505" x2="505" y1="48" y2="292" stroke="#c9a96a" strokeOpacity="0.4" strokeWidth="3" />
        <line x1="410" x2="600" y1="170" y2="170" stroke="#c9a96a" strokeOpacity="0.4" strokeWidth="3" />
        {/* fog drifts */}
        <ellipse cx="470" cy="260" rx="80" ry="16" fill="#8fa6c4" opacity="0.15" />
        <ellipse cx="540" cy="230" rx="70" ry="12" fill="#8fa6c4" opacity="0.1" />
        {/* curtains */}
        <path d="M400 40 C430 120 420 220 404 300 L440 300 C446 220 448 110 440 40Z" fill="#4a1220" />
        <path d="M610 40 C580 120 590 220 606 300 L570 300 C564 220 562 110 570 40Z" fill="#4a1220" />
        <rect x="392" y="36" width="226" height="8" rx="4" fill="#c9a96a" opacity="0.6" />
      </g>
      {/* moonlight spill */}
      <polygon points="420,292 590,292 700,520 330,520" fill="#8fa6c4" opacity="0.05" />

      {/* fireplace */}
      <g>
        <rect x="660" y="160" width="180" height="230" fill="#1a1210" stroke="#c9a96a" strokeOpacity="0.25" />
        <rect x="690" y="240" width="120" height="150" fill="#050303" />
        <rect x="690" y="240" width="120" height="150" fill="url(#fire)" />
        <path d="M730 380 q8 -40 20 -20 q8 -30 20 0 q10 -10 14 20z" fill="#ff9a4a" opacity="0.75" className="flicker" />
        <rect x="640" y="140" width="220" height="20" fill="#3a2a1a" stroke="#c9a96a" strokeOpacity="0.35" />
        {/* clock, candlesticks, log book */}
        <rect x="680" y="108" width="44" height="32" rx="4" fill="#4a3a1e" stroke="#c9a96a" strokeOpacity="0.6" />
        <circle cx="702" cy="124" r="11" fill="#e8dfca" opacity="0.85" />
        <line x1="702" y1="124" x2="702" y2="116" stroke="#000" strokeWidth="1.5" />
        <line x1="702" y1="124" x2="708" y2="124" stroke="#000" strokeWidth="1.5" />
        <rect x="750" y="124" width="52" height="16" fill="#1f2a24" stroke="#e4d3a8" strokeOpacity="0.4" />
        <rect x="652" y="112" width="6" height="28" fill="#c9a96a" opacity="0.7" />
        <rect x="838" y="112" width="6" height="28" fill="#c9a96a" opacity="0.7" />
      </g>

      {/* body in chair, behind desk */}
      <g>
        <path d="M456 250 C450 330 452 390 470 400 L570 400 C586 380 584 320 570 250Z" fill="#2a1a14" stroke="#000" strokeOpacity="0.6" />
        <ellipse cx="520" cy="270" rx="32" ry="26" fill="#14100e" />
        <path d="M520 296 C500 330 500 368 506 384 C522 392 540 392 550 384 C552 360 548 326 520 296Z" fill="#e8dfca" opacity="0.14" />
        <path d="M486 372 C480 360 486 330 500 320" fill="none" stroke="#7a1d2e" strokeWidth="3" opacity="0.6" />
      </g>

      {/* desk */}
      <g>
        <polygon points="340,380 740,380 764,410 316,410" fill="#5a4230" />
        <polygon points="340,380 740,380 740,384 340,384" fill="#7a5a3a" opacity="0.7" />
        <rect x="330" y="410" width="420" height="124" fill="url(#wood)" stroke="#000" strokeOpacity="0.5" />
        <rect x="346" y="424" width="120" height="44" fill="#2c1d12" stroke="#c9a96a" strokeOpacity="0.25" />
        <rect x="346" y="474" width="120" height="44" fill="#2c1d12" stroke="#c9a96a" strokeOpacity="0.25" />
        <rect x="396" y="440" width="22" height="8" rx="2" fill="#c9a96a" opacity="0.7" />
        <rect x="396" y="490" width="22" height="8" rx="2" fill="#c9a96a" opacity="0.7" />
        <rect x="474" y="424" width="260" height="94" fill="#1c130c" stroke="#000" strokeOpacity="0.3" />
        {/* blotter */}
        <polygon points="500,388 580,388 586,404 494,404" fill="#e8dfca" opacity="0.75" />
        <path d="M510 395 h60 M510 399 h40" stroke="#6b1d2e" strokeWidth="1.2" opacity="0.6" />
        {/* brandy glass + decanter */}
        <g>
          <rect x="414" y="352" width="18" height="32" rx="4" fill="#b8793a" opacity="0.5" stroke="#e8dfca" strokeOpacity="0.7" />
          <rect x="440" y="362" width="4" height="20" fill="#e8dfca" opacity="0.6" />
          <path d="M432 360 q14 -6 28 0 q-2 20 -14 22 q-12 -2 -14 -22z" fill="#e8dfca" opacity="0.28" stroke="#e8dfca" strokeOpacity="0.8" />
        </g>
        {/* lamp */}
        <path d="M382 384 v-34 M366 350 q16 -26 32 0z" stroke="#c9a96a" strokeWidth="2" fill="#2e5a44" />
        {/* ledger + folder */}
        <polygon points="590,382 650,382 656,402 584,402" fill="#e8dfca" opacity="0.7" />
        <line x1="620" x2="620" y1="382" y2="402" stroke="#000" strokeOpacity="0.4" />
        <rect x="660" y="384" width="52" height="16" fill="#c9a96a" opacity="0.7" />
        {/* portfolio */}
        <polygon points="670,380 716,380 720,392 666,392" fill="#3a1620" stroke="#c9a96a" strokeOpacity="0.5" />
      </g>
      {/* desk lamp glow */}
      <rect x="0" y="0" width="1000" height="600" fill="url(#lamp)" />

      {/* typewriter stand */}
      <g>
        <rect x="190" y="400" width="124" height="14" fill="#3a2a1a" />
        <rect x="200" y="414" width="8" height="90" fill="#2a1d12" />
        <rect x="296" y="414" width="8" height="90" fill="#2a1d12" />
        <rect x="204" y="378" width="96" height="24" rx="4" fill="#15131a" stroke="#c9a96a" strokeOpacity="0.4" />
        <rect x="214" y="364" width="74" height="16" fill="#e8dfca" opacity="0.75" />
        <circle cx="222" cy="390" r="2" fill="#c9a96a" /><circle cx="236" cy="390" r="2" fill="#c9a96a" /><circle cx="250" cy="390" r="2" fill="#c9a96a" /><circle cx="264" cy="390" r="2" fill="#c9a96a" /><circle cx="278" cy="390" r="2" fill="#c9a96a" />
      </g>

      {/* waste basket */}
      <g>
        <path d="M312 482 h40 l-5 40 h-30z" fill="#2c1d12" stroke="#c9a96a" strokeOpacity="0.35" />
        <path d="M318 482 l6 -10 6 8 5 -8 8 10" fill="#e8dfca" opacity="0.6" />
      </g>

      {/* armchair */}
      <g>
        <path d="M720 440 C716 410 730 400 760 400 L830 400 C850 400 856 420 852 448 L858 520 C858 548 846 556 824 556 L748 556 C722 556 716 540 720 520Z" fill="#3a1620" stroke="#000" strokeOpacity="0.5" />
        <path d="M740 440 C760 432 820 432 836 440 L836 480 C820 488 756 488 742 480Z" fill="#4a1c28" />
        <rect x="716" y="540" width="10" height="24" fill="#1a0d08" />
        <rect x="848" y="540" width="10" height="24" fill="#1a0d08" />
        <circle cx="790" cy="552" r="3" fill="#e4d3a8" opacity="0.8" />
      </g>

      {/* side table */}
      <g>
        <ellipse cx="925" cy="396" rx="48" ry="10" fill="#4a3524" />
        <rect x="922" y="404" width="6" height="110" fill="#2a1d12" />
        <ellipse cx="925" cy="516" rx="26" ry="5" fill="#2a1d12" />
        <rect x="896" y="372" width="48" height="22" fill="#0f0f12" stroke="#c9a96a" strokeOpacity="0.4" transform="rotate(-6 920 384)" />
      </g>

      {/* vignette */}
      <rect width="1000" height="600" fill="black" opacity="0.15" />
    </svg>
  );
}
