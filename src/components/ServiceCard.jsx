import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function ServiceCard({ service }) {
  return (
    <article className="group overflow-hidden rounded-[1.5rem] bg-white shadow-sm ring-1 ring-forest/5">
      <div className="relative h-64 overflow-hidden bg-sage/30">
        <img
          src={service.image}
          alt={service.imageAlt}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
          loading="lazy"
        />
        <span className="absolute left-5 top-5 rounded-full bg-cream/90 px-3 py-1.5 text-xs font-medium text-forest">
          {service.duration}
        </span>
      </div>
      <div className="p-6 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-2xl text-forest">{service.name}</h3>
          <span className="shrink-0 pt-1 text-sm font-medium text-ink/60">{service.price}</span>
        </div>
        <p className="mt-3 min-h-[3.5rem] text-sm leading-6 text-ink/65">{service.description}</p>
        <Link to="/booking" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-forest">
          Make it yours <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
        </Link>
      </div>
    </article>
  )
}
