import React from 'react';
import { useTranslation } from 'react-i18next';
import { Project, ProjectCategory, STACK_CATEGORY_KEYS } from '../../data/projects';
import SectionHeader from './SectionHeader';
import ProjectCard from './ProjectCard';

interface ProjectCategorySectionProps {
  category: ProjectCategory;
  projects: Project[];
  onDetailsClick: (project: Project) => void;
  onCaseStudyClick: (project: Project) => void;
}

const ProjectCategorySection: React.FC<ProjectCategorySectionProps> = ({
  category,
  projects,
  onDetailsClick,
  onCaseStudyClick,
}) => {
  const { t } = useTranslation();
  const keys = STACK_CATEGORY_KEYS[category];

  if (projects.length === 0) return null;

  return (
    <section className="mb-20 last:mb-0">
      <SectionHeader highlight={t(keys.highlight)} rest={t(keys.rest)} description={t(keys.desc)} />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {projects.map((project) => (
          <ProjectCard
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

export default ProjectCategorySection;
