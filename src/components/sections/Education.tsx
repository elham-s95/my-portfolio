import { GraduationCap } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';

const education = [
  {
    degree: "Master's Degree",
    field: 'Network Engineering',
    school: 'Yazd University',
    location: 'Yazd, Iran',
    period: '2019 - 2022',
    mark: 'MSc',
  },
  {
    degree: "Bachelor's Degree",
    field: 'Software Engineering',
    school: 'Yazd University',
    location: 'Yazd, Iran',
    period: '2013 - 2017',
    mark: 'BSc',
  },
];

export default function Education() {
  return (
    <section id="education" className="section-padding section-border">
      <div className="container-main">
        <SectionHeading
          number="05"
          label="Education"
          title="A foundation in engineering."
          description="The academic background behind my approach to systems, software, and the interfaces that connect them."
        />

        <div className="space-y-4">
          {education.map((item, index) => (
            <Reveal key={item.mark} delay={index * 0.12}>
              <article className="grid gap-5 rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-accent/50 md:grid-cols-[64px_1fr_auto] md:items-center md:p-8">
                <div className="grid h-12 w-12 place-items-center rounded-xl border border-accent/20 bg-accent/5 text-accent">
                  <GraduationCap size={22} />
                </div>
                <div>
                  <p className="font-mono text-sm text-accent">{item.period}</p>
                  <h3 className="mt-2 text-xl font-semibold tracking-tight">{item.degree} in {item.field}</h3>
                  <p className="mt-2 text-sm text-muted">{item.school} <span className="text-accent">|</span> {item.location}</p>
                </div>
                <span className="hidden font-mono text-3xl text-border md:block">0{index + 1}</span>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
