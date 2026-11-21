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

        <div className="space-y-14">
          {([
            { type: 'enterprise', label: 'Enterprise projects', description: 'Products and platforms built for business use.' },
            { type: 'personal', label: 'Personal projects', description: 'Independent projects built to explore ideas and sharpen my craft.' },
          ] as const).map((group) => {
            const groupProjects = projects.filter((project) => project.type === group.type);

            return (
              <div key={group.type}>
                <div className="mb-6 flex flex-col gap-2 border-b border-border pb-4 sm:flex-row sm:items-end sm:justify-between">
                  <h3 className="text-xl font-semibold tracking-tight">{group.label}</h3>
                  <p className="text-sm text-muted">{group.description}</p>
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
