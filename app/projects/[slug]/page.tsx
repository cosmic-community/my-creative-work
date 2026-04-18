// app/projects/[slug]/page.tsx
import { getProjectBySlug, getAllProjects, getMetafieldValue } from '@/lib/cosmic'
import { notFound } from 'next/navigation'
import Link from 'next/link'

export async function generateStaticParams() {
  const projects = await getAllProjects()
  return projects.map((project) => ({
    slug: project.slug,
  }))
}

export default async function ProjectPage({ 
  params 
}: { 
  params: Promise<{ slug: string }> 
}) {
  const { slug } = await params
  const project = await getProjectBySlug(slug)

  if (!project) {
    notFound()
  }

  const title = getMetafieldValue(project.metadata?.project_title) || project.title
  const shortDescription = getMetafieldValue(project.metadata?.short_description)
  const fullDescription = getMetafieldValue(project.metadata?.full_description)
  const category = getMetafieldValue(project.metadata?.category)
  const projectUrl = getMetafieldValue(project.metadata?.project_url)
  const completionDate = getMetafieldValue(project.metadata?.completion_date)
  const featuredImage = project.metadata?.featured_image
  const gallery = project.metadata?.gallery

  const formattedDate = completionDate 
    ? new Date(completionDate).toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'long' 
      })
    : ''

  return (
    <article className="animate-fade-in">
      <div className="container-custom pt-8 md:pt-12">
        <Link 
          href="/projects" 
          className="inline-flex items-center text-sm text-gray-600 hover:text-gray-900 mb-8 transition-colors"
        >
          ← Back to Projects
        </Link>

        <header className="max-w-4xl mb-12">
          {category && (
            <p className="text-sm font-medium text-accent uppercase tracking-wider mb-4">
              {category}
            </p>
          )}
          <h1 className="heading-xl text-gray-900 mb-6">
            {title}
          </h1>
          {shortDescription && (
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
              {shortDescription}
            </p>
          )}

          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm">
            {formattedDate && (
              <div>
                <span className="text-gray-500">Completed: </span>
                <span className="text-gray-900 font-medium">{formattedDate}</span>
              </div>
            )}
            {projectUrl && (
              <div>
                <a 
                  href={projectUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-accent hover:text-accent-dark font-medium"
                >
                  Visit Project →
                </a>
              </div>
            )}
          </div>
        </header>
      </div>

      {featuredImage && (
        <div className="container-custom mb-12 md:mb-16">
          <div className="rounded-2xl overflow-hidden bg-gray-100">
            <img
              src={`${featuredImage.imgix_url}?w=2400&h=1600&fit=crop&auto=format,compress`}
              alt={title}
              width={1600}
              height={900}
              className="w-full h-auto"
            />
          </div>
        </div>
      )}

      {fullDescription && (
        <div className="container-custom mb-12 md:mb-16">
          <div className="max-w-3xl">
            <div 
              className="prose prose-lg max-w-none text-gray-700 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: fullDescription }}
            />
          </div>
        </div>
      )}

      {gallery && Array.isArray(gallery) && gallery.length > 0 && (
        <div className="container-custom pb-16 md:pb-24">
          <h2 className="heading-md text-gray-900 mb-8">Gallery</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {gallery.map((item, idx) => {
              if (!item || !item.image) return null
              return (
                <div key={idx} className="rounded-2xl overflow-hidden bg-gray-100">
                  <img
                    src={`${item.image.imgix_url}?w=1600&h=1200&fit=crop&auto=format,compress`}
                    alt={item.caption || `Gallery image ${idx + 1}`}
                    width={800}
                    height={600}
                    className="w-full h-auto"
                  />
                  {item.caption && (
                    <p className="p-4 text-sm text-gray-600">{item.caption}</p>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      )}
    </article>
  )
}