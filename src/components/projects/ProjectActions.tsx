import React from 'react';
import { useTranslation } from 'react-i18next';
import { FaBookOpen } from 'react-icons/fa';
import { Project } from '../../data/projects';
import RepoLink from './RepoLink';

interface ProjectActionsProps {
  project: Project;
  onDetailsClick: (project: Project) => void;
  onCaseStudyClick: (project: Project) => void;
}

/** Bloque de acciones común a todas las tarjetas de proyecto. */
const ProjectActions: React.FC<ProjectActionsProps> = ({ project, onDetailsClick, onCaseStudyClick }) => {
  const { t } = useTranslation();

  return (
    <div className="mt-auto pt-5 border-t border-slate-100 flex flex-col gap-2.5">
      {project.caseStudy && (
        <button
          type="button"
          onClick={() => onCaseStudyClick(project)}
          className="w-full py-2 px-3 text-xs font-bold rounded-lg bg-sky-50 text-sky-700 hover:bg-sky-100 hover:text-sky-800 border border-sky-200/80 transition-all flex items-center justify-center gap-2 shadow-xs cursor-pointer active:scale-98"
        >
          <FaBookOpen className="w-3.5 h-3.5 text-sky-600" />
          {t('projects.card.viewCaseStudy')}
        </button>
      )}

      <div className="flex flex-row justify-between items-center gap-3">
        <button
          type="button"
          onClick={() => onDetailsClick(project)}
          className="flex-1 text-center justify-center text-sm font-bold text-white bg-sky-600 hover:bg-sky-700 px-4 py-2.5 rounded-lg transition-all duration-200 shadow-md shadow-sky-600/20 active:scale-95 cursor-pointer"
        >
          {t('projects.card.moreDetails')}
        </button>
        <RepoLink project={project} />
      </div>
    </div>
  );
};

export default ProjectActions;
