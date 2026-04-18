import { getAllProjects, getAbout } from '@/lib/cosmic'
import Hero from '@/components/Hero'
import ProjectCard from '@/components/ProjectCard'
import Link from 'next/link'

export default async function HomePage() {
  const [projects, about] = await Promise.all([
    getAllProjects(),
    getAbout(),
  ])

  const featuredProjects = projects.slice(0, 6)

  return (
    <>
      <Hero about={about} />
      
      {featuredProjects.length > 0 && (
        <section className="container-custom py-12 md:py-20">
          <div className="flex items-end justify-between mb-10 md:mb-12">
            <div>
              <p className="text-sm font-medium text-accent uppercase tracking-wider mb-2">
                Selected Work
              </p>
              <h2 className="heading-lg text-gray-900">
                Featured Projects
              </h2>
            </div>
            <Link 
              href="/projects" 
              className="hidden md:inline-flex items-center text-sm font-medium text-gray-900 hover:text-accent transition-colors"
            >
              View all →
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
          
          <div className="mt-10 text-center md:hidden">
            <Link href="/projects" className="btn-secondary">
              View all projects
            </Link>
          </div>
        </section>
      )}
    </>
  )
}