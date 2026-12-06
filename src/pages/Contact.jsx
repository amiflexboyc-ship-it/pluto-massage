import { ArrowRight, Instagram, Mail, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import SectionTitle from '../components/SectionTitle'

const contactItems = [
  { icon: MapPin, label: 'Where to find us', detail: 'Our location is shared when your appointment is confirmed.' },
  { icon: Mail, label: 'Say hello', detail: 'Leave a note with your booking request and we’ll be in touch.' },
  { icon: Instagram, label: 'Stay in the loop', detail: 'Follow along for gentle reminders to take a breath.' },
]

export default function Contact() {
  return (
    <>
      <section className="bg-sage/25 py-20 sm:py-24">
        <div className="site-container">
          <SectionTitle eyebrow="We’re here" title="Questions, hopes, or just a hello?" description="We’d love to hear what you need. Share a note when requesting an appointment and we’ll take it from there." />
        </div>
      </section>
      <section className="section-space">
        <div className="site-container grid gap-5 md:grid-cols-3">
          {contactItems.map(({ icon: Icon, label, detail }) => (
            <article key={label} className="rounded-2xl border border-forest/10 p-7">
              <Icon size={25} className="text-forest" strokeWidth={1.5} />
              <h2 className="mt-5 font-display text-xl text-forest">{label}</h2>
              <p className="mt-3 text-sm leading-7 text-ink/65">{detail}</p>
            </article>
          ))}
        </div>
        <div className="site-container mt-10">
          <div className="rounded-[2rem] bg-forest px-7 py-12 text-center text-white sm:px-12">
            <p className="eyebrow text-sand">Whenever you’re ready</p>
            <h2 className="section-heading mx-auto mt-3 max-w-xl">Let’s make a little room for you.</h2>
            <Link to="/booking" className="button button-light mt-7">Request a session <ArrowRight size={17} /></Link>
          </div>
        </div>
      </section>
    </>
  )
}
