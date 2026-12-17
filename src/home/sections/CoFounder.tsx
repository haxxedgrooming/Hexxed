import type { ReactNode } from 'react'
import { Reveal } from '../motion'

type Note = {
  id: string
  name: string
  title: ReactNode
  lead: string
  body: string[]
  quote: string
  img: string
  alt: string
  /** The photo is cut off at the sides and bottom, so feather those edges. */
  cropped?: boolean
}

const NOTES: Note[] = [
  {
    id: 'deepak',
    name: 'Deepak',
    title: <>The responsibility behind the <em>dream.</em></>,
    lead: 'Ideas are easy to believe in. Building them is another story.',
    body: [
      'Behind every decision are risks, sacrifices and responsibilities that rarely make it to the spotlight.',
      'My journey with HAXXED has been about turning belief into reality, making difficult choices, navigating uncertainty and staying committed when things don’t go as planned.',
      'I don’t measure this journey by what we’ve launched, but by what we’ve had to overcome to get here.',
    ],
    quote: 'Because building a brand takes a vision. Building it against all odds takes conviction.',
    img: '/assets/cofounder.webp',
    alt: 'Deepak, co-founder of HAXXED Grooming Co.',
  },
  {
    id: 'anuj',
    name: 'Anuj Sarda',
    title: <>A belief worth <em>building on.</em></>,
    lead: 'I joined HAXXED with a simple belief — men shouldn’t have to compromise on great hairstyling to choose products made with natural, thoughtfully chosen ingredients.',
    body: [
      'I knew building something different wouldn’t be easy, but I believed in the idea and wanted to help make it happen.',
      'My ambition is to make HAXXED one of the first names men think of for hairstyling — a brand built on performance, care and trust.',
    ],
    quote: 'We’re just getting started, and I’m excited about what we can build together.',
    img: '/assets/cofounder2.webp',
    alt: 'Anuj Sarda, co-founder of HAXXED Grooming Co.',
  },
  {
    id: 'roshan',
    name: 'Roshan Mutha',
    title: <>Two minds. One <em>vision.</em></>,
    lead: 'A new definition of men\'s grooming.',
    body: [
      'We started this journey with a simple belief: every man deserves great hair without the complexity.',
      'Our passion for hairstyling and our desire to do things differently inspired us to build a brand that brings quality, confidence, and style together.',
    ],
    quote: 'We\'re not just creating hairstyling products. We\'re building a movement where every man owns his style.',
    img: '/assets/cofounder3.webp',
    alt: 'Roshan Mutha, co-founder of HAXXED Grooming Co.',
    cropped: true,
  },
]

/** The three co-founders in one dark frame: portrait, name and note side by side. */
export function CoFounder() {
  return (
    <section id="cofounders" className="cfs">
      <div className="cfs__panel">
        <Reveal className="cfs__head">
          <div className="eyebrow eyebrow--yellow">The people behind HAXXED</div>
          <h2 className="cfs__h">Meet the <em>co-founders.</em></h2>
        </Reveal>

        <div className="cfs__grid">
          {NOTES.map((n, i) => (
            <Reveal key={n.id} delay={i * 120} className="cfs__card">
              <div className={'cfs__photo' + (n.cropped ? ' cfs__photo--crop' : '')}>
                <span className="cfs__arc" aria-hidden="true" />
                <img src={n.img} alt={n.alt} loading="lazy" />
              </div>
              <div className="cfs__who"><b>{n.name}</b><span>Co-Founder</span></div>
              <h3 className="cfs__title">{n.title}</h3>
              <div className="cfs__body">
                <p className="cfs__lead">{n.lead}</p>
                {n.body.map(p => <p key={p}>{p}</p>)}
              </div>
              <blockquote className="cfs__quote">{n.quote}</blockquote>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
