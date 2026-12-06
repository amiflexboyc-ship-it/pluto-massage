import { Clock3, Heart, ShieldCheck } from 'lucide-react'
import BookingForm from '../components/BookingForm'
import SectionTitle from '../components/SectionTitle'

export default function Booking() {
  return (
    <section className="section-space bg-sage/20">
      <div className="site-container">
        <div className="grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:sticky lg:top-28">
            <SectionTitle eyebrow="A moment for you" title="Let’s find your time." description="Tell us what you have in mind and we’ll help make space for it." />
            <div className="mt-8 space-y-5">
              <div className="flex gap-3 text-sm leading-6 text-ink/65"><Clock3 size={19} className="mt-0.5 shrink-0 text-forest" /><span>Sessions are by appointment so your time can feel unhurried.</span></div>
              <div className="flex gap-3 text-sm leading-6 text-ink/65"><Heart size={19} className="mt-0.5 shrink-0 text-forest" /><span>Share your preferences or ask a question in the notes.</span></div>
              <div className="flex gap-3 text-sm leading-6 text-ink/65"><ShieldCheck size={19} className="mt-0.5 shrink-0 text-forest" /><span>Your comfort and boundaries always come first.</span></div>
            </div>
          </div>
          <BookingForm />
        </div>
      </div>
    </section>
  )
}
