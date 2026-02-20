import React from 'react';
import { SkillBox } from '../molecules/SkillBox';
import { Typography } from '../atoms/Typography';
import { useTranslation } from 'react-i18next';

const skillCategories = [
  {
    category: 'Frontend',
    skills: ['React', 'Next.js', 'TypeScript', 'Tailwind'],
  },
  {
    category: 'Backend',
    skills: ['Node', 'Django', 'REST', 'Auth/JWT', 'WebSockets', 'Strapi', 'FastAPI'],
  },
  {
    category: 'Data',
    skills: ['PostgreSQL', 'MySQL', 'Redis', 'ORMs', 'SQLAlchemy'],
  },
  {
    category: 'DevOps & Quality',
    skills: ['Docker', 'CI/CD', 'Testing', 'Monitoring'],
  },
];

export const SkillsGrid: React.FC = () => {
  const { t } = useTranslation();

  return (
    <section id="skills" className="py-20">
      <div className="container">
        <div className="flex flex-col md:flex-row items-end justify-between gap-4 mb-[18px]">
          <Typography as="h2" variant="h2" className="text-primary">{t('skills.title')}</Typography>
          
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-[18px]">
          {skillCategories.map((cat) => (
            <SkillBox key={cat.category} {...cat} />
          ))}
        </div>
      </div>
    </section>
  );
};
