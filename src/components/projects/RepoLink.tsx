import React from 'react';
import { useTranslation } from 'react-i18next';
import { FaGithub, FaLock } from 'react-icons/fa';
import { Project } from '../../data/projects';

/** Acceso al código: enlace a GitHub o indicador discreto de repositorio privado. */
const RepoLink: React.FC<{ project: Project }> = ({ project }) => {
  const { t } = useTranslation();

  if (project.repoUrl) {
    return (
      <a
        href={project.repoUrl}
        target="_blank"
        rel="noopener noreferrer"
        title={t('projects.card.watchCode')}
        aria-label={`${t('projects.card.watchCode')}: ${project.title}`}
        className="flex items-center justify-center bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900 px-4 py-2.5 rounded-lg transition-all duration-200 font-medium active:scale-95 cursor-pointer"
      >
        <FaGithub className="w-5 h-5" />
      </a>
    );
  }

  if (!project.isPrivateRepo) return null;

  return (
    <span
      title={t('projects.card.privateRepoNote')}
      aria-label={t('projects.card.privateRepoNote')}
      className="flex items-center justify-center gap-1.5 bg-slate-50 text-slate-400 border border-slate-200 px-3 py-2.5 rounded-lg text-xs font-semibold whitespace-nowrap cursor-default select-none"
    >
      <FaLock className="w-3.5 h-3.5" />
      {t('projects.card.privateRepo')}
    </span>
  );
};

export default RepoLink;
