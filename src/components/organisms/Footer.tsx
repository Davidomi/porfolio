import React from 'react';
import { Typography } from '../atoms/Typography';
import { useTranslation } from 'react-i18next';

export const Footer: React.FC = () => {
  const { t } = useTranslation();

  return (
    <footer className="py-6 pb-10 border-t border-line transition-colors duration-300">
      <div className="container">
        <div className="flex justify-between items-center gap-3 flex-wrap text-muted text-[13px]">
          <span>
            © <Typography as="span" variant="mono">2026</Typography> David G. Domingo Jurado
          </span>
          <Typography variant="mono">
            {t('footer.built')}
          </Typography>
        </div>
      </div>
    </footer>
  );
};
