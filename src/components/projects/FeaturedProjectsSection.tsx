import React from 'react';
import { useTranslation } from 'react-i18next';
import { Project } from '../../data/projects';
import FeaturedProjectCard from './FeaturedProjectCard';

interface FeaturedProjectsSectionProps {
  projects: Project[];
  onDetailsClick: (project: Project) => void;
  onCaseStudyClick: (project: Project) => void;
}

const FeaturedProjectsSection: React.FC<FeaturedProjectsSectionProps> = ({
  projects,
  onDetailsClick,
  onCaseStudyClick,
}) => {
  const { t } = useTranslation();

  if (projects.length === 0) return null;

  return (
    <section className="mb-20 bg-gradient-to-b from-sky-50/70 to-transparent border border-sky-100 rounded-3xl p-6 sm:p-8 md:p-10">
      <div className="mb-8">
        <span className="inline-block px-3 py-1 mb-3 rounded-full text-xs font-extrabold uppercase tracking-wider bg-sky-100 text-sky-800">
          {t('projects.highlights.badge')}
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-2">
          <span className="text-sky-600">{t('projects.highlights.titleHighlight')}</span>{' '}
          {t('projects.highlights.titleRest')}
        </h2>
        <p className="text-slate-600 text-sm sm:text-base max-w-3xl leading-relaxed">
          {t('projects.highlights.subtitle')}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
        {projects.map((project) => (
          <FeaturedProjectCard
            key={project.id}
            project={project}
            onDetailsClick={onDetailsClick}
            onCaseStudyClick={onCaseStudyClick}
          />
        ))}
      </div>
    </section>
  );
};

export default FeaturedProjectsSection;
