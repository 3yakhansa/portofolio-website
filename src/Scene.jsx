// Original animated background: sky, sun, city and sea. Purely decorative.
const Cloud = ({ top, size, time, start }) => (
  <svg viewBox="0 0 200 90" className="cloud" style={{ top, width: size, animationDuration: `${time}s`, animationDelay: `-${start}s` }}>
    <path d="M22 82C2 82-2 55 22 52c-2-22 28-32 42-17C70 4 124 0 134 34c24-16 50 2 40 22 30-2 32 26 4 26z" fill="url(#gCloud)" />
  </svg>
)

const Angelfish = ({ top, size, time, start, reverse }) => (
  <div className={`swimmer ${reverse ? 'reverse' : ''}`} style={{ top, width: size, animationDuration: `${time}s`, animationDelay: `-${start}s` }}>
    <svg viewBox="0 0 120 100" className="wiggle">
      <path d="M26 50 2 30q10 20 0 40z" fill="#ffd93b" />
      <path d="M44 28Q50 0 30 2q34 0 48 28zM44 72q6 28-14 26 34 0 48-28z" fill="#ffd93b" />
      <ellipse cx="66" cy="50" rx="44" ry="28" fill="#fff" />
      <path d="M46 26q-10 24 0 48l12 3q-10-27 0-54zM76 23q-8 27 0 54l10-3q-7-24 0-48z" fill="#ffd93b" />
      <path d="M58 23q-10 27 0 54M88 27q-8 23 0 46" fill="none" stroke="#14334a" strokeWidth="6" />
      <ellipse cx="68" cy="36" rx="32" ry="11" fill="url(#gShine)" />
      <circle cx="96" cy="45" r="6" fill="#fff" stroke="#14334a" strokeWidth="2" /><circle cx="97.5" cy="45" r="3" fill="#14334a" />
    </svg>
  </div>
)

// [x, width, height] of each tower
const towers = [[20, 44, 90], [70, 62, 118], [140, 52, 190], [200, 40, 100], [250, 56, 140], [330, 46, 80], [390, 38, 160], [1010, 50, 96], [1070, 40, 150], [1120, 58, 112], [1190, 44, 74]]

export default function Scene() {
  return (
    <div className="scene" aria-hidden="true">
      <svg width="0" height="0" className="absolute">
        <defs>
          <linearGradient id="gCloud" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#d6efff" /></linearGradient>
          <linearGradient id="gTower" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d9f6ff" /><stop offset=".5" stopColor="#6fc3ee" /><stop offset="1" stopColor="#2f8ed0" /></linearGradient>
          <radialGradient id="gGlobe" cx=".4" cy=".35" r=".7"><stop offset="0" stopColor="#e6fdff" /><stop offset=".55" stopColor="#4fc4ee" /><stop offset="1" stopColor="#1576c4" /></radialGradient>
          <linearGradient id="gDisc" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" /><stop offset=".3" stopColor="#a8e6ff" /><stop offset=".55" stopColor="#d9ffb8" /><stop offset=".75" stopColor="#ffe6fb" /><stop offset="1" stopColor="#9fd8ff" /></linearGradient>
        </defs>
      </svg>

      <div className="sun -top-[14vmax] -right-[10vmax] size-[34vmax] rounded-full" />
      <svg className="top-[8%] right-[4%] w-[min(46rem,90vw)] -rotate-14" viewBox="0 0 400 160"><ellipse cx="200" cy="80" rx="190" ry="55" fill="none" stroke="#fff" strokeWidth="3" opacity=".7" /></svg>
      <Cloud top="9%" size="22rem" time={90} start={20} />
      <Cloud top="27%" size="15rem" time={70} start={50} />
      <Cloud top="38%" size="26rem" time={120} start={95} />

      <svg viewBox="0 0 100 100" className="globe top-[12%] left-[3%] w-[clamp(4rem,11vw,10rem)]">
        <circle cx="50" cy="50" r="47" fill="url(#gGlobe)" stroke="#fff" strokeWidth="1.5" />
        <path d="M20 22q16-14 30-8l-4 9 9 6-11 10-3 12-9-5-2-10-12-4zM47 53q14-3 17 9l-8 9-4 16-7-12-3-11zM68 24q13 3 21 17l-8 6-7-9-9-2z" fill="#fff" opacity=".9" />
        <ellipse cx="44" cy="22" rx="28" ry="14" fill="url(#gShine)" />
      </svg>
      <svg viewBox="0 0 100 100" className="disc top-[33%] right-[3%] w-[clamp(3.5rem,8vw,7rem)]">
        <circle cx="50" cy="50" r="47" fill="url(#gDisc)" stroke="#fff" strokeWidth="2" />
        <path d="M50 50 92 30a47 47 0 0 1 3 30zM50 50 8 70a47 47 0 0 1-3-30z" fill="#fff" opacity=".55" />
        <circle cx="50" cy="50" r="15" fill="#eaf8ff" stroke="#8fc9e8" /><circle cx="50" cy="50" r="7" fill="#19465b" />
      </svg>

      <svg className="left-0 bottom-[38%] w-full h-[24vh]" viewBox="0 0 1200 200" preserveAspectRatio="xMidYMax slice">
        {towers.map(([x, w, h]) => (
          <g key={x}>
            <rect x={x} y={200 - h} width={w} height={h} rx="5" fill="url(#gTower)" />
            <path d={Array.from({ length: Math.floor(h / 14) }, (_, i) => `M${x + 5} ${212 - h + i * 14}h${w - 10}`).join('')} stroke="#fff" strokeWidth="2" opacity=".55" />
          </g>
        ))}
        <path d="M0 200v-14q20-22 40 0 24-26 50 0 20-20 42 0 28-24 54 0 22-22 46 0 26-20 50 0 24-24 52 0 20-18 40 0 30-22 58 0v14zM960 200v-12q22-22 46 0 26-24 52 0 22-20 44 0 26-24 50 0 24-18 48 0v12z" fill="#4fae45" />
      </svg>

      <div className="sea inset-x-0 bottom-0 h-[38%] overflow-hidden">
        <div className="caustics" />
        <Angelfish top="24%" size="8.5rem" time={34} start={6} />
        <Angelfish top="56%" size="5rem" time={26} start={17} />
        <Angelfish top="70%" size="6.5rem" time={42} start={30} reverse />
        <Angelfish top="38%" size="3.5rem" time={30} start={2} reverse />
      </div>
      <svg className="waves left-0 bottom-[calc(38%-22px)] w-[200%] h-11" viewBox="0 0 2400 60" preserveAspectRatio="none">
        <path d="M0 30q150-30 300 0t300 0 300 0 300 0 300 0 300 0 300 0 300 0v30H0z" fill="#8fe3f7" opacity=".75" />
        <path d="M0 30q150-30 300 0t300 0 300 0 300 0 300 0 300 0 300 0 300 0" fill="none" stroke="#fff" strokeWidth="4" />
      </svg>
    </div>
  )
}
