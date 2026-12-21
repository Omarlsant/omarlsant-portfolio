import React from 'react';
import { useTranslation } from 'react-i18next';
import { CertificationItem, EducationItem } from '../../data/about';

interface EducationAndCertsSectionProps {
  education: EducationItem[];
  certifications: CertificationItem[];
}

const sectionCardClass =
  'group bg-white border border-slate-200 rounded-xl p-5 sm:p-6 border-l-4 border-l-sky-500 shadow-md shadow-slate-200/40 hover:border-sky-300 hover:shadow-xl hover:shadow-sky-100/60 hover:-translate-y-1 transition-all duration-300';

const EducationAndCertsSection: React.FC<EducationAndCertsSectionProps> = ({
  education,
  certifications,
}) => {
  const { t } = useTranslation();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
      <div>
        <h3 className="text-3xl font-bold mb-8 text-slate-900 text-center md:text-left">
          {t('about.education')}
        </h3>
        <div className="space-y-4">
          {education.map((edu, index) => (
            <div key={index} className={sectionCardClass}>
              <h4 className="text-lg font-bold text-slate-900 group-hover:text-sky-700 transition-colors mb-1">
                {edu.title}{' '}
                {edu.current && (
                  <span className="text-xs bg-sky-100 text-sky-700 font-bold px-2 py-0.5 rounded ml-2 uppercase tracking-wide">
                    {t('about.ongoing')}
                  </span>
                )}
              </h4>
              <p className="text-md text-sky-700 font-semibold mb-1">{edu.institution}</p>
              <p className="text-sm font-medium text-slate-500">{edu.dates}</p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-3xl font-bold mb-8 text-slate-900 text-center md:text-left">
          {t('about.certifications')}
        </h3>
        <div className="space-y-4">
          {certifications.map((cert, index) => (
            <div key={index} className={`${sectionCardClass} flex items-center justify-between`}>
              <div className="flex-grow pr-4">
                <h4 className="text-base font-bold text-slate-900 group-hover:text-sky-700 transition-colors leading-tight mb-1">
                  {cert.name}
                </h4>
                <p className="text-sm font-medium text-slate-500">{cert.issuer}</p>
                {cert.date && (
                  <p className="text-xs font-semibold text-sky-600 mt-1">{cert.date}</p>
                )}
              </div>
              {cert.badgeUrl && (
                <div className="flex-shrink-0 w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center p-1">
                  <img
                    src={cert.badgeUrl}
                    alt={cert.name}
                    className="w-full h-full object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EducationAndCertsSection;
