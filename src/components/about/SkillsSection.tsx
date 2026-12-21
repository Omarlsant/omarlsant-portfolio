import React from 'react';
import { useTranslation } from 'react-i18next';
import { PowerSkillItem, TechnicalSkillCategory } from '../../data/about';

interface SkillsSectionProps {
  technicalSkills: TechnicalSkillCategory[];
  softSkills: PowerSkillItem[];
}

const cardClass =
  'bg-white border border-slate-200 rounded-2xl shadow-lg shadow-slate-200/40 p-6 sm:p-8 hover:border-sky-300 hover:shadow-xl hover:shadow-sky-100/60 hover:-translate-y-1 transition-all duration-300 flex flex-col';

const getChipClass = (tier: TechnicalSkillCategory['tier']): string =>
  tier === 'core'
    ? 'bg-sky-50 text-sky-700 border-sky-100'
    : 'bg-slate-100 text-slate-700 border-slate-200';

const SkillsSection: React.FC<SkillsSectionProps> = ({ technicalSkills, softSkills }) => {
  const { t } = useTranslation();

  return (
    <div className="mb-16">
      <h3 className="text-3xl font-bold mb-8 text-center text-slate-900">
        {t('about.capabilities')}
      </h3>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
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
                    className={`text-sm font-semibold px-3 py-1.5 rounded-lg border ${getChipClass(cat.tier)}`}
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
          <div className="flex flex-col justify-between gap-6 flex-grow">
            {softSkills.map((item) => (
              <div key={item.title}>
                <h5 className="font-bold text-slate-800 mb-1.5">{item.title}</h5>
                <p className="text-sm text-slate-600 leading-relaxed mb-3">{item.description}</p>
                <div className="flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-sky-50 text-sky-700 text-xs font-semibold px-2.5 py-1 rounded-lg border border-sky-100"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkillsSection;
