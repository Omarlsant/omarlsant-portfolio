import React from 'react';
import { useTranslation } from 'react-i18next';
import { AchievementItem } from '../../data/about';

interface AchievementsSectionProps {
  achievements: AchievementItem[];
}

const AchievementsSection: React.FC<AchievementsSectionProps> = ({ achievements }) => {
  const { t } = useTranslation();

  if (achievements.length === 0) return null;

  return (
    <section className="w-full max-w-5xl mt-12">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-extrabold text-slate-900 mb-3">
          {t('home.achievements.title')}
        </h2>
        <p className="text-slate-600 text-base max-w-2xl mx-auto">
          {t('home.achievements.subtitle')}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {achievements.map((item) => (
          <article
            key={item.title}
            className="group bg-white border border-slate-200/80 hover:border-sky-300 rounded-2xl p-6 shadow-md shadow-slate-200/50 hover:shadow-xl hover:shadow-sky-100/60 hover:-translate-y-1.5 transition-all duration-300 flex flex-col text-left"
          >
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-sky-600 group-hover:text-sky-700 transition-colors">
                {item.highlight}
              </span>
              <span className="text-xs font-semibold text-slate-400 whitespace-nowrap">
                {item.date}
              </span>
            </div>

            <h3 className="text-base font-bold text-slate-900 group-hover:text-sky-700 transition-colors mb-2 leading-snug">
              {item.title}
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              {item.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default AchievementsSection;
