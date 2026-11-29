import React from 'react';
import { useTranslation } from 'react-i18next';
import profilePicSrc from '../../assets/images/photo-omar-lengua.webp';

interface AboutHeroProps {
  paragraphs: string[];
}

const AboutHero: React.FC<AboutHeroProps> = ({ paragraphs }) => {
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

      <div className="bg-white border border-slate-200 rounded-2xl shadow-xl shadow-slate-200/40 p-6 sm:p-8 hover:border-sky-200 transition-colors duration-300 w-full max-w-4xl space-y-4">
        {paragraphs.map((paragraph, index) => (
          <p key={index} className="text-base sm:text-lg leading-relaxed text-slate-600 text-left sm:text-justify">
            {paragraph}
          </p>
        ))}
      </div>
    </div>
  );
};

export default AboutHero;
