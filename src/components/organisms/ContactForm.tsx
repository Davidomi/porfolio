import React from 'react';
import { Card } from '../atoms/Card';
import { Typography } from '../atoms/Typography';
// import { Button } from '../atoms/Button';
import { useTranslation } from 'react-i18next';

const SOCIAL_LINKS = [
  { label: 'GitHub', href: 'https://github.com/Davidomi' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/david-gonzalo-domingo-jurado-69230a239/' },
  { label: 'Email', href: 'mailto:contact@davidomi.com' },
];

export const ContactForm: React.FC = () => {
  const { t } = useTranslation();

  return (
    <section id="contact" className="py-20">
      <div className="container">
        <div className="flex flex-col md:flex-row items-end justify-between gap-4 mb-[18px]">
          <Typography as="h2" variant="h2" className="text-primary">{t('contact.title')}</Typography>
          
        </div>

        <div className="grid  gap-[18px]">
          <Card className="p-[22px]">
            <Typography as="h3" variant="h3" className="mb-2.5 text-primary">{t('contact.talk.title')}</Typography>
            <Typography variant="small" className="mb-4 leading-[1.7]">
              {t('contact.talk.p')}
            </Typography>
            <div className="flex flex-wrap gap-2.5">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith('mailto:') ? undefined : '_blank'}
                  rel={social.href.startsWith('mailto:') ? undefined : 'noreferrer noopener'}
                  className="inline-flex items-center rounded-full border border-line px-3 py-2 text-[13px] text-muted transition-all hover:text-primary hover:translate-y-[-1px] active:translate-y-0"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </Card>

          {/* <Card className="p-[22px] flex flex-col gap-4">
            <Typography as="h3" variant="h3" className="text-primary">{t('contact.form.title')}</Typography>
            <div className="flex flex-col gap-2">
              <label className="text-[12px] text-muted">{t('contact.form.name')}</label>
              <input 
                placeholder={t('contact.form.namePlaceholder')} 
                className="bg-white/5 border border-line rounded-xl px-3 py-3 text-primary text-[14px] outline-none focus:border-white/20 transition-colors"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-[12px] text-muted">{t('contact.form.email')}</label>
              <input 
                placeholder={t('contact.form.emailPlaceholder')} 
                className="bg-white/5 border border-line rounded-xl px-3 py-3 text-primary text-[14px] outline-none focus:border-white/20 transition-colors"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-[12px] text-muted">{t('contact.form.message')}</label>
              <textarea 
                placeholder={t('contact.form.messagePlaceholder')} 
                className="bg-white/5 border border-line rounded-xl px-3 py-3 text-primary text-[14px] outline-none focus:border-white/20 transition-colors min-h-[110px] resize-vertical"
              />
            </div>
            <Button variant="primary" type="button" className="w-fit">
              {t('contact.form.send')}
            </Button>
          </Card> */}
        </div>
      </div>
    </section>
  );
};
