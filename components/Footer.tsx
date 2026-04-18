export default function Footer() {
  const currentYear = new Date().getFullYear()
  return (
    <footer className="border-t border-gray-100 mt-20">
      <div className="container-custom py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">
            © {currentYear} My Creative Work. All rights reserved.
          </p>
          <p className="text-sm text-gray-500">
            Crafted with passion ✨
          </p>
        </div>
      </div>
    </footer>
  )
}