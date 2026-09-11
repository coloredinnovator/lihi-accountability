"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

interface FaqItem {
  question: string;
  answer: string;
}

const faqs: FaqItem[] = [
  {
    question: "Who can submit an intake report?",
    answer: "Anyone — current or former residents, family members, staff, contractors, neighbors, or community members who have witnessed safety violations, maintenance neglect, or emergency response failures at any LIHI-operated facility. Anonymous reports are fully accepted."
  },
  {
    question: "Is my report confidential?",
    answer: "Yes. All communications are handled under litigation work-product protections. You may submit anonymously without providing any contact information. Your report becomes part of a protected evidentiary record."
  },
  {
    question: "What happens with the information I submit?",
    answer: "Reports are cataloged and cross-referenced against public records, inspection histories, and existing evidentiary documentation. Verified information may be incorporated into the formal legal complaint being prepared for filing in King County Superior Court on November 25, 2026."
  },
  {
    question: "Is this connected to LIHI or the government?",
    answer: "No. This is a completely independent investigation and documentation hub. It is not affiliated with LIHI, any government agency, or any other organization. This effort is separate from Maroon Technologies operations."
  }
];

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="space-y-4">
      {faqs.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={idx} className="glass rounded-xl overflow-hidden animate-fade-up" style={{ animationDelay: `${idx * 100}ms` }}>
            <button 
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="w-full flex items-center justify-between p-5 text-left group"
            >
              <span className="text-sm font-semibold text-white group-hover:text-brand-300 transition-colors pr-4">
                {faq.question}
              </span>
              <svg 
                className={cn("w-5 h-5 text-gray-500 flex-shrink-0 transition-transform duration-300", isOpen && "rotate-180")} 
                fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7"/>
              </svg>
            </button>
            <div className={cn("faq-answer", isOpen && "open")}>
              <div className="px-5 pb-5 text-sm text-gray-400 leading-relaxed">
                {faq.answer}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
