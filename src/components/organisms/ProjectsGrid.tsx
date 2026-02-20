import React from 'react';
import { ProjectCard } from '../molecules/ProjectCard';
import { Typography } from '../atoms/Typography';
import { useTranslation } from 'react-i18next';

export const ProjectsGrid: React.FC = () => {
  const { t } = useTranslation();

  const projects = [
    {
      title: t('projects.items.one.title'),
      year: '2026',
      description: t('projects.items.one.desc'),
      tags: [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "FastAPI",
  "Uvicorn",
  "SQLAlchemy",
  "WebSockets",
  "SMTP2GO",
  "Cloudflare Turnstile",
  "Sentry",
  "Pytest",
  "GitHub Actions",
  "..."
]
,
      links: [
        { label: 'Demo', href: 'https://smyc.davidomi.com' },
        { label: 'Code', href: 'https://github.com/Davidomi/showmeyourcollection' },
      ],
    },
  ];

  return (
    <section id="projects" className="py-20">
      <div className="container">
        <div className="flex flex-col md:flex-row items-end justify-between gap-4 mb-[18px]">
          <Typography as="h2" variant="h2" className="text-primary">{t('projects.title')}</Typography>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-[18px]">
          {projects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
};
