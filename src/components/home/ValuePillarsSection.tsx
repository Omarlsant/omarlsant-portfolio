import React from 'react';
import { FaBrain, FaBriefcase, FaDatabase } from 'react-icons/fa';
import { ValuePillar } from '../../data/about';

interface ValuePillarsSectionProps {
  pillars: ValuePillar[];
}

const pillarIcons = {
  data: FaDatabase,
  ai: FaBrain,
  business: FaBriefcase,
};

const ValuePillarsSection: React.FC<ValuePillarsSectionProps> = ({ pillars }) => {
  if (pillars.length === 0) return null;

  return (
    <section className="w-full max-w-5xl mt-2">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {pillars.map((pillar) => {
          const Icon = pillarIcons[pillar.icon];
          return (
            <article
              key={pillar.title}
              className="group bg-white border border-slate-200/80 hover:border-sky-300 rounded-2xl p-6 shadow-md shadow-slate-200/50 hover:shadow-xl hover:shadow-sky-100/60 hover:-translate-y-1 transition-all duration-300 flex flex-col text-left"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-sky-50 group-hover:bg-sky-100 text-sky-600 flex items-center justify-center shrink-0 transition-colors">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-sky-700 transition-colors leading-snug">
                  {pillar.title}
                </h3>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">{pillar.description}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default ValuePillarsSection;
