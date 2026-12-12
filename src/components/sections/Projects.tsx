import { projects } from '@/data/projects';
import SectionHeading from '@/components/ui/SectionHeading';
import ProjectCard from '@/components/ui/ProjectCard';

export default function Projects() {
  return (
    <section id="work" className="section-padding section-border">
      <div className="container-main">
        <SectionHeading
          number="01"
          label="Selected work"
          title="Things I've built."
          description="A selection of projects demonstrating my approach to frontend engineering, design, and problem-solving."
        />

        <div className="space-y-16">
          {([
            { type: 'enterprise', label: 'Enterprise projects', description: 'Products and platforms built for business use.' },
            { type: 'personal', label: 'Personal projects', description: 'Independent projects built to explore ideas and sharpen my craft.' },
          ] as const).map((group) => {
            const groupProjects = projects.filter((project) => project.type === group.type);

            return (
              <div key={group.type}>
                <div className="mb-7 flex flex-col gap-3 border-b border-border pb-5 sm:flex-row sm:items-end sm:justify-between">
                  <div className="flex items-center gap-3">
                    <span className="h-2 w-2 rounded-full bg-accent shadow-[0_0_14px_#b5f36680]" />
                    <h3 className="text-xl font-semibold tracking-tight">{group.label}</h3>
                    <span className="font-mono text-xs text-muted">/{String(groupProjects.length).padStart(2, '0')}</span>
                  </div>
                  <p className="max-w-md text-sm leading-6 text-muted sm:text-right">{group.description}</p>
                </div>
                <div className="grid gap-6 md:grid-cols-2">
                  {groupProjects.map((project) => (
                    <ProjectCard key={project.slug} project={project} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
