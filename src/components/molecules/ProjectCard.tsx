import React from 'react';
import { Card } from '../atoms/Card';
import { Typography } from '../atoms/Typography';
import { Badge } from '../atoms/Badge';

interface ProjectCardProps {
  title: string;
  year: string;
  description: string;
  tags: string[];
  links: { label: string; href: string }[];
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  title,
  year,
  description,
  tags,
  links,
}) => {
  return (
    <Card className="flex flex-col gap-3 p-[18px]">
      <div className="flex justify-between items-start gap-[10px]">
        <Typography as="h3" variant="h3">{title}</Typography>
        <Badge variant="pill">{year}</Badge>
      </div>
      <Typography variant="small">{description}</Typography>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <Badge key={tag} variant="chip">{tag}</Badge>
        ))}
      </div>
      <div className="flex gap-3 mt-auto pt-2">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="text-[13px] text-primary opacity-90 border-b border-white/25 pb-[2px] hover:opacity-100 transition-opacity"
          >
            {link.label}
          </a>
        ))}
      </div>
    </Card>
  );
};
