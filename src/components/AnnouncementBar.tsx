import React from 'react';
import { Link } from 'react-router-dom';

export const AnnouncementBar: React.FC = () => {
  return (
    <div className="bg-[var(--ink)] text-[var(--ivory)] text-xs py-2 px-4 border-b border-white/10">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
        <p className="m-0 text-[12px] tracking-wide text-[var(--ivory)]/90">
          Made-to-order options available · Pakistan delivery · Student demo
        </p>
        <div className="hidden sm:flex items-center gap-4 text-[12px] text-[var(--ivory)]/75">
          <span>Currency: PKR</span>
          <Link
            to="/project-insights"
            className="underline underline-offset-4 hover:text-[var(--ivory)] transition-colors"
          >
            Project Insights
          </Link>
        </div>
      </div>
    </div>
  );
};
