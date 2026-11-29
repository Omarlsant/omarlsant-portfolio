import React from 'react';
import { useTranslation } from 'react-i18next';
import { FaTrophy } from 'react-icons/fa';
import { AchievementItem } from '../../data/about';

interface AchievementsSectionProps {
  achievements: AchievementItem[];
}

const AchievementsSection: React.FC<AchievementsSectionProps> = ({ achievements }) => {
  const { t } = useTranslation();

  if (achievements.length === 0) return null;

  return (
    <div className="mb-16">
      <h3 className="text-3xl font-bold mb-8 text-center text-slate-900">
        {t('about.achievements')}
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {achievements.map((item, index) => (
          <article
            key={index}
            className="bg-white border border-slate-200 rounded-2xl p-6 shadow-md shadow-slate-200/40 hover:border-sky-300 transition-colors duration-200 flex flex-col"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full bg-sky-50 text-sky-700 border border-sky-200/80">
                <FaTrophy className="w-3 h-3 text-sky-600" />
                {item.highlight ?? item.date}
              </span>
              <span className="text-xs font-semibold text-slate-500">{item.date}</span>
            </div>

            <h4 className="text-lg font-bold text-slate-900 mb-2 leading-snug">
              {item.title}
            </h4>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {item.description}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
};

export default AchievementsSection;
