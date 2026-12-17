'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import {
  BriefcaseBusiness,
  GraduationCap,
  House,
  Layers3,
  Mail,
  UserRound,
} from 'lucide-react';
import ThemeToggle from '@/components/ui/ThemeToggle';

const links = [
  { label: 'Home', href: '#hero', icon: House },
  { label: 'Work', href: '#work', icon: BriefcaseBusiness },
  { label: 'About', href: '#about', icon: UserRound },
  { label: 'Skills', href: '#skills', icon: Layers3 },
  { label: 'Experience', href: '#experience', icon: BriefcaseBusiness },
  { label: 'Education', href: '#education', icon: GraduationCap },
  { label: 'Contact', href: '#contact', icon: Mail },
];

const sectionIds = links.map(({ href }) => href.slice(1));

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    const topOffset = Math.round(window.innerHeight * 0.3);
    const bottomOffset = Math.round(window.innerHeight * 0.55);
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visibleSections[0]) {
          setActiveSection(visibleSections[0].target.id);
        }
      },
      { rootMargin: `-${topOffset}px 0px -${bottomOffset}px 0px`, threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Main navigation"
      className="floating-nav group/nav fixed bottom-3 left-1/2 z-50 flex max-w-[calc(100vw-24px)] -translate-x-1/2 items-center gap-1 rounded-full border border-border bg-background/90 p-1.5 shadow-xl backdrop-blur-xl 2xl:bottom-auto 2xl:left-5 2xl:top-1/2 2xl:max-w-none 2xl:translate-x-0 2xl:-translate-y-1/2 2xl:flex-col 2xl:items-stretch 2xl:gap-2"
    >
      <Link
        href="#top"
        aria-label="Elham Shojaei, home"
        className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full bg-surface text-[13px] font-bold tracking-[-0.06em] text-foreground 2xl:flex 2xl:h-8 2xl:w-full 2xl:justify-center 2xl:group-hover/nav:justify-start 2xl:group-hover/nav:gap-2 2xl:group-hover/nav:px-3"
      >
        <span className="2xl:group-hover/nav:hidden">
          ES<span className="text-accent">.</span>
        </span>
        <span className="hidden whitespace-nowrap text-sm font-medium tracking-normal 2xl:group-hover/nav:inline">
          Elham Shojaei
        </span>
      </Link>

      <div className="flex max-w-[calc(100vw-88px)] items-center gap-1 overflow-x-auto [scrollbar-width:none] 2xl:w-full 2xl:max-w-none 2xl:flex-col 2xl:gap-0 2xl:overflow-visible">
        {links.map(({ label, href, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            onClick={(event) => {
              if (event.detail > 0) event.currentTarget.blur();
            }}
            aria-label={label}
            aria-current={activeSection === href.slice(1) ? 'location' : undefined}
            className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-accent/15 hover:text-accent focus-visible:bg-accent/15 focus-visible:text-accent focus-visible:outline-none 2xl:h-8 2xl:w-full 2xl:justify-center 2xl:px-0 2xl:group-hover/nav:justify-start 2xl:group-hover/nav:gap-3 2xl:group-hover/nav:px-3 ${activeSection === href.slice(1) ? 'bg-accent/15 text-accent' : 'text-muted'}`}
          >
            <Icon size={18} className="shrink-0" strokeWidth={1.8} />
            <span
              aria-hidden="true"
              className="hidden whitespace-nowrap text-sm font-medium 2xl:group-hover/nav:inline"
            >
              {label}
            </span>
          </Link>
        ))}
      </div>

      <span aria-hidden="true" className="h-6 w-px shrink-0 bg-border 2xl:h-px 2xl:w-full" />
      <ThemeToggle />
    </nav>
  );
}
