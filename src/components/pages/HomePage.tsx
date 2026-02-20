import React from 'react';
import { MainLayout } from '../templates/MainLayout';
import { Hero } from '../organisms/Hero';
import { AboutSection } from '../organisms/AboutSection';
import { ProjectsGrid } from '../organisms/ProjectsGrid';
import { SkillsGrid } from '../organisms/SkillsGrid';
import { EducationCard } from '../organisms/EducationCard';
import { ExperienceCard } from '../organisms/ExperienceCard';
import { ContactForm } from '../organisms/ContactForm';

export const HomePage: React.FC = () => {
  return (
    <MainLayout>
      <Hero />
      <AboutSection />
      <ProjectsGrid />
      <SkillsGrid />
      <EducationCard />
      <ExperienceCard />
      <ContactForm />
    </MainLayout>
  );
};
