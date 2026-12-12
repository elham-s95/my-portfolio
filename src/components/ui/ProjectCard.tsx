import Link from 'next/link';
import { ArrowUpRight, Code2, Activity, ShieldCheck, Network, TrendingUp, CalendarDays } from 'lucide-react';
import type { Project } from '@/data/projects';

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const projectVisuals = [Activity, ShieldCheck, Network, TrendingUp, CalendarDays];
  const Visual = projectVisuals[(Number(project.number) - 1) % projectVisuals.length];

  return (
    <article className="group overflow-hidden rounded-[1.4rem] border border-border bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-[0_24px_70px_#0008]">
      <Link href={`/projects/${project.slug}`} className="block" aria-label={`View ${project.title} project`}>
        <div className="project-preview relative flex aspect-[16/10] items-center justify-center overflow-hidden border-b border-border p-7">
          <div aria-hidden="true" className="absolute inset-0 opacity-80" />
          <div className="relative w-full max-w-[440px] overflow-hidden rounded-xl border border-white/10 bg-[#111719]/90 shadow-2xl transition-transform duration-500 group-hover:scale-[1.025]">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <span className="flex items-center gap-2 text-[10px] font-medium tracking-wide text-white/70"><span className="h-2 w-2 rounded-full bg-accent" />{project.title}</span>
              <span className="flex gap-1"><i className="h-1.5 w-1.5 rounded-full bg-white/20"/><i className="h-1.5 w-1.5 rounded-full bg-white/20"/><i className="h-1.5 w-1.5 rounded-full bg-white/20"/></span>
            </div>
            <div className="grid grid-cols-[1fr_1.7fr] gap-3 p-4">
              <div className="space-y-2">
                <div className="h-16 rounded-lg border border-white/5 bg-white/[0.035] p-3"><span className="block h-1 w-8 rounded bg-white/20"/><span className="mt-3 block h-3 w-12 rounded bg-accent/70"/></div>
                <div className="h-10 rounded-lg border border-white/5 bg-white/[0.035]"/>
              </div>
              <div className="rounded-lg border border-white/5 bg-white/[0.035] p-3">
                <div className="flex items-start justify-between"><span className="text-[8px] uppercase tracking-widest text-white/40">{project.category}</span><Visual size={15} className="text-accent"/></div>
                <div className="mt-2 flex h-14 items-end gap-1.5">
                  {[34, 52, 40, 72, 48, 86, 62, 100, 74, 92, 56, 78].map((height, index) => <span key={index} className="flex-1 rounded-t-sm bg-accent/70" style={{ height: `${height}%`, opacity: 0.45 + index * 0.045 }}/>) }
                </div>
                <div className="mt-3 h-px bg-white/10"/>
                <div className="mt-2 flex justify-between"><span className="h-1 w-10 rounded bg-white/20"/><span className="h-1 w-6 rounded bg-white/10"/></div>
              </div>
            </div>
          </div>
          <span className="absolute left-5 top-5 font-mono text-[11px] tracking-wider text-white/50">0{project.number}</span>
          <span className="absolute bottom-5 right-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-background/80 text-accent transition-all group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent">
            <ArrowUpRight size={19} />
          </span>
        </div>

      </Link>

      <div className="p-6 md:p-7">
        <div className="mb-4 flex items-center justify-between gap-3">
          <span className="text-[10px] uppercase tracking-[0.18em] text-accent">{project.category}</span>
          <span className="font-mono text-xs text-muted">{project.year}</span>
        </div>

        <h3 className="text-2xl font-semibold tracking-tight transition-colors group-hover:text-accent">
          {project.title}
        </h3>

        <p className="mt-3 min-h-[5rem] text-sm leading-7 text-muted">{project.description}</p>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="rounded-full border border-border px-3 py-1.5 text-xs text-muted"
            >
              {technology}
            </span>
          ))}
        </div>

        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-7 inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm text-foreground transition-colors hover:border-accent hover:text-accent"
            aria-label={`View ${project.title} source code on GitHub`}
          >
            <Code2 size={16} />
            Source code
            <ArrowUpRight size={14} />
          </a>
        )}
      </div>
    </article>
  );
}
