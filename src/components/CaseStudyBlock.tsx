import React from 'react';

interface CaseStudyBlockProps {
  icon: React.ReactNode;
  iconColorClass: string;
  title: string;
  body: string;
}

const CaseStudyBlock: React.FC<CaseStudyBlockProps> = ({
  icon,
  iconColorClass,
  title,
  body,
}) => (
  <div className="bg-slate-50/80 border border-slate-200/60 rounded-xl p-4 sm:p-5 hover:border-slate-300 transition-colors">
    <div className={`flex items-center gap-2 mb-2 ${iconColorClass}`}>
      {icon}
      <h3 className="text-slate-900 font-semibold text-base sm:text-lg">{title}</h3>
    </div>
    <p className="text-slate-600 leading-relaxed text-sm sm:text-base pl-6">{body}</p>
  </div>
);

export default CaseStudyBlock;
