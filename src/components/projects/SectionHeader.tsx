import React from 'react';

interface SectionHeaderProps {
  highlight: string;
  rest: string;
  description?: string;
}

/** Cabecera de sección reutilizable con el estilo de borde lateral del portfolio. */
const SectionHeader: React.FC<SectionHeaderProps> = ({ highlight, rest, description }) => (
  <div className="mb-8">
    <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 border-l-[5px] border-sky-500 pl-4 rounded-xs">
      <span className="text-sky-600 font-black">{highlight}</span>
      {rest ? ` ${rest}` : null}
    </h2>
    {description && (
      <p className="mt-3 pl-[21px] text-slate-600 text-sm sm:text-base max-w-3xl leading-relaxed">
        {description}
      </p>
    )}
  </div>
);

export default SectionHeader;
