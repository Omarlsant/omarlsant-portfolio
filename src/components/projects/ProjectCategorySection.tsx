import React from 'react';
import { Project } from '../../data/projects';
import ProjectCard from '../ProjectsCard';

interface ProjectCategorySectionProps {
  highlight: string;
  title: string;
  projects: Project[];
  headerRight?: React.ReactNode;
  onDetailsClick: (project: Project) => void;
  onCaseStudyClick: (project: Project) => void;
}

const ProjectCategorySection: React.FC<ProjectCategorySectionProps> = ({
  highlight,
  title,
  projects,
  headerRight,
  onDetailsClick,
  onCaseStudyClick,
}) => {
  if (projects.length === 0) return null;

  return (
    <section className="mb-20 last:mb-0">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 border-l-[5px] border-sky-500 pl-4 rounded-xs">
          <span className="text-sky-600 font-black">{highlight}</span> {title}
        </h2>
        {headerRight}
      </div>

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
