import { ArrowRight, Check, Flower2, HeartHandshake, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import Hero from '../components/Hero'
import SectionTitle from '../components/SectionTitle'
import ServiceCard from '../components/ServiceCard'
import { services } from '../data/services'
import { testimonials } from '../data/testimonials'

const values = [
  { icon: HeartHandshake, title: 'Care that listens', text: 'Every session begins with you: how you feel, what you need, and what would help.' },
  { icon: Flower2, title: 'Room to exhale', text: 'A calm, welcoming space where you can set the day down for a little while.' },
  { icon: Sparkles, title: 'Thoughtful touch', text: 'Skilled, unhurried bodywork that meets you where you are, every time.' },
]

export default function Home() {
  return (
    <>
      <Hero />

      <section id="welcome" className="section-space">
        <div className="site-container grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="relative">
            <img
              className="h-[420px] w-full rounded-[2rem] object-cover sm:h-[500px]"
              src="/images/about-massage.jpg"
              alt="A serene treatment room with warm, natural textures"
              loading="lazy"
            />
            <div className="absolute -bottom-5 right-4 rounded-2xl bg-sand px-5 py-4 text-forest shadow-lg sm:-right-6 sm:px-7">
              <span className="block font-display text-2xl">Breathe in.</span>
              <span className="mt-1 block text-xs uppercase tracking-widest">Let the rest go.</span>
            </div>
          </div>
          <div className="lg:py-8">
            <SectionTitle eyebrow="Welcome to Pluto" title="A little space to come back to you." />
            <p className="mt-5 leading-8 text-ink/65">
              Life asks a lot of us. Pluto is a gentle invitation to pause—to feel supported, cared for, and at home in your body again.
            </p>
            <p className="mt-4 leading-8 text-ink/65">
              Our massage rituals blend attentive listening with skilled, considered touch. No pressure to be anything but here.
            </p>
            <Link to="/about" className="button button-outline mt-7">
              Get to know us <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section-space bg-sage/25">
        <div className="site-container">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionTitle
              eyebrow="The Pluto feeling"
              title="Care, with room to breathe."
              description="Massage that feels less like another thing on your list, and more like coming home."
            />
            <Link to="/about" className="mb-1 inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-forest">
              Our approach <ArrowRight size={16} />
            </Link>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {values.map(({ icon: Icon, title, text }, index) => (
              <article key={title} className="border-t border-forest/20 pt-6">
                <div className="flex items-center justify-between">
                  <Icon className="text-forest" size={26} strokeWidth={1.5} />
                  <span className="font-display text-sm text-ink/35">0{index + 1}</span>
                </div>
                <h3 className="mt-6 font-display text-2xl text-forest">{title}</h3>
                <p className="mt-3 leading-7 text-ink/60">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="site-container">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <SectionTitle eyebrow="Find your ritual" title="Start where you are." description="Choose the kind of care that sounds right. We’ll take it from there." />
            <Link to="/services" className="mb-1 inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-forest">
              All sessions <ArrowRight size={16} />
            </Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {services.slice(0, 3).map((service) => <ServiceCard key={service.id} service={service} />)}
          </div>
        </div>
      </section>

      <section className="bg-[#263e35] py-20 text-white sm:py-24">
        <div className="site-container">
          <SectionTitle eyebrow="Kind words" title="A softer landing, in their words." centered />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.map((item) => (
              <figure key={item.name} className="rounded-2xl border border-white/15 bg-white/5 p-7">
                <div className="flex gap-1 text-sand" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }, (_, index) => <Check key={index} size={15} strokeWidth={2.5} />)}
                </div>
                <blockquote className="mt-5 font-display text-xl leading-8">“{item.quote}”</blockquote>
                <figcaption className="mt-6 text-xs uppercase tracking-widest text-white/60">
                  {item.name} <span className="px-1 text-sand">·</span> {item.detail}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="site-container">
          <div className="overflow-hidden rounded-[2rem] bg-sand px-7 py-12 text-center sm:px-12 sm:py-16">
            <p className="eyebrow">Whenever you’re ready</p>
            <h2 className="section-heading mx-auto mt-3 max-w-2xl">Your time to pause is waiting.</h2>
            <p className="mx-auto mt-4 max-w-xl leading-7 text-ink/65">Tell us what you need. We’ll help you find a session that feels right.</p>
            <Link to="/booking" className="button button-dark mt-7">
              Request a session <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
