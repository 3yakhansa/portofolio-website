// Original Frutiger Aero illustrations, drawn in SVG. Gradients are defined once in <AeroDefs />.
const Grad = ({ id, a, b }) => (
  <linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient>
)
export const AeroDefs = () => (
  <svg width="0" height="0" className="absolute" aria-hidden="true">
    <defs>
      <Grad id="gBlue" a="#2f9fd6" b="#a6ecf5" />
      <Grad id="gGreen" a="#4fae45" b="#d2f59a" />
      <Grad id="gSun" a="#ffb52e" b="#fff3a0" />
      <Grad id="gShine" a="rgba(255,255,255,.95)" b="rgba(255,255,255,0)" />
      <radialGradient id="gWater" cx=".5" cy=".7" r=".7"><stop offset="0" stopColor="#d9fbff" /><stop offset=".65" stopColor="#86d3ee" /><stop offset="1" stopColor="#3f9fd0" /></radialGradient>
    </defs>
  </svg>
)

const Icon = ({ children }) => <svg viewBox="0 0 64 64" className="size-12 sm:size-14 shrink-0 drop-shadow-lg" aria-hidden="true">{children}</svg>
const Shine = ({ cx = 32, cy = 17, rx = 17, ry = 9 }) => <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="url(#gShine)" />
const Tile = ({ fill, children }) => (
  <Icon><rect x="3" y="3" width="58" height="58" rx="18" fill={`url(#${fill})`} stroke="#fff" strokeWidth="2" />{children}<Shine cy={17} rx={25} ry={12} /></Icon>
)
const white = { fill: 'none', stroke: '#fff', strokeWidth: 4, strokeLinecap: 'round', strokeLinejoin: 'round' }

export const icons = {
  projects: <Tile fill="gBlue"><path d="M17 22h11l4 5h15v17H17z" {...white} /></Tile>,
  about: <Tile fill="gGreen"><path d="M17 47c0-18 10-28 31-29-1 19-11 28-25 27M22 43l15-15" {...white} /></Tile>,
  skills: <Tile fill="gBlue"><path d="M32 16c8 10 13 17 13 23a13 13 0 0 1-26 0c0-6 5-13 13-23z" {...white} /></Tile>,
  experience: <Tile fill="gSun"><circle cx="32" cy="34" r="9" {...white} /><path d="M32 15v4M32 49v3M13 34h4M47 34h4M19 21l3 3M45 21l-3 3M19 47l3-3M45 47l-3-3" {...white} /></Tile>,
  contact: <Tile fill="gGreen"><path d="M16 23h32v23H16zM16 24l16 13 16-13" {...white} /></Tile>,
}

const Fish = ({ x, y, s, body, fin, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <g className="swim">
      <path d="M-30 0-52-18q6 18 0 36z" fill={fin} />
      <path d="M-4-18q12-18 24-4z" fill={fin} />
      <ellipse rx="36" ry="21" fill={body} />
      <path d="M-8-20q-8 20 0 40M7-20q-8 20 0 40" fill="none" stroke="#fff" strokeWidth="5" opacity=".75" />
      <ellipse cy="-8" rx="26" ry="9" fill="url(#gShine)" />
      <circle cx="22" cy="-4" r="5.5" fill="#fff" /><circle cx="23.5" cy="-4" r="3" fill="#12303f" />
    </g>
  </g>
)

export const Aquarium = () => (
  <svg viewBox="0 0 300 300" className="aquarium w-48 sm:w-[min(23rem,80vw)] rounded-full shadow-[0_30px_60px_rgb(25_70_91/.28)]" aria-hidden="true">
    <circle cx="150" cy="150" r="140" fill="url(#gWater)" stroke="#fff" strokeWidth="4" />
    <path d="M40 235q55-30 110-8t112-6a140 140 0 0 1-222 14z" fill="url(#gGreen)" />
    <g fill="none" stroke="url(#gGreen)" strokeWidth="10" strokeLinecap="round">
      <path d="M72 238q-18-30 2-52t-2-48" /><path d="M94 236q16-24 0-44" /><path d="M232 232q-16-26 2-46t-2-30" />
    </g>
    <Fish x={172} y={118} s={1.15} body="#1fb6b0" fin="#ffd23f" />
    <Fish x={118} y={192} s={0.7} body="#ffd23f" fin="#4fae45" flip />
    <g fill="#fff" fillOpacity=".35" stroke="#fff" strokeWidth="2">
      <circle cx="222" cy="86" r="9" /><circle cx="236" cy="62" r="5" /><circle cx="70" cy="112" r="6" />
    </g>
    <ellipse cx="128" cy="58" rx="84" ry="38" fill="url(#gShine)" transform="rotate(-18 128 58)" />
  </svg>
)

// [left %, size px, seconds to rise, head start in seconds]
const rising = [[3,64,22,4],[9,22,15,11],[15,40,26,18],[23,16,13,2],[31,30,19,14],[38,88,34,25],[46,18,16,7],[53,36,23,1],[60,14,14,9],[67,52,28,20],[73,24,17,5],[80,72,31,12],[86,18,12,8],[91,44,21,16],[96,28,18,3],[58,60,29,23]]

export const Bubbles = () => (
  <div className="bubbles" aria-hidden="true">
    {rising.map(([left, size, time, start]) => (
      <span key={left} className="bubble" style={{ left: `${left}%`, width: size, height: size, animationDuration: `${time}s`, animationDelay: `-${start}s` }} />
    ))}
  </div>
)

export const Meadow = () => (
  <svg viewBox="0 0 1200 200" preserveAspectRatio="none" className="block w-full h-28 sm:h-44" aria-hidden="true">
    <path d="M0 110Q250 10 560 110T1200 70V200H0z" fill="url(#gGreen)" opacity=".65" />
    <path d="M0 165Q330 75 700 150T1200 135V200H0z" fill="url(#gGreen)" />
  </svg>
)
