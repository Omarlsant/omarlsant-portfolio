import React from 'react';
import { useTranslation } from 'react-i18next';
import profilePicSrc from '../../assets/images/profile/photo-omar-lengua.webp';

interface AboutHeroProps {
  intro: string;
}

const AboutHero: React.FC<AboutHeroProps> = ({ intro }) => {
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

      <div className="bg-white border border-slate-200 rounded-2xl shadow-md shadow-slate-200/40 hover:border-sky-300 hover:shadow-lg hover:shadow-sky-100/60 transition-all duration-300 px-6 py-5 sm:px-8 sm:py-6 w-full max-w-4xl text-center">
        <p className="text-base sm:text-lg leading-relaxed text-slate-600">
          {intro}
        </p>
      </div>
    </div>
  );
};

export default AboutHero;
