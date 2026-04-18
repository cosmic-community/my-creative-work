import Link from 'next/link'

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="container-custom">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link href="/" className="text-xl md:text-2xl font-bold tracking-tight hover:text-accent transition-colors">
            My Creative Work
          </Link>
          <nav className="flex items-center gap-6 md:gap-8">
            <Link href="/projects" className="text-sm md:text-base font-medium text-gray-700 hover:text-gray-900 transition-colors">
              Projects
            </Link>
            <Link href="/about" className="text-sm md:text-base font-medium text-gray-700 hover:text-gray-900 transition-colors">
              About
            </Link>
            <Link href="/contact" className="text-sm md:text-base font-medium text-gray-700 hover:text-gray-900 transition-colors">
              Contact
            </Link>
          </nav>
        </div>
      </div>
    </header>
  )
}