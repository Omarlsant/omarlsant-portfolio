import React from 'react';
import { useTranslation } from 'react-i18next';
import { FaBookOpen, FaGithub, FaLock, FaStar } from 'react-icons/fa';
import { Project } from '../../data/projects';

interface FeaturedProjectCardProps {
  project: Project;
  onDetailsClick: (project: Project) => void;
  onCaseStudyClick: (project: Project) => void;
}

const MAX_VISIBLE_TECHS = 5;

const FeaturedProjectCard: React.FC<FeaturedProjectCardProps> = ({
  project,
  onDetailsClick,
  onCaseStudyClick,
}) => {
  const { t } = useTranslation();
  const visibleTechs = project.technologies.slice(0, MAX_VISIBLE_TECHS);
  const remainingTechs = project.technologies.length - visibleTechs.length;
  const typeLabel = project.type === 'Group' ? t('projects.card.group') : t('projects.card.individual');
  const typeBadgeClasses =
    project.type === 'Group'
      ? 'bg-indigo-50 text-indigo-700 border border-indigo-200'
      : 'bg-emerald-50 text-emerald-700 border border-emerald-200';

  return (
    <article className="flex flex-col h-full bg-white border border-sky-200/80 rounded-2xl shadow-xl shadow-sky-100/60 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-sky-400 hover:shadow-2xl hover:shadow-sky-100/80 group">
      <div className="h-1.5 w-full bg-gradient-to-r from-sky-500 via-cyan-500 to-indigo-500" />

      <div className="p-6 sm:p-7 flex flex-col flex-grow">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-extrabold bg-sky-600 text-white shadow-xs">
              <FaStar className="w-3 h-3" />
              #{project.featuredOrder ?? 1}
            </span>
            {project.highlightTag && (
              <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-sky-50 text-sky-800 border border-sky-200/80">
                {project.highlightTag}
              </span>
            )}
          </div>
          <span className={`px-2.5 py-1 rounded-md text-[11px] font-bold tracking-wider uppercase ${typeBadgeClasses}`}>
            {typeLabel}
          </span>
        </div>

        <h3 className="text-2xl font-extrabold text-slate-900 group-hover:text-sky-700 transition-colors mb-2">
          {project.title}
        </h3>

        <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-5 flex-grow">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-1.5 mb-6">
          {visibleTechs.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-md text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200/80"
            >
              {tech}
            </span>
          ))}
          {remainingTechs > 0 && (
            <span className="px-2.5 py-1 rounded-md text-xs font-bold bg-sky-50 text-sky-700 border border-sky-200/70">
              +{remainingTechs}
            </span>
          )}
        </div>

        <div className="mt-auto pt-4 border-t border-slate-100 flex flex-col gap-2.5">
          {project.caseStudy && (
            <button
              type="button"
              onClick={() => onCaseStudyClick(project)}
              className="w-full py-2.5 px-4 text-sm font-bold rounded-lg bg-sky-600 text-white hover:bg-sky-700 transition-all flex items-center justify-center gap-2 shadow-md shadow-sky-600/20 active:scale-98 cursor-pointer"
            >
              <FaBookOpen className="w-4 h-4" />
              {t('projects.card.viewCaseStudy')}
            </button>
          )}

          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onDetailsClick(project)}
              className="flex-1 py-2 px-3 text-xs sm:text-sm font-bold rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200 hover:text-slate-900 transition-colors cursor-pointer"
            >
              {t('projects.card.moreDetails')}
            </button>

            {project.repoUrl ? (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                title={t('projects.card.watchCode')}
                aria-label={`${t('projects.card.watchCode')}: ${project.title}`}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold bg-slate-900 text-white hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <FaGithub className="w-4 h-4" />
                {t('projects.card.watchCode')}
              </a>
            ) : project.isPrivateRepo ? (
              <span
                title={t('projects.card.privateRepoNote')}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200/80 select-none"
              >
                <FaLock className="w-3 h-3" />
                {t('projects.card.privateRepo')}
              </span>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
};

export default FeaturedProjectCard;
