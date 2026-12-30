/**
 * The marquee on the lawn — the design's hero illustration.
 *
 * ── IT IS SERVER-RENDERED AND STATIC, NOT BUILT BY SCRIPT ──────────────────
 *
 * The design draws the bunting, the valance and the tables in JavaScript at
 * runtime. Here they are generated ONCE, at module scope, into plain elements:
 * the page is server-rendered, so the whole scene is in the initial HTML, it
 * needs no client bundle, and a reader with JavaScript off still gets the
 * picture. The arithmetic is the design's own, unchanged.
 */
const INK = '#2a1747'
const BUNTING = ['#d02145', '#fff', INK]

/** The marquee's scalloped valance: twelve alternating scallops. */
const VALANCE = Array.from({ length: 12 }, (_, i) => ({
  d: `M${360 + i * 40} 250h40a20 20 0 0 1-40 0z`,
  fill: i % 2 ? '#fff' : '#d02145',
}))

/** Two swags of bunting, each a quadratic curve with twelve flags hung off it. */
const BUNTING_PARTS: { d: string; fill?: string; stroke?: string }[] = []

for (const [x1, y1, x2, y2, sag] of [
  [75, 175, 600, 75, 95],
  [600, 75, 1125, 175, 95],
] as const) {
  const mx = (x1 + x2) / 2
  const my = (y1 + y2) / 2 + sag
  const at = (t: number): [number, number] => [
    (1 - t) ** 2 * x1 + 2 * t * (1 - t) * mx + t * t * x2,
    (1 - t) ** 2 * y1 + 2 * t * (1 - t) * my + t * t * y2,
  ]

  BUNTING_PARTS.push({ d: `M${x1} ${y1}Q${mx} ${my} ${x2} ${y2}`, stroke: INK })

  for (let i = 1; i < 13; i++) {
    const [x, y] = at(i / 13)
    BUNTING_PARTS.push({ d: `M${x - 13} ${y}h26l-13 30z`, fill: BUNTING[i % 3] })
  }
}

/** Two long tables, each with a cloth, legs, a shadow and things on top. */
function Table({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <ellipse cx={x + 120} cy={y + 52} rx="150" ry="9" fill="#0f4229" opacity=".5" />
      <path d={`M${x + 18} ${y}v50M${x + 222} ${y}v50`} stroke={INK} strokeWidth="7" />
      <path
        d={`M${x} ${y}h240l8 24q-20 8-40 0t-40 0-40 0-40 0-40 0-40 0-16 0z`}
        fill="#fff"
      />
      <path d={`M${x - 10} ${y - 6}h260v8H${x - 10}z`} fill="#ffe9a3" />
      {[30, 85, 140, 195].map((d, i) =>
        i % 2 ? (
          <g key={d}>
            <path d={`M${x + d} ${y - 6}v-26h12v26z`} fill="#d02145" />
            <path d={`M${x + d + 3} ${y - 32}v-9h6v9z`} fill="#d02145" />
          </g>
        ) : (
          <g key={d}>
            <path d={`M${x + d - 6} ${y - 6}l3-18h20l3 18z`} fill={INK} />
            <circle cx={x + d} cy={y - 30} r="9" fill="#d02145" />
            <circle cx={x + d + 13} cy={y - 32} r="9" fill="#ffcb2e" />
            <circle cx={x + d + 7} cy={y - 41} r="8" fill="#fff" />
          </g>
        ),
      )}
    </g>
  )
}

export default function HeroScene({ alt }: { alt: string }) {
  return (
    <svg
      viewBox="0 0 1200 480"
      preserveAspectRatio="xMidYMax slice"
      role="img"
      aria-label={alt}
      className="block h-[clamp(240px,38vw,500px)] w-full"
    >
      <defs>
        <linearGradient id="bbd-grass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4fae62" />
          <stop offset="1" stopColor="#1c6b46" />
        </linearGradient>
        <linearGradient id="bbd-sun" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" />
          <stop offset="1" stopColor="#fff0ad" />
        </linearGradient>
      </defs>

      <circle cx="600" cy="290" r="265" fill="url(#bbd-sun)" />
      <path d="M0 330Q170 250 380 318T800 300T1200 322V480H0z" fill="#a5cf6b" />
      <path d="M0 372Q300 318 620 352T1200 350V480H0z" fill="url(#bbd-grass)" />
      <ellipse cx="640" cy="404" rx="300" ry="20" fill="#155237" opacity=".55" />

      {/* The marquee: walls, doorway, roof. */}
      <path d="M388 250H812V400H388z" fill="#fff6d8" />
      <path d="M660 250H812V400H660z" fill="#f3dfa6" />
      <path d="M530 400V292Q600 240 670 292V400z" fill="#5a2a5e" />
      <path d="M530 292Q560 330 536 400H512V262zM670 292Q640 330 664 400H688V262z" fill="#d02145" />
      <g>
        <path d="M600 96Q540 212 360 250H840Q660 212 600 96z" fill="#fff" />
        <path
          d="M600 96Q548 212 428 250H514Q572 200 600 96zM600 96Q592 200 566 250H634Q608 200 600 96zM600 96Q628 200 686 250H772Q652 212 600 96z"
          fill="#d02145"
        />
        <path d="M600 96Q660 212 840 250H700Q640 200 600 96z" fill={INK} opacity=".13" />
      </g>

      <g>{VALANCE.map((v) => <path key={v.d} d={v.d} fill={v.fill} />)}</g>

      {/* Flagpole and pennant. */}
      <path d="M600 98V58" stroke={INK} strokeWidth="5" />
      <path d="M602 58Q628 50 654 66Q628 72 602 84z" fill={INK} />

      {/* The two posts the bunting hangs from. */}
      <path d="M75 400V170M1125 400V170" stroke={INK} strokeWidth="8" strokeLinecap="round" />

      <g>
        {BUNTING_PARTS.map((p, i) => (
          <path
            key={i}
            d={p.d}
            fill={p.fill ?? 'none'}
            stroke={p.stroke}
            strokeWidth={p.stroke ? 3 : undefined}
          />
        ))}
      </g>

      <Table x={130} y={408} />
      <Table x={830} y={408} />
    </svg>
  )
}
