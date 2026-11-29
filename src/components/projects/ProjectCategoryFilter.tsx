import React from 'react';
import { useTranslation } from 'react-i18next';

export type DataAiFilter = 'all' | 'data' | 'ai';

interface ProjectCategoryFilterProps {
  activeFilter: DataAiFilter;
  onChange: (filter: DataAiFilter) => void;
  totalCount: number;
  dataCount: number;
  aiCount: number;
}

const getButtonClass = (isActive: boolean): string =>
  `px-3 py-1.5 text-xs font-bold rounded-lg transition-all duration-200 cursor-pointer ${
    isActive
      ? 'bg-sky-600 text-white shadow-xs'
      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/70'
  }`;

const ProjectCategoryFilter: React.FC<ProjectCategoryFilterProps> = ({
  activeFilter,
  onChange,
  totalCount,
  dataCount,
  aiCount,
}) => {
  const { t } = useTranslation();

  return (
    <div className="flex items-center gap-1.5 p-1 bg-slate-100 border border-slate-200/60 rounded-xl w-fit">
      <button type="button" onClick={() => onChange('all')} className={getButtonClass(activeFilter === 'all')}>
        {t('projects.subcategories.all')} ({totalCount})
      </button>
      <button type="button" onClick={() => onChange('data')} className={getButtonClass(activeFilter === 'data')}>
        {t('projects.subcategories.dataEngineer')} ({dataCount})
      </button>
      <button type="button" onClick={() => onChange('ai')} className={getButtonClass(activeFilter === 'ai')}>
        {t('projects.subcategories.ai')} ({aiCount})
      </button>
    </div>
  );
};

export default ProjectCategoryFilter;
