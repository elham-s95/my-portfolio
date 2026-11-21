export interface Project {
  slug: string;
  title: string;
  type: 'enterprise' | 'personal';
  category: string;
  description: string;
  technologies: string[];
  year: string;
  number: string;
  featured: boolean;
  githubUrl?: string;
}

export const projects: Project[] = [
  {
    slug: 'network-monitoring',
    title: 'Node Master',
    type: 'enterprise',
    category: 'Enterprise Application',
    description:
      'An enterprise monitoring interface for visualizing network alarms, tracking node statuses, and presenting operational insights through interactive charts and data-driven dashboards.',
    technologies: ['Angular', 'TypeScript', 'RxJS', 'SCSS'],
    year: '2023-2026',
    number: '01',
    featured: true,
  },
  {
    slug: 'netseen',
    title: 'Netseen',
    type: 'enterprise',
    category: 'Cybersecurity · Enterprise Platform',
    description:
      'An enterprise cybersecurity platform for managing organizational assets, supporting penetration testing workflows, and identifying and analyzing security vulnerabilities. Provides centralized asset visibility, CVE analysis, and interactive security reports.',
    technologies: ['AngularJS', 'JavaScript', 'HTML5', 'CSS3', 'Highcharts'],
    year: '2023-2024',
    number: '02',
    featured: true,
  },

  {
    slug: 'link-network-management',
    type: 'enterprise',
    title: 'Link — Network Management',
    category: 'Enterprise · Network Management',
    description:
      'An enterprise network management platform for monitoring and managing network devices and nodes. Provides centralized alarm monitoring, KPI visualization, geographic node mapping, and interactive performance charts for network operations.',
    technologies: ['Angular', 'TypeScript', 'RxJS', 'Highcharts', 'SCSS'],
    year: '2025',
    number: '03',
    featured: false,
  },

  {
    slug: 'signalist',
    type: 'personal',
    title: 'Signalist — Stock Tracker',
    category: 'Fintech Application',
    description:
      'A stock tracking application for exploring market information, managing personalized watchlists, and accessing detailed stock insights.',
    technologies: ['Next.js', 'TypeScript', 'MongoDB', 'Better Auth', 'Tailwind CSS'],
    year: '2026',
    number: '04',
    featured: true,
    githubUrl: 'https://github.com/elham-s95/signalist-stock-tracker-app',
  },
  {
    slug: 'devevent',
    title: 'DevEvent',
    type: 'personal',
    category: 'Event Discovery Platform',
    description:
      'A platform for discovering developer events, including hackathons, meetups, and conferences, with featured events and an intuitive browsing experience.',
    technologies: ['Next.js', 'React', 'TypeScript', 'MongoDB', 'Cloudinary'],
    year: '2026',
    number: '05',
    featured: true,
    githubUrl: 'https://github.com/elham-s95/nextjs-crash-course',
  },
];
