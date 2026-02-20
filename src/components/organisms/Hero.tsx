import React from 'react';
import { Card } from '../atoms/Card';
import { Typography } from '../atoms/Typography';
import { Button } from '../atoms/Button';
import { Badge } from '../atoms/Badge';
import { useTranslation } from 'react-i18next';

const SOCIAL_LINKS = [
  { label: 'GitHub', href: 'https://github.com/Davidomi' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/david-gonzalo-domingo-jurado-69230a239/' },
  { label: 'Email', href: 'mailto:contact@davidomi.com' },
];

export const Hero: React.FC = () => {
  const { t } = useTranslation();

  return (
    <section className="pt-[70px] pb-10">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-[1.35fr_0.65fr] gap-[18px] items-stretch">
          <Card className="p-7">
            <Typography variant="small" className="mb-2.5">
              {t('hero.kicker')}
            </Typography>
            <Typography as="h1" variant="h1" className="mb-2.5 text-primary">
              {t('hero.title')}
            </Typography>
            <Typography className="mb-5 max-w-[62ch]">
              {t('hero.sub')}
            </Typography>

            <div className="flex gap-2.5 flex-wrap">
              <Button variant="primary" onClick={() => window.location.href = '#projects'}>
                {t('hero.ctaProjects')}
              </Button>
              <Button variant="outline" onClick={() => window.location.href = '#contact'}>
                {t('hero.ctaContact')}
              </Button>
              <Badge variant="pill">{t('hero.status')}</Badge>
            </div>
          </Card>

          <aside>
            <Card className="h-full p-[22px]">
              <Typography as="h3" variant="h3" className="mb-2 text-primary">
                {t('hero.quickInfo')}
              </Typography>
              <Typography variant="small" className="mb-0">
                {t('hero.location')}
              </Typography>
              <div className="mt-3.5 flex flex-col gap-2.5">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith('mailto:') ? undefined : '_blank'}
                    rel={social.href.startsWith('mailto:') ? undefined : 'noreferrer noopener'}
                    className="w-fit inline-flex items-center rounded-full border border-line px-3 py-2 text-[13px] text-muted transition-all hover:text-primary hover:translate-y-[-1px] active:translate-y-0"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            </Card>
          </aside>
        </div>
      </div>
    </section>
  );
};
