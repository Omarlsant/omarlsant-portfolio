import React from 'react';
import { Project } from '../../data/projects';
import ProjectTypeBadge from './ProjectTypeBadge';
import ProjectActions from './ProjectActions';

interface ProjectCardProps {
  project: Project;
  onDetailsClick: (project: Project) => void;
  onCaseStudyClick: (project: Project) => void;
}

const VISIBLE_TECHS = 3;

/** Tarjeta compacta del catálogo por categorías. */
const ProjectCard: React.FC<ProjectCardProps> = ({ project, onDetailsClick, onCaseStudyClick }) => {
  const techLine = project.technologies.slice(0, VISIBLE_TECHS).join(' · ');

  return (
    <article className="flex flex-col h-full bg-white border border-slate-200 rounded-2xl shadow-xl shadow-slate-200/50 p-6 sm:p-7 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-sky-300 hover:shadow-sky-100 group">
      <div className="flex justify-between items-start mb-2 gap-2">
        <h3 className="text-xl font-bold text-slate-900 group-hover:text-sky-700 transition-colors">
          {project.title}
        </h3>
        <ProjectTypeBadge type={project.type} />
      </div>

      <p className="text-xs font-semibold text-slate-500 mb-3.5 truncate">{techLine}</p>

      <p className="text-slate-600 text-sm mb-6 flex-grow line-clamp-4 leading-relaxed font-medium">
        {project.description}
      </p>

      <ProjectActions
        project={project}
        onDetailsClick={onDetailsClick}
        onCaseStudyClick={onCaseStudyClick}
      />
    </article>
  );
};

export default ProjectCard;
