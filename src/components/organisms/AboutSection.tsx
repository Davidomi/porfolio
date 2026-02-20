import React from 'react';
import { Card } from '../atoms/Card';
import { Typography } from '../atoms/Typography';
import { useTranslation } from 'react-i18next';

export const AboutSection: React.FC = () => {
  const { t } = useTranslation();

  return (
    <section id="about" className="py-20">
      <div className="container">
        <div className="flex flex-col md:flex-row items-end justify-between gap-4 mb-[18px]">
          <Typography as="h2" variant="h2" className="text-primary">{t('about.title')}</Typography>
          
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[1.1fr_0.9fr] gap-[18px]">
          <Card className="p-[22px]">
            <Typography variant="small" className="leading-[1.7]">
              {t('about.p1')}
            </Typography>
          </Card>

          <Card className="p-[22px]">
            <ul className="pl-[18px] list-disc text-muted text-[14px] leading-[1.75]">
              {(t('about.list', { returnObjects: true }) as string[]).map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </section>
  );
};
