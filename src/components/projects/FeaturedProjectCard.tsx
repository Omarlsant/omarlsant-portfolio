import React from 'react';
import { useTranslation } from 'react-i18next';
import { Project, STACK_CATEGORY_KEYS } from '../../data/projects';
import ProjectTypeBadge from './ProjectTypeBadge';
import ProjectActions from './ProjectActions';

interface FeaturedProjectCardProps {
  project: Project;
  onDetailsClick: (project: Project) => void;
  onCaseStudyClick: (project: Project) => void;
}

const KEY_TECHS = 6;

/** Tarjeta ancha para los proyectos verificados: contexto y stack a la izquierda, captura y acciones a la derecha. */
const FeaturedProjectCard: React.FC<FeaturedProjectCardProps> = ({
  project,
  onDetailsClick,
  onCaseStudyClick,
}) => {
  const { t } = useTranslation();
  const keyTechs = project.technologies.slice(0, KEY_TECHS);
  const hiddenTechs = project.technologies.length - keyTechs.length;
  const coverShot = project.screenshots?.[0];

  return (
    <article className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 bg-white border border-slate-200 rounded-2xl shadow-xl shadow-slate-200/50 p-6 sm:p-8 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-sky-300 hover:shadow-sky-100 group">
      <div className="lg:col-span-7 flex flex-col">
        <p className="text-xs font-bold uppercase tracking-wider text-sky-600 mb-3">
          {t(STACK_CATEGORY_KEYS[project.category].label)}
        </p>
        <div className="flex justify-between items-start gap-3 mb-1.5">
          <h3 className="text-2xl font-bold text-slate-900 group-hover:text-sky-700 transition-colors">
            {project.title}
          </h3>
          <ProjectTypeBadge type={project.type} />
        </div>
        {project.highlightTag && (
          <p className="text-sm font-semibold text-slate-500 mb-4">{project.highlightTag}</p>
        )}
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-medium mb-5">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2 mt-auto">
          {keyTechs.map((tech) => (
            <span
              key={tech}
              className="bg-slate-50 text-slate-700 text-xs font-medium px-2.5 py-1 rounded-md border border-slate-200"
            >
              {tech}
            </span>
          ))}
          {hiddenTechs > 0 && (
            <span className="text-slate-400 text-xs font-semibold px-1.5 py-1">+{hiddenTechs}</span>
          )}
        </div>
      </div>

      <div className="lg:col-span-5 flex flex-col lg:border-l lg:border-slate-100 lg:pl-10">
        {coverShot && (
          <button
            type="button"
            onClick={() => onCaseStudyClick(project)}
            className="mb-5 rounded-xl overflow-hidden border border-slate-200 bg-slate-50 hover:border-sky-300 transition-colors cursor-pointer text-left focus:outline-none focus:ring-2 focus:ring-sky-500"
          >
            <img
              src={coverShot.src}
              alt={coverShot.alt}
              loading="lazy"
              className="w-full h-44 object-cover object-top"
            />
          </button>
        )}
        <ProjectActions
          project={project}
          onDetailsClick={onDetailsClick}
          onCaseStudyClick={onCaseStudyClick}
        />
      </div>
    </article>
  );
};

export default FeaturedProjectCard;
