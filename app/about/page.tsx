import { getAbout, getMetafieldValue } from '@/lib/cosmic'

export const metadata = {
  title: 'About | My Creative Work',
  description: 'Learn more about me and my creative journey',
}

export default async function AboutPage() {
  const about = await getAbout()

  if (!about) {
    return (
      <div className="container-custom py-20 text-center">
        <h1 className="heading-lg mb-4">About</h1>
        <p className="text-gray-600">About information coming soon.</p>
      </div>
    )
  }

  const fullName = getMetafieldValue(about.metadata?.full_name)
  const headline = getMetafieldValue(about.metadata?.headline)
  const bio = getMetafieldValue(about.metadata?.bio)
  const profilePhoto = about.metadata?.profile_photo
  const skillsRaw = about.metadata?.skills
  const resume = about.metadata?.resume

  let skills: string[] = []
  if (Array.isArray(skillsRaw)) {
    skills = skillsRaw.map(s => getMetafieldValue(s)).filter(Boolean)
  } else if (typeof skillsRaw === 'string' && skillsRaw) {
    skills = skillsRaw.split(',').map(s => s.trim()).filter(Boolean)
  }

  return (
    <div className="container-custom py-12 md:py-20 animate-fade-in">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
        <div className="lg:col-span-1">
          {profilePhoto && (
            <div className="rounded-2xl overflow-hidden bg-gray-100 sticky top-24">
              <img
                src={`${profilePhoto.imgix_url}?w=800&h=1000&fit=crop&auto=format,compress`}
                alt={fullName || 'Profile photo'}
                width={400}
                height={500}
                className="w-full h-auto"
              />
            </div>
          )}
        </div>

        <div className="lg:col-span-2">
          <p className="text-sm font-medium text-accent uppercase tracking-wider mb-4">
            About Me
          </p>
          {fullName && (
            <h1 className="heading-xl text-gray-900 mb-4">
              {fullName}
            </h1>
          )}
          {headline && (
            <p className="text-xl md:text-2xl text-gray-600 mb-8 leading-relaxed">
              {headline}
            </p>
          )}

          {bio && (
            <div 
              className="prose prose-lg max-w-none text-gray-700 leading-relaxed mb-12"
              dangerouslySetInnerHTML={{ __html: bio }}
            />
          )}

          {skills.length > 0 && (
            <div className="mb-12">
              <h2 className="heading-md text-gray-900 mb-6">Skills</h2>
              <div className="flex flex-wrap gap-3">
                {skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-4 py-2 bg-gray-100 text-gray-800 rounded-full text-sm font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {resume && (
            <div>
              <a
                href={resume.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Download Resume
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}