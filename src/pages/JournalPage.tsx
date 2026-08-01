import React from 'react';
import { JOURNAL_ARTICLES } from '../data/journal';

export const JournalPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C19A6B]">
          AURACLUB Private Journal
        </span>
        <h1 className="font-editorial text-4xl sm:text-6xl font-light text-[#121212]">
          Stories on Presence, Fiber & Form
        </h1>
        <p className="text-xs text-gray-500 font-light max-w-xl mx-auto">
          Deep dives into Mongolian cashmere harvesting, Tuscan leather tanning, and the philosophy of quiet style.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {JOURNAL_ARTICLES.map((article) => (
          <div
            key={article.id}
            className="p-8 bg-white rounded-3xl border border-[#EAE7DC] shadow-sm space-y-6 group hover:shadow-xl transition-all"
          >
            <div className="aspect-[16/9] rounded-2xl overflow-hidden bg-[#F5F3EE]">
              <img
                src={article.coverImage}
                alt={article.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between text-[11px] uppercase tracking-widest text-[#C19A6B] font-bold">
                <span>{article.category}</span>
                <span className="text-gray-400">{article.date} • {article.readTime}</span>
              </div>

              <h2 className="font-editorial text-3xl font-light text-[#121212] group-hover:text-[#C19A6B] transition-colors">
                {article.title}
              </h2>

              <p className="text-xs text-gray-600 font-light leading-relaxed">
                {article.content}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
