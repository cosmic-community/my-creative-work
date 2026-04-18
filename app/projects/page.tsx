import { getAllProjects } from '@/lib/cosmic'
import ProjectCard from '@/components/ProjectCard'

export const metadata = {
  title: 'Projects | My Creative Work',
  description: 'Browse all creative projects and design work',
}

export default async function ProjectsPage() {
  const projects = await getAllProjects()

  return (
    <div className="container-custom py-12 md:py-20">
      <div className="max-w-3xl mb-12 md:mb-16 animate-fade-in">
        <p className="text-sm font-medium text-accent uppercase tracking-wider mb-4">
          Portfolio
        </p>
        <h1 className="heading-xl text-gray-900 mb-6">
          All Projects
        </h1>
        <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
          A complete collection of my creative work, from concept to completion.
        </p>
      </div>

      {projects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-gray-500">No projects yet. Check back soon!</p>
        </div>
      )}
    </div>
  )
}