import React from 'react';
import { Typography } from '../atoms/Typography';

interface EducationItemProps {
  degree: string;
  school: string;
  period: string;
  bullets: string[];
}

export const EducationItem: React.FC<EducationItemProps> = ({
  degree,
  school,
  period,
  bullets,
}) => {
  return (
    <div className="py-4 border-t border-line first:border-t-0 first:pt-0">
      <div className="flex justify-between items-baseline gap-3.5 flex-wrap">
        <Typography as="span" className="font-bold text-[14px] text-primary">
          {degree} · {school}
        </Typography>
        <br className="block " />
        <Typography variant="mono" as="span" className="text-[13px]">
          {period}
        </Typography>
      </div>
      <ul className="mt-2.5 pl-[18px] list-disc">
        {bullets.map((bullet, idx) => (
          <li key={idx} className="text-[13px] text-muted leading-[1.7]">
            {bullet}
          </li>
        ))}
      </ul>
    </div>
  );
};
