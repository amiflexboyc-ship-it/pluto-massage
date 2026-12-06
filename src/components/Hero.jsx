import { ArrowDown, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-forest text-white">
      <img
        className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
        src="/images/hero-massage.jpg"
        alt=""
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#15271f]/90 via-[#15271f]/70 to-[#15271f]/15" />
      <div className="site-container flex min-h-[620px] items-center py-24 md:min-h-[690px]">
        <div className="max-w-2xl">
          <p className="eyebrow text-sand">A softer kind of self-care</p>
          <h1 className="mt-6 font-display text-5xl leading-[1.1] tracking-tight sm:text-6xl md:text-7xl">
            Find your<br /><span className="italic text-sand">still point.</span>
          </h1>
          <p className="mt-6 max-w-lg text-base leading-8 text-white/80 sm:text-lg">
            Intentional massage for the days you need to slow down, let go, and come back to yourself.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link to="/booking" className="button button-light">
              Find your session <ArrowRight size={17} />
            </Link>
            <Link to="/services" className="button border border-white/35 text-white hover:bg-white/10">
              Explore our rituals
            </Link>
          </div>
          <a href="#welcome" className="mt-16 inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-white/65 hover:text-white">
            Take a breath <ArrowDown size={14} />
          </a>
        </div>
      </div>
      <div className="absolute bottom-8 right-8 hidden text-right text-xs uppercase tracking-[0.18em] text-white/70 md:block">
        <span className="block text-sand">01 / 03</span>
        A moment for you
      </div>
    </section>
  )
}
