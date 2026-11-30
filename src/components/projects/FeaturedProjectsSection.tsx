import React from 'react';
import { useTranslation } from 'react-i18next';
import { Project } from '../../data/projects';
import SectionHeader from './SectionHeader';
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
    <section className="mb-20">
      <SectionHeader
        highlight={t('projects.featured.highlight')}
        rest={t('projects.featured.rest')}
        description={t('projects.featured.desc')}
      />
      <div className="flex flex-col gap-6 md:gap-8">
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
