import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

export const FaqPage: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: 'How does complimentary express courier delivery work?',
      a: 'All orders over $300 receive complimentary DHL/FedEx Express courier shipping with real-time GPS tracking and signature delivery.',
    },
    {
      q: 'What is AI Style DNA and how does it personalize my experience?',
      a: 'AI Style DNA is our propriety styling model powered by Gemini. By taking a 3-question quiz or uploading a moodboard image, the system categorizes your fashion archetype (e.g. Quiet Architect, Old Money Heiress) and reorders product listings to match your preferred palette.',
    },
    {
      q: 'What is your returns policy?',
      a: 'We offer a 30-day complimentary return window for unworn items with original tags attached. We provide pre-paid courier pick-up from your home.',
    },
    {
      q: 'Where are AURACLUB garments manufactured?',
      a: 'All tailoring, leathergoods, and knits are produced in Florence, Biella, and Como, Italy in family-owned certified zero-waste artisan facilities.',
    },
    {
      q: 'Can I purchase complete 7-piece outfits with one click?',
      a: 'Yes! Use our AI Outfit Builder or visit the Outfits lookbook page to add harmonized 7-piece sets directly to your shopping bag.',
    },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="text-center space-y-3">
        <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C19A6B]">
          AURACLUB Client Services
        </span>
        <h1 className="font-editorial text-4xl font-light text-[#121212]">
          Frequently Asked Questions
        </h1>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, idx) => (
          <div
            key={idx}
            className="p-6 bg-white rounded-2xl border border-[#EAE7DC] shadow-2xs space-y-2"
          >
            <button
              onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
              className="w-full flex justify-between items-center text-left font-editorial text-xl font-normal text-[#121212] cursor-pointer"
            >
              <span>{faq.q}</span>
              {openIdx === idx ? (
                <ChevronUp className="w-5 h-5 text-[#C19A6B]" />
              ) : (
                <ChevronDown className="w-5 h-5 text-gray-400" />
              )}
            </button>
            {openIdx === idx && (
              <p className="text-xs text-gray-600 font-light leading-relaxed pt-2 border-t border-[#F0ECE1]">
                {faq.a}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
