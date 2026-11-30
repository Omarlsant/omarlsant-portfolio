import React from 'react';

interface ScrollToTopButtonProps {
  visible: boolean;
  onClick: () => void;
  positionClass?: string;
}

const ScrollToTopButton: React.FC<ScrollToTopButtonProps> = ({
  visible,
  onClick,
  positionClass = 'right-5 z-40',
}) => {
  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Scroll to top"
      className={`fixed bottom-5 ${positionClass} p-3 rounded-full bg-slate-900 text-white shadow-xl hover:bg-slate-800 transition-all duration-300 cursor-pointer`}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
      </svg>
    </button>
  );
};

export default ScrollToTopButton;
