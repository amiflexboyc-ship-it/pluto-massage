import { ArrowRight, Leaf, ShieldCheck, Waves } from 'lucide-react'
import { Link } from 'react-router-dom'
import SectionTitle from '../components/SectionTitle'

const principles = [
  { icon: Waves, title: 'Slow is welcome here', text: 'There is no need to rush in, rush through, or have the right words. We make space for your pace.' },
  { icon: Leaf, title: 'Your body, your say', text: 'We check in, listen carefully, and adapt. Your comfort and boundaries guide every session.' },
  { icon: ShieldCheck, title: 'Care without judgment', text: 'Come exactly as you are. You deserve thoughtful care on your hard days as much as your easy ones.' },
]

export default function About() {
  return (
    <>
      <section className="bg-sage/25 py-20 sm:py-28">
        <div className="site-container">
          <p className="eyebrow">A note from Pluto</p>
          <h1 className="mt-4 max-w-3xl font-display text-5xl leading-tight text-forest sm:text-6xl">Wellness isn’t another thing to get right.</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-ink/65">It can be as simple as being listened to, having a moment to breathe, and feeling a little more like yourself.</p>
        </div>
      </section>
      <section className="section-space">
        <div className="site-container grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <img
            src="/images/about-massage.jpg"
            alt="Warm wood and soft light in a tranquil wellness space"
            className="h-[420px] w-full rounded-[2rem] object-cover sm:h-[500px]"
            loading="lazy"
          />
          <div>
            <SectionTitle eyebrow="Our way of caring" title="Less fixing. More listening." />
            <p className="mt-5 leading-8 text-ink/65">Pluto was imagined as a softer kind of wellness space. Somewhere you can leave the shoulds at the door and let your own needs take the lead.</p>
            <p className="mt-4 leading-8 text-ink/65">Our work is grounded in attentive, respectful touch and a simple belief: you know your body best. We bring the skill; you bring yourself.</p>
            <Link to="/services" className="button button-outline mt-7">
              Explore our sessions <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
      <section className="section-space bg-cream-deep">
        <div className="site-container">
          <SectionTitle eyebrow="What you can expect" title="A few things we believe." centered />
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {principles.map(({ icon: Icon, title, text }) => (
              <article key={title} className="rounded-2xl bg-white p-7">
                <Icon size={28} className="text-forest" strokeWidth={1.5} />
                <h2 className="mt-5 font-display text-2xl text-forest">{title}</h2>
                <p className="mt-3 leading-7 text-ink/65">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
