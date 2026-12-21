import React from 'react';
import { useTranslation } from 'react-i18next';
import { LanguageItem, VolunteeringItem } from '../../data/about';

interface VolunteeringAndLanguagesSectionProps {
  volunteering: VolunteeringItem;
  languages: LanguageItem[];
}

const VolunteeringAndLanguagesSection: React.FC<VolunteeringAndLanguagesSectionProps> = ({
  volunteering,
  languages,
}) => {
  const { t } = useTranslation();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2">
        <h3 className="text-2xl font-bold mb-6 text-slate-900">{t('about.volunteering')}</h3>
        <div className="group bg-white border border-slate-200 rounded-xl p-5 sm:p-6 border-l-4 border-l-indigo-400 hover:border-sky-300 hover:border-l-sky-500 shadow-md shadow-slate-200/40 hover:shadow-xl hover:shadow-sky-100/60 hover:-translate-y-1 transition-all duration-300 h-[calc(100%-4rem)]">
          <h4 className="text-xl font-bold text-slate-900 group-hover:text-sky-700 transition-colors mb-1">{volunteering.role}</h4>
          <p className="text-sm font-semibold text-indigo-600 mb-4">
            {volunteering.organization} | {volunteering.dates}
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">{volunteering.description}</p>
          <p className="text-sm font-semibold text-slate-500">
            {t('about.testedPlatforms')}:{' '}
            <span className="text-slate-800">{volunteering.platforms}</span>
          </p>
        </div>
      </div>

      <div className="lg:col-span-1">
        <h3 className="text-2xl font-bold mb-6 text-slate-900">{t('about.languages')}</h3>
        <div className="space-y-4">
          {languages.map((lang, index) => (
            <div
              key={index}
              className="flex justify-between items-center bg-white border border-slate-200 rounded-xl px-5 py-4 shadow-md shadow-slate-200/40 hover:border-sky-300 hover:shadow-lg hover:shadow-sky-100/60 hover:-translate-y-0.5 transition-all duration-300"
            >
              <span className="font-bold text-slate-800">{lang.lang}</span>
              <span className="text-sm font-bold text-sky-600 bg-sky-50 px-3 py-1 rounded-md">
                {lang.level}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default VolunteeringAndLanguagesSection;
