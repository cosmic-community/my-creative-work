import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="container-custom py-32 text-center">
      <h1 className="heading-xl text-gray-900 mb-4">404</h1>
      <p className="text-xl text-gray-600 mb-8">Page not found</p>
      <Link href="/" className="btn-primary">
        Back to home
      </Link>
    </div>
  )
}