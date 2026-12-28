import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Who is eligible to enter the £750 sweepstake?',
    answer:
      'Entry is open to eligible participants aged 18 or older at the time of entry. One entry per person applies unless specified otherwise on the official offer page.',
  },
  {
    question: 'Is a purchase required to participate?',
    answer:
      'No purchase is necessary to view or enter this promotional sweepstake. Simply click the main button to go straight to the offer page and review the participation steps.',
  },
  {
    question: 'How do I receive the £750 gift card if selected?',
    answer:
      'Selected participants are contacted via the email address provided during entry on the partner offer page. Digital gift card delivery details and verification steps are shared directly.',
  },
  {
    question: 'Is this directly affiliated with Coach?',
    answer:
      'No. This page is an independent promotional sweepstake landing page inspired by heritage leather-goods design. Coach is a registered trademark of its respective owner.',
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="mx-auto max-w-4xl px-6 py-20 md:py-24">
      <div className="mb-12">
        <p className="text-xs font-medium tracking-wide text-neutral-500">Details & Terms</p>
        <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-black md:text-4xl">
          Frequently Asked Questions
        </h2>
      </div>

      <div className="border-t border-neutral-200">
        {FAQ_ITEMS.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <div key={item.question} className="border-b border-neutral-200">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="flex w-full items-center justify-between gap-6 py-6 text-left transition-colors hover:text-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
              >
                <span className="font-display text-lg font-medium text-black">
                  {item.question}
                </span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-neutral-500 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-black' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {isOpen && (
                <div className="pb-6 pr-10 text-sm leading-relaxed text-neutral-600 md:text-base">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
