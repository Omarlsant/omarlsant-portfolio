import React from 'react';
import { useTranslation } from 'react-i18next';
import { FaBrain, FaBriefcase, FaDatabase } from 'react-icons/fa';
import profilePicSrc from '../../assets/images/photo-omar-lengua.webp';
import { ValuePillar } from '../../data/about';

interface AboutHeroProps {
  intro: string;
  pillars: ValuePillar[];
}

const pillarIcons = {
  data: FaDatabase,
  ai: FaBrain,
  business: FaBriefcase,
};

const AboutHero: React.FC<AboutHeroProps> = ({ intro, pillars }) => {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col items-center mb-16 mt-4">
      <img
        src={profilePicSrc}
        alt="Omar Lengua - Data Engineer"
        className="w-40 h-40 md:w-48 md:h-48 rounded-full object-cover border-4 border-white shadow-xl shadow-slate-300/50 mb-8"
      />
      <h2 className="text-4xl lg:text-5xl font-extrabold text-slate-900 mb-6">
        {t('about.title')}
      </h2>

      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm px-6 py-5 sm:px-8 sm:py-6 w-full max-w-4xl mb-8 text-center">
        <p className="text-base sm:text-lg leading-relaxed text-slate-600">
          {intro}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
        {pillars.map((pillar) => {
          const Icon = pillarIcons[pillar.icon];
          return (
            <article
              key={pillar.title}
              className="bg-white border border-slate-200 rounded-2xl shadow-lg shadow-slate-200/40 p-6 hover:border-sky-200 transition-colors duration-300 flex flex-col"
            >
              <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center mb-4">
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">{pillar.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{pillar.description}</p>
            </article>
          );
        })}
      </div>
    </div>
  );
};

export default AboutHero;
