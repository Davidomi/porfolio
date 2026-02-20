import React from 'react';
import { Button } from '../atoms/Button';
import { Typography } from '../atoms/Typography';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../../lib/useTheme';
import { Sun, Moon, Languages } from 'lucide-react';

export const Header: React.FC = () => {
  const { t, i18n } = useTranslation();
  const { theme, toggleTheme } = useTheme();

  const navItems = [
    { label: t('nav.about'), href: '#about' },
    { label: t('nav.projects'), href: '#projects' },
    { label: t('nav.skills'), href: '#skills' },
    { label: t('nav.education'), href: '#education' },
    { label: t('nav.experience'), href: '#experience' },
    { label: t('nav.contact'), href: '#contact' },
  ];

  const toggleLanguage = () => {
    i18n.changeLanguage(i18n.language === 'es' ? 'en' : 'es');
  };

  return (
    <header className="sticky top-0 z-10 backdrop-blur-[10px] bg-background/65 border-b border-line transition-colors duration-300">
      <div className="container">
        <div className="flex items-center justify-between py-3.5">
          <a href="#top" className="flex flex-col leading-[1.05]">
            <Typography as="span" className="text-[15px] font-bold text-primary">
              David G. Domingo Jurado
            </Typography>
            <Typography variant="small" as="span">
              Full Stack Developer
            </Typography>
          </a>

          <nav className="flex items-center gap-4 flex-wrap" aria-label="Secciones">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[13px] text-muted hover:text-primary transition-colors hidden sm:block"
              >
                {item.label}
              </a>
            ))}
            
            <div className="flex items-center gap-2 ml-2">
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={toggleLanguage}
                className="p-2 h-9 w-9"
                title={i18n.language === 'es' ? 'English' : 'Español'}
              >
                <Languages size={18} />
              </Button>

              <Button 
                variant="ghost" 
                size="icon" 
                onClick={toggleTheme}
                className="p-2 h-9 w-9"
                title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
              >
                {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
              </Button>

              <Button variant="outline" title={t('nav.cv')} className="hidden xs:flex">
                {t('nav.cv')}
              </Button>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};
