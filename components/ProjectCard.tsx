import Link from 'next/link'
import { Project } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface ProjectCardProps {
  project: Project
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const featuredImage = project.metadata?.featured_image
  const title = getMetafieldValue(project.metadata?.project_title) || project.title
  const description = getMetafieldValue(project.metadata?.short_description)
  const category = getMetafieldValue(project.metadata?.category)

  return (
    <Link href={`/projects/${project.slug}`} className="group block">
      <article className="overflow-hidden rounded-2xl bg-gray-100">
        <div className="relative aspect-[4/3] overflow-hidden bg-gray-200">
          {featuredImage ? (
            <img
              src={`${featuredImage.imgix_url}?w=1200&h=900&fit=crop&auto=format,compress`}
              alt={title}
              width={600}
              height={450}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400">
              No image
            </div>
          )}
        </div>
      </article>
      <div className="mt-4 px-1">
        {category && (
          <p className="text-xs uppercase tracking-wider text-accent font-medium mb-2">
            {category}
          </p>
        )}
        <h3 className="text-lg md:text-xl font-semibold text-gray-900 group-hover:text-accent transition-colors">
          {title}
        </h3>
        {description && (
          <p className="mt-1 text-sm text-gray-600 line-clamp-2">
            {description}
          </p>
        )}
      </div>
    </Link>
  )
}