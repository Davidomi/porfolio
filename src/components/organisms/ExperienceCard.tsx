import React from 'react';
import { Card } from '../atoms/Card';
import { Typography } from '../atoms/Typography';
import { ExperienceItem } from '../molecules/ExperienceItem';
import { useTranslation } from 'react-i18next';

interface ExperienceData {
  role: string;
  company: string;
  period: string;
  bullets: string[];
}

export const ExperienceCard: React.FC = () => {
  const { t } = useTranslation();

  const experiences = t('experience.items', { returnObjects: true }) as ExperienceData[];

  return (
    <section id="experience" className="py-20">
      <div className="container">
        <div className="flex flex-col md:flex-row items-end justify-between gap-4 mb-[18px]">
          <Typography as="h2" variant="h2" className="text-primary">{t('experience.title')}</Typography>
         
        </div>

        <Card className="p-[18px]">
          {experiences.map((exp, idx) => (
            <ExperienceItem key={idx} {...exp} />
          ))}
        </Card>
      </div>
    </section>
  );
};
