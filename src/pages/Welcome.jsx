import { ArrowRight, HeartHandshake, Leaf, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'

const comforts = [
  { icon: HeartHandshake, title: 'Care that listens', detail: 'Your needs and boundaries guide every session.' },
  { icon: Leaf, title: 'A calmer rhythm', detail: 'Thoughtful bodywork, shaped around you.' },
  { icon: ShieldCheck, title: 'Your private space', detail: 'Member accounts keep your bookings and profile together.' },
]

export default function Welcome() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-forest text-white">
        <img src="/images/hero-massage.jpg" alt="" className="absolute inset-0 -z-20 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#15271f]/90 via-[#15271f]/70 to-[#15271f]/20" />
        <div className="site-container grid min-h-[560px] items-center gap-12 py-16 sm:min-h-[620px] sm:py-20 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="max-w-2xl">
            <p className="eyebrow text-sand">Your member sanctuary</p>
            <h1 className="mt-6 font-display text-5xl leading-[1.08] tracking-tight sm:text-6xl md:text-7xl">
              Find your<br /><span className="italic text-sand">still point.</span>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-8 text-white/80 sm:text-lg">
              Thoughtful massage, personal care, and a little room to come back to yourself. Join Pluto to explore sessions and manage your bookings.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link to="/register" className="button button-light">
                Create your account <ArrowRight size={17} />
              </Link>
              <Link to="/login" className="button border border-white/35 text-white hover:bg-white/10">
                Member log in
              </Link>
            </div>
            <p className="mt-5 text-xs text-white/60">An account and verified email are required to enter the member space.</p>
          </div>
          <div className="hidden rounded-3xl border border-white/20 bg-white/10 p-7 backdrop-blur-sm lg:block">
            <p className="eyebrow text-sand">A softer kind of self-care</p>
            <p className="mt-4 font-display text-3xl leading-snug">Come as you are. Leave with a little more room to breathe.</p>
            <p className="mt-6 text-sm leading-7 text-white/70">Sign in to browse our massage rituals, request an appointment, and keep your care details in one place.</p>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="site-container">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Welcome to Pluto</p>
            <h2 className="section-heading mt-3">Care that makes space for you.</h2>
            <p className="mt-4 leading-7 text-ink/65">Your member account is the doorway to thoughtful massage sessions, appointment requests, and a personal dashboard.</p>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {comforts.map(({ icon: Icon, title, detail }) => (
              <article key={title} className="rounded-2xl bg-sage/25 p-7">
                <Icon size={26} className="text-forest" strokeWidth={1.5} />
                <h3 className="mt-5 font-display text-2xl text-forest">{title}</h3>
                <p className="mt-3 leading-7 text-ink/65">{detail}</p>
              </article>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link to="/register" className="button button-dark">Become a Pluto member <ArrowRight size={17} /></Link>
          </div>
        </div>
      </section>
    </>
  )
}
