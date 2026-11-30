import React from 'react';
import { useTranslation } from 'react-i18next';
import { ProjectType } from '../../data/projects';

const ProjectTypeBadge: React.FC<{ type: ProjectType }> = ({ type }) => {
  const { t } = useTranslation();
  const isGroup = type === 'Group';
  const classes = isGroup
    ? 'bg-indigo-50 text-indigo-700 border border-indigo-200'
    : 'bg-emerald-50 text-emerald-700 border border-emerald-200';

  return (
    <span
      className={`px-2.5 py-1 rounded-md text-[11px] font-bold tracking-wider uppercase whitespace-nowrap mt-1 ${classes}`}
    >
      {isGroup ? t('projects.card.group') : t('projects.card.individual')}
    </span>
  );
};

export default ProjectTypeBadge;
