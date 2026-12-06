import { Link } from 'react-router-dom'
import { ArrowRight, CircleHelp } from 'lucide-react'
import SectionTitle from '../components/SectionTitle'
import ServiceCard from '../components/ServiceCard'
import { services } from '../data/services'

export default function Services() {
  return (
    <>
      <section className="bg-sage/25 py-20 sm:py-24">
        <div className="site-container">
          <SectionTitle
            eyebrow="Our massage rituals"
            title="Good care begins with what you need."
            description="Every session is a conversation, not a script. These are a few places to begin."
          />
        </div>
      </section>
      <section className="section-space">
        <div className="site-container">
          <div className="grid gap-6 md:grid-cols-3">
            {services.map((service) => <ServiceCard key={service.id} service={service} />)}
          </div>
          <div className="mt-10 flex items-start gap-4 rounded-2xl bg-sage/25 p-6 sm:p-8">
            <CircleHelp className="mt-1 shrink-0 text-forest" size={23} />
            <div>
              <h2 className="font-display text-xl text-forest">Not sure what to choose?</h2>
              <p className="mt-2 leading-7 text-ink/65">That’s completely okay. Share what you’re looking for when you book, and we’ll find the right fit together.</p>
              <Link to="/booking" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-forest">Let’s talk it through <ArrowRight size={16} /></Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
