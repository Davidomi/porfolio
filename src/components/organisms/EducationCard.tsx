import React from 'react';
import { Card } from '../atoms/Card';
import { Typography } from '../atoms/Typography';
import { EducationItem } from '../molecules/EducationItem';
import { useTranslation } from 'react-i18next';

interface EducationData {
  degree: string;
  school: string;
  period: string;
  bullets: string[];
}

export const EducationCard: React.FC = () => {
  const { t } = useTranslation();

  const educationItems = t('education.items', { returnObjects: true }) as EducationData[];

  return (
    <section id="education" className="py-20">
      <div className="container">
        <div className="flex flex-col md:flex-row items-end justify-between gap-4 mb-[18px]">
          <Typography as="h2" variant="h2" className="text-primary">{t('education.title')}</Typography>
        </div>

        <Card className="p-[18px]">
          {educationItems.map((item, idx) => (
            <EducationItem key={idx} {...item} />
          ))}
        </Card>
      </div>
    </section>
  );
};
