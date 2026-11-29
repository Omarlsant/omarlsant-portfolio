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
      {experience.map((exp, index) => (
        <div
          key={index}
          className="bg-slate-50 border border-slate-200 rounded-xl p-5 sm:p-6 mb-6 border-l-4 border-l-slate-400"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2">
            <h4 className="text-xl font-bold text-slate-900">
              {exp.role}{' '}
              <span className="text-sky-600 font-semibold text-lg">@ {exp.company}</span>
            </h4>
            <span className="text-sm font-semibold bg-slate-200 text-slate-600 px-3 py-1 rounded-full w-fit mt-2 sm:mt-0">
              {exp.dates} {exp.duration}
            </span>
          </div>
          <p className="text-sm font-medium text-slate-500 mb-4 uppercase tracking-wider">
            {exp.location}
          </p>
          <p className="text-base text-slate-700 leading-relaxed mb-4">{exp.description}</p>
          <ul className="list-disc list-outside ml-5 text-slate-600 text-base space-y-2">
            {exp.descrip?.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default ExperienceSection;
