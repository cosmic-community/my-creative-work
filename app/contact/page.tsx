import { getContact, getMetafieldValue } from '@/lib/cosmic'

export const metadata = {
  title: 'Contact | My Creative Work',
  description: 'Get in touch for collaborations and inquiries',
}

export default async function ContactPage() {
  const contact = await getContact()

  const email = contact ? getMetafieldValue(contact.metadata?.email) : ''
  const phone = contact ? getMetafieldValue(contact.metadata?.phone) : ''
  const location = contact ? getMetafieldValue(contact.metadata?.location) : ''
  const socialLinks = contact?.metadata?.social_links || {}

  const socialEntries = Object.entries(socialLinks).filter(
    ([, value]) => value && typeof value === 'string'
  ) as [string, string][]

  return (
    <div className="container-custom py-12 md:py-20 animate-fade-in">
      <div className="max-w-3xl">
        <p className="text-sm font-medium text-accent uppercase tracking-wider mb-4">
          Get in Touch
        </p>
        <h1 className="heading-xl text-gray-900 mb-6">
          Let's create something amazing together.
        </h1>
        <p className="text-lg md:text-xl text-gray-600 leading-relaxed mb-12">
          Have a project in mind? I'd love to hear about it. Reach out through any of the channels below.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {email && (
            <div className="border-l-2 border-accent pl-6">
              <p className="text-sm uppercase tracking-wider text-gray-500 mb-2">
                Email
              </p>
              <a 
                href={`mailto:${email}`} 
                className="text-lg md:text-xl font-medium text-gray-900 hover:text-accent transition-colors break-all"
              >
                {email}
              </a>
            </div>
          )}

          {phone && (
            <div className="border-l-2 border-accent pl-6">
              <p className="text-sm uppercase tracking-wider text-gray-500 mb-2">
                Phone
              </p>
              <a 
                href={`tel:${phone}`} 
                className="text-lg md:text-xl font-medium text-gray-900 hover:text-accent transition-colors"
              >
                {phone}
              </a>
            </div>
          )}

          {location && (
            <div className="border-l-2 border-accent pl-6">
              <p className="text-sm uppercase tracking-wider text-gray-500 mb-2">
                Location
              </p>
              <p className="text-lg md:text-xl font-medium text-gray-900">
                {location}
              </p>
            </div>
          )}
        </div>

        {socialEntries.length > 0 && (
          <div>
            <h2 className="heading-md text-gray-900 mb-6">
              Find me online
            </h2>
            <div className="flex flex-wrap gap-3">
              {socialEntries.map(([platform, url]) => (
                <a
                  key={platform}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 bg-gray-900 text-white rounded-full font-medium hover:bg-gray-800 transition-colors capitalize"
                >
                  {platform}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}