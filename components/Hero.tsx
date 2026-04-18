import Link from 'next/link'
import { About } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface HeroProps {
  about: About | null
}

export default function Hero({ about }: HeroProps) {
  const fullName = about ? getMetafieldValue(about.metadata?.full_name) : ''
  const headline = about ? getMetafieldValue(about.metadata?.headline) : ''

  return (
    <section className="container-custom pt-12 md:pt-20 pb-16 md:pb-24">
      <div className="max-w-4xl animate-slide-up">
        <p className="text-sm md:text-base font-medium text-accent uppercase tracking-wider mb-4">
          {fullName ? `Hi, I'm ${fullName}` : 'Welcome'}
        </p>
        <h1 className="heading-xl text-gray-900 mb-6">
          {headline || 'Creating beautiful digital experiences.'}
        </h1>
        <p className="text-lg md:text-xl text-gray-600 max-w-2xl mb-8 leading-relaxed">
          A curated collection of my creative projects, design work, and artistic explorations.
        </p>
        <div className="flex flex-wrap gap-4">
          <Link href="/projects" className="btn-primary">
            View Projects
          </Link>
          <Link href="/about" className="btn-secondary">
            About Me
          </Link>
        </div>
      </div>
    </section>
  )
}