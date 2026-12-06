import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="site-container flex min-h-[65vh] flex-col items-start justify-center py-20">
      <p className="eyebrow">404 · A little detour</p>
      <h1 className="mt-4 font-display text-5xl text-forest sm:text-6xl">This page wandered off.</h1>
      <p className="mt-4 max-w-lg leading-7 text-ink/65">The page you’re looking for isn’t here, but a calmer moment might be.</p>
      <Link to="/home" className="button button-dark mt-7"><ArrowLeft size={17} /> Back home</Link>
    </section>
  )
}
