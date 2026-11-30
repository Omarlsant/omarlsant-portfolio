import React from 'react';
import { useTranslation } from 'react-i18next';
import { FaBrain, FaDatabase, FaServer } from 'react-icons/fa';
import { Project, STACK_CATEGORY_KEYS } from '../../data/projects';

const categoryIcons = {
  data: FaDatabase,
  ai: FaBrain,
  backend: FaServer,
  fullstack: FaServer,
};

/** Portada visual de alto contraste para proyectos del carrusel sin captura WebP. */
const CarouselSlideHeader: React.FC<{ project: Project }> = ({ project }) => {
  const { t } = useTranslation();
  const Icon = categoryIcons[project.category];
  const previewTechs = project.technologies.slice(0, 3);

  return (
    <div className="w-full h-48 sm:h-56 bg-gradient-to-br from-slate-900 via-slate-800 to-sky-950 border-b border-slate-200 p-6 flex flex-col justify-between">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] font-bold uppercase tracking-wider text-sky-400">
          {t(STACK_CATEGORY_KEYS[project.category].label)}
        </span>
        <div className="w-9 h-9 rounded-xl bg-white/10 border border-white/15 text-sky-300 flex items-center justify-center">
          <Icon className="w-4 h-4" />
        </div>
      </div>

      <p className="text-sm sm:text-base font-bold text-white leading-snug line-clamp-2">
        {project.highlightTag ?? project.title}
      </p>

      <div className="flex flex-wrap gap-1.5">
        {previewTechs.map((tech) => (
          <span
            key={tech}
            className="bg-white/10 text-sky-100 text-[11px] font-semibold px-2.5 py-1 rounded-md border border-white/15"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
};

export default CarouselSlideHeader;
