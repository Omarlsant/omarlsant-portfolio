import React from 'react';
import { useTranslation } from 'react-i18next';
import { ExperienceItem } from '../../data/about';

interface ExperienceSectionProps {
  experience: ExperienceItem[];
}

const ExperienceSection: React.FC<ExperienceSectionProps> = ({ experience }) => {
  const { t } = useTranslation();

  return (
    <div className="mb-16">
      <h3 className="text-3xl font-bold mb-8 text-center text-slate-900">
        {t('about.experience')}
      </h3>
      <div className="space-y-4">
        {experience.map((exp, index) => (
          <div
            key={index}
            className="group bg-white border border-slate-200 rounded-xl p-5 sm:p-6 border-l-4 border-l-slate-400 hover:border-sky-300 hover:border-l-sky-500 shadow-md shadow-slate-200/40 hover:shadow-xl hover:shadow-sky-100/60 hover:-translate-y-1 transition-all duration-300"
          >
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-1.5">
              <div className="min-w-0">
                <h4 className="text-lg sm:text-xl font-bold text-slate-900 group-hover:text-sky-700 transition-colors leading-snug">
                  {exp.role}{' '}
                  <span className="text-sky-600 font-semibold">@ {exp.company}</span>
                </h4>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mt-1">
                  {exp.location}
                </p>
              </div>
              <span className="text-xs sm:text-sm font-semibold bg-slate-100 text-slate-600 border border-slate-200 px-3 py-1 rounded-full whitespace-nowrap shrink-0 w-fit">
                {exp.dates} {exp.duration}
              </span>
            </div>

            {exp.description && (
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed mt-3">
                {exp.description}
              </p>
            )}
            {exp.descrip && exp.descrip.length > 0 && (
              <ul className="list-disc list-outside ml-5 text-slate-600 text-sm sm:text-base space-y-1.5 mt-3 leading-relaxed">
                {exp.descrip.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExperienceSection;
