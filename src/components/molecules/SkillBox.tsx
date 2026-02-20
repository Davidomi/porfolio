import React from 'react';
import { Card } from '../atoms/Card';
import { Typography } from '../atoms/Typography';
import { Badge } from '../atoms/Badge';

interface SkillBoxProps {
  category: string;
  skills: string[];
}

export const SkillBox: React.FC<SkillBoxProps> = ({ category, skills }) => {
  return (
    <Card className="p-[18px]">
      <Typography as="h3" variant="h3" className="mb-[10px] text-primary">
        {category}
      </Typography>
      <div className="flex flex-wrap gap-[10px]">
        {skills.map((skill) => (
          <Badge key={skill} variant="chip">
            {skill}
          </Badge>
        ))}
      </div>
    </Card>
  );
};
