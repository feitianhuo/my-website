import { projects } from '../../data/projects'
import { ProjectCard } from './ProjectCard'

export function ProjectSection() {
  return (
    <section
      id="projects"
      aria-label="Projects"
      className="scroll-mt-20 border-t border-zinc-200 pt-16 dark:border-zinc-800"
    >
      <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
        项目
      </h2>
      <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
        以下是我参与或独立完成的部分项目，点击 GitHub 链接查看源码。
      </p>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  )
}
