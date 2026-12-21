import React, { useState } from 'react';
import { ProjectScreenshot } from '../../data/projects';

interface ProjectScreenshotsProps {
  screenshots?: ProjectScreenshot[];
  title: string;
}

/** Galería ligera con pie honesto y ampliación al hacer clic dentro del modal. */
const ProjectScreenshots: React.FC<ProjectScreenshotsProps> = ({ screenshots, title }) => {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  if (!screenshots || screenshots.length === 0) return null;

  const active = screenshots[activeIndex] ?? screenshots[0];

  return (
    <div className="pt-2">
      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3 border-b border-slate-100 pb-2">
        {title}
      </h4>

      <figure className="bg-slate-50 border border-slate-200 rounded-xl overflow-hidden">
        <a
          href={active.src}
          target="_blank"
          rel="noopener noreferrer"
          className="block bg-white border-b border-slate-200 overflow-hidden"
        >
          <img
            src={active.src}
            alt={active.alt}
            loading="lazy"
            className="w-full max-h-80 object-contain mx-auto bg-slate-950/5 hover:opacity-95 transition-opacity"
          />
        </a>
        <figcaption className="px-4 py-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
          {active.caption}
        </figcaption>
      </figure>

      {screenshots.length > 1 && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-3">
          {screenshots.map((shot, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={shot.src}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`rounded-lg overflow-hidden border-2 transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-sky-500 ${
                  isSelected ? 'border-sky-600 shadow-sm' : 'border-slate-200 opacity-75 hover:opacity-100'
                }`}
              >
                <img
                  src={shot.src}
                  alt={shot.alt}
                  loading="lazy"
                  className="w-full h-16 object-cover object-top"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ProjectScreenshots;
