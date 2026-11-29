import React from 'react';
import { useTranslation } from 'react-i18next';
import { TechnicalSkillCategory } from '../../data/about';

interface SkillsSectionProps {
  technicalSkills: TechnicalSkillCategory[];
  softSkills: string[];
}

const cardClass =
  'bg-white border border-slate-200 rounded-2xl shadow-xl shadow-slate-200/40 p-6 sm:p-8 hover:border-sky-200 transition-colors duration-300';

const SkillsSection: React.FC<SkillsSectionProps> = ({ technicalSkills, softSkills }) => {
  const { t } = useTranslation();

  return (
    <div className="mb-16">
      <h3 className="text-3xl font-bold mb-8 text-center text-slate-900">
        {t('about.capabilities')}
      </h3>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className={cardClass}>
          <h4 className="text-2xl font-bold mb-6 text-sky-600 border-b border-slate-100 pb-4">
            {t('about.technicalStack')}
          </h4>
          {technicalSkills.map((cat, index) => (
            <div key={index} className="mb-6 last:mb-0">
              <h5 className="font-bold text-slate-800 mb-3">{cat.category}</h5>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="bg-sky-50 text-sky-700 text-sm font-semibold px-3 py-1.5 rounded-lg border border-sky-100"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className={cardClass}>
          <h4 className="text-2xl font-bold mb-6 text-sky-600 border-b border-slate-100 pb-4">
            {t('about.softSkills')}
          </h4>
          <ul className="grid grid-cols-1 gap-y-5 gap-x-2 text-slate-700 font-medium">
            {softSkills.map((skill, index) => (
              <li key={index} className="flex text-justify items-start gap-2">
                <span className="w-1.5 h-1.5 bg-sky-500 rounded-full block mt-2 flex-shrink-0" />
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default SkillsSection;
