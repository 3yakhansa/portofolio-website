import { useEffect, useState } from 'react'
import { links, cv, experience, skills, certificates } from './data.js'
import Scene from './Scene.jsx'
import { projects } from './projects.js'
import { AeroDefs, Aquarium, Bubbles, Meadow, icons } from './Aero.jsx'

const nav = ['projects', 'about', 'skills', 'experience', 'contact']
const wrap = 'mx-auto w-[min(70rem,100%-2.5rem)]'
const section = `${wrap} pt-24`
// Panel behind Projects, About, Skills and Experience: change size, spacing and shadow here.
const panel = `${wrap} mt-20 py-8 px-[clamp(1rem,3vw,2.5rem)] rounded-[2rem] bg-[#f0fcff]/84 border border-white shadow-[0_24px_60px_rgb(11_55_90/.25)]`
// Boxes in the Skills section. The name skill-box is used by main.jsx for the scroll animation.
const skillBox = 'skill-box bg-white border border-[#a9def2] rounded-[1.25rem] px-5 py-[1.1rem] shadow-[0_14px_28px_rgb(20_80_120/.28),0_3px_8px_rgb(20_80_120/.18),inset_0_-3px_0_#bdedf2] transition hover:-translate-y-1 hover:shadow-[0_22px_38px_rgb(20_80_120/.34),inset_0_-3px_0_#65b9e8]'
const cardHover = 'transition hover:-translate-y-1.5 hover:shadow-[0_28px_55px_-12px_rgb(25_70_91/.3)]'
const btn = 'inline-block rounded-full px-6 py-3 font-semibold transition hover:-translate-y-0.5 active:scale-95'
const solid = `${btn} bg-ocean text-white`
const soft = `${btn} glass`

const Title = ({ icon, children, className = '' }) => (
  <div className={`flex items-center gap-4 mb-8 ${className}`}>{icons[icon]}<h2 className="text-4xl sm:text-5xl">{children}</h2></div>
)
const Tags = ({ list, chip = '' }) => (
  <ul className="flex flex-wrap gap-2">
    {list.map((t) => <li key={t} className={`rounded-full bg-aqua/70 border border-white px-3 py-1 text-sm font-tech ${chip}`}>{t}</li>)}
  </ul>
)
const Shot = ({ file, caption, className = '' }) => (
  <figure className={className}>
    <a href={`./projects/${file}.webp`} target="_blank" rel="noreferrer" className="block overflow-hidden rounded-2xl border border-white bg-white shadow-lg">
      <img src={`./projects/${file}.webp`} alt={caption} loading="lazy" width="1400" height="605" className="w-full h-auto transition duration-500 hover:scale-[1.02]" />
    </a>
    <figcaption className="mt-2 text-sm">{caption}</figcaption>
  </figure>
)
const GitHub = ({ href }) => <a href={href} target="_blank" rel="noreferrer" className={`${solid} mt-6`}>View on GitHub</a>

// Highlights the nav link of the section currently on screen.
function useCurrent() {
  const [current, setCurrent] = useState('')
  useEffect(() => {
    const update = () => {
      const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4
      const passed = nav.filter((id) => document.getElementById(id).getBoundingClientRect().top < innerHeight * 0.4)
      setCurrent(atEnd ? nav.at(-1) : passed.at(-1) || '')
    }
    update()
    addEventListener('scroll', update, { passive: true })
    return () => removeEventListener('scroll', update)
  }, [])
  return current
}

export default function App() {
  const current = useCurrent()
  const [featured, second] = projects
  return (
    <>
      <AeroDefs />
      <Scene />
      <Bubbles />
      <header className="fixed inset-x-0 top-3 z-10 px-3">
        <nav aria-label="Main" className="glass mx-auto max-w-4xl rounded-3xl p-2 flex flex-wrap items-center justify-center gap-1 text-sm sm:text-base">
          <a href="#home" className="font-display text-2xl px-3 sm:mr-auto">Triya</a>
          {nav.map((id) => (
            <a key={id} href={`#${id}`} aria-current={current === id ? 'location' : undefined}
              className={`rounded-full px-2.5 sm:px-4 py-1.5 capitalize font-semibold transition ${current === id ? 'bg-ocean text-white' : 'hover:bg-aqua'}`}>{id}</a>
          ))}
        </nav>
      </header>

      <main id="main">
        <section id="home" className={`${wrap} min-h-svh grid md:grid-cols-5 gap-6 md:gap-10 content-center items-center pt-32 pb-12`}>
          <div className="order-2 md:order-1 md:col-span-3 glass rounded-[2rem] p-5 sm:p-8">
            <p className="hero-in font-display text-2xl sm:text-3xl">Triya Khairun Nisa</p>
            <p className="hero-in label mt-1" style={{ animationDelay: '.1s' }}>AI Engineer / Web Developer</p>
            <h1 className="text-[2.5rem] sm:text-7xl mt-4 leading-[1.05]">
              {['Where Intuitive', 'Design Meets', 'Applied AI.'].map((line, i) => (
                <span key={line} className="line" style={{ animationDelay: `${0.2 + i * 0.12}s` }}>{line} </span>
              ))}
            </h1>
            <p className="hero-in mt-5 text-lg max-w-md" style={{ animationDelay: '.5s' }}>I'm an Informatics student who builds websites and AI services with care. Open to internships.</p>
            <div className="hero-in mt-8 flex flex-wrap gap-3" style={{ animationDelay: '.65s' }}>
              <a href="#projects" className={solid}>Explore my work</a>
              <a href="#contact" className={soft}>Contact me</a>
              <a href={cv} download className={soft}>Download CV</a>
            </div>
          </div>
          <div className="order-1 md:order-2 md:col-span-2 mx-auto"><Aquarium /></div>
        </section>

        <section id="projects" className={panel}>
          <Title icon="projects">Selected projects</Title>

          <article className={`card ${cardHover} rounded-[2rem] border border-white p-5 sm:p-8 shadow-2xl shadow-ocean/15 hover:shadow-ocean/30 bg-linear-to-br from-white/90 via-aqua/70 to-skyblue/50`}>
            <h3 className="font-display text-3xl">{featured.title}</h3>
            <p className="mt-1">{featured.role}</p>
            <div className="grid lg:grid-cols-5 gap-8 mt-6 items-start">
              <div className="lg:col-span-3 space-y-5">{featured.shots.map(([f, c]) => <Shot key={f} file={f} caption={c} />)}</div>
              <div className="lg:col-span-2">
                <ul className="list-disc pl-5 space-y-2">{featured.points.map((t) => <li key={t}>{t}</li>)}</ul>
                {featured.challenge && (
                  <div className="mt-5 rounded-2xl bg-white/70 border border-white p-4">
                    <h4 className="font-semibold">Hardest challenge</h4>
                    <p>{featured.challenge}</p>
                    {featured.solution && <p className="mt-2">{featured.solution}</p>}
                  </div>
                )}
              </div>
            </div>
            <div className="mt-6"><Tags list={featured.tags} /></div>
            <GitHub href={featured.repo} />
          </article>

          <article className={`card ${cardHover} mt-8 rounded-[2rem] bg-white border border-aqua p-5 sm:p-8`}>
            <h3 className="font-display text-3xl">{second.title}</h3>
            <p className="mt-1">{second.role}</p>
            <ol className="grid md:grid-cols-3 gap-4 mt-5">
              {second.points.map((t, i) => <li key={t} className="border-t-2 border-leaf pt-3"><span className="font-tech">Step {i + 1}</span><p>{t}</p></li>)}
            </ol>
            <div className="grid sm:grid-cols-2 gap-5 my-6 items-start">{second.shots.map(([f, c]) => <Shot key={f} file={f} caption={c} />)}</div>
            <Tags list={second.tags} />
            {second.repo && <GitHub href={second.repo} />}
          </article>
        </section>

        <section id="about" className={panel}>
          <Title icon="about">About me</Title>
          <div className="grid md:grid-cols-[18rem_1fr] gap-10 items-center">
            <img src="./me-portrait.jpg" alt="Triya Khairun Nisa" width="600" height="750" loading="lazy" className="w-56 md:w-full mx-auto aspect-[4/5] object-cover rounded-t-full rounded-b-3xl border-4 border-white shadow-xl" />
            <div>
              <p className="font-display text-2xl sm:text-3xl leading-snug">I'm Triya Khairun Nisa, and I'm still learning. That's the part I enjoy.</p>
              <p className="mt-4 text-lg">I study Informatics at Mulawarman University. I like making websites, and I want to learn how to make sure AI is used in the right direction.</p>
              <h3 className="font-display text-2xl mt-8 mb-2">What I'm learning now</h3>
              <ul>
                {[
                  ['Generative AI and machine learning', 'through the Asah cohort led by Dicoding'],
                  ['Prompt engineering and software development', 'and practising them in team projects'],
                  ['German and English', 'German at A2 so far, English still improving'],
                ].map(([what, how]) => (
                  <li key={what} className="border-t-2 border-leaf py-3"><strong>{what}</strong>, {how}.</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="skills" className={panel}>
          <Title icon="skills">Skills and certificates</Title>
          <div className="grid sm:grid-cols-2 gap-x-10 gap-y-8">
            {Object.entries(skills).map(([group, list]) => (
              <div key={group} className={skillBox}><h3 className="font-display text-2xl mb-3">{group}</h3><Tags list={list} chip="shadow-[0_3px_8px_rgb(20_80_120/.25)] transition hover:-translate-y-0.5" /></div>
            ))}
          </div>
          <h3 className="font-display text-2xl mt-12 mb-3">Certificates</h3>
          <ul className="grid sm:grid-cols-2 gap-4">
            {certificates.map((c) => (
              <li key={c.name} className={skillBox}>
                {c.url ? (
                  <a href={c.url} target="_blank" rel="noreferrer" className="block underline underline-offset-4">
                    {c.name}
                  </a>
                ) : (
                  c.name
                )}
              </li>
            ))}
          </ul>
        </section>

        <section id="experience" className={panel}>
          <Title icon="experience">Experience</Title>
          <ol className="timeline relative pl-8 space-y-8">
            {experience.map(([when, role, place, text]) => (
              <li key={role} className="relative grid md:grid-cols-[13rem_1fr] md:gap-6 before:absolute before:-left-8 before:top-2 before:size-3.5 before:rounded-full before:bg-leaf before:border-2 before:border-ocean">
                <p className="font-tech">{when}</p>
                <div>
                  <h3 className="font-display text-2xl">{role}</h3>
                  <p className="font-semibold">{place}</p>
                  <p className="mt-1 max-w-xl">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="contact" className={`${section} text-center pb-6`}>
          <div className={`card ${cardHover} glass rounded-[2rem] px-5 py-14`}>
            <Title icon="contact" className="justify-center">Let's connect</Title>
            <p className="text-lg">I'm open to internship opportunities.</p>
            <a href={`mailto:${links.email}`} className="block my-6 font-display text-2xl sm:text-4xl underline underline-offset-8 break-all">{links.email}</a>
            <div className="flex flex-wrap justify-center gap-3">
              <a href={links.github} target="_blank" rel="noreferrer" className={soft}>GitHub</a>
              <a href={links.linkedin} target="_blank" rel="noreferrer" className={soft}>LinkedIn</a>
              <a href={cv} download className={solid}>Download CV</a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <Meadow />
        <div className="bg-[#d2f59a] text-center pb-6"><button type="button" data-replay className="underline">Replay intro</button></div>
      </footer>
    </>
  )
}
