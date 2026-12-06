import { ArrowUpRight, Instagram, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Footer() {
  const { user } = useAuth()

  return (
    <footer className="bg-forest text-white">
      <div className="site-container grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr] md:py-16">
        <div>
          <Link to={user?.emailVerified ? '/home' : '/'} className="font-display text-3xl tracking-wide">pluto<span className="text-sand">.</span></Link>
          <p className="mt-4 max-w-sm text-sm leading-7 text-white/65">
            A quieter place to reconnect with your body, soften the noise, and find your still point.
          </p>
        </div>
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-sand">Explore</h2>
          <div className="mt-4 flex flex-col items-start gap-3 text-sm text-white/70">
            <Link className="hover:text-white" to="/about">Our approach</Link>
            <Link className="hover:text-white" to="/services">Massage rituals</Link>
            <Link className="hover:text-white" to="/booking">Request a booking</Link>
          </div>
        </div>
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-sand">Come as you are</h2>
          <p className="mt-4 flex items-start gap-2 text-sm leading-6 text-white/70">
            <MapPin size={17} className="mt-1 shrink-0 text-sand" />
            <span>By appointment<br />Location shared when you book</span>
          </p>
          <a
            className="mt-4 inline-flex items-center gap-2 text-sm text-white/70 transition hover:text-white"
            href="https://www.instagram.com/"
            target="_blank"
            rel="noreferrer"
          >
            <Instagram size={16} /> Instagram <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="site-container flex flex-col gap-2 py-5 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Pluto Massage. A little more room to breathe.</span>
          <span>Made for slower moments.</span>
        </div>
      </div>
    </footer>
  )
}
