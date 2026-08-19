'use client';

import { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { anton } from './fonts';
import './FaqSection.css';

const FAQS = [
  {
    q: 'What is creatine?',
    a: 'Creatine is a naturally occurring compound found in your muscles that helps produce energy during high-intensity exercise. Supplementing with creatine can improve strength, power, and athletic performance.',
  },
  {
    q: 'When should I take creatine?',
    a: 'Creatine can be taken any time of day. Many people prefer taking it around their workout, but consistency matters more than timing — the key is taking it daily.',
  },
  {
    q: 'How long does it take for creatine to work?',
    a: 'Most people notice benefits within 1-2 weeks of consistent daily use, with full saturation typically occurring around the 3-4 week mark.',
  },
  {
    q: 'Is creatine safe?',
    a: 'Yes. Creatine is one of the most researched supplements available and is considered safe for long-term use by healthy adults when taken as directed.',
  },
  {
    q: 'Does creatine cause hair loss?',
    a: 'There is no strong scientific evidence directly linking creatine supplementation to hair loss. Current research on this connection remains limited and inconclusive.',
  },
  {
    q: 'Will creatine make me gain weight?',
    a: 'Creatine can cause a small increase in water retention within the muscles early on. This is not fat gain, and often supports strength and performance gains over time.',
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="faq-section">
      <div className="faq-container">

        <div className="faq-heading-wrapper">
          <h2 className={`${anton.className} faq-heading`}>
            FREQUENTLT
          </h2>

          <div className="faq-heading-highlight">
            <h2 className={`${anton.className} faq-heading-highlight-text`}>
              ASKED QUESTIONS
            </h2>
          </div>
        </div>

        <div className="faq-list">
          {FAQS.map((item, i) => {
            const isOpen = openIndex === i;

            return (
              <div className="faq-item" key={item.q}>

                <button
                  onClick={() => setOpenIndex(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  className={`${anton.className} faq-question ${
                    isOpen ? 'faq-question-open' : 'faq-question-closed'
                  }`}
                >
                  <span>{item.q.toUpperCase()}</span>

                  <span className="faq-icon">
                    {isOpen ? (
                      <X className="faq-icon-svg" />
                    ) : (
                      <Plus className="faq-icon-svg" />
                    )}
                  </span>
                </button>

                <div
                  className={`faq-answer-wrapper ${
                    isOpen ? 'faq-answer-open' : 'faq-answer-closed'
                  }`}
                >
                  <div className="faq-answer-inner">
                    <div className="faq-answer-text">
                      {item.a}
                    </div>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}