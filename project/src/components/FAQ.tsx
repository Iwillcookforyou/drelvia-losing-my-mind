import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "Do I need prior experience to start?",
    answer: "No. These courses are designed for complete beginners. We start from the basics and walk you through every step. If you can use a computer and follow instructions, you can do this."
  },
  {
    question: "How much money do I need to get started?",
    answer: "It varies by business model. For dropshipping, expect $500-$1,000 for ads and initial setup. Amazon FBA typically needs $1,500-$2,000 for inventory and tools. SMMA can start with as little as $500 for basic software and ads. The course price is separate from your starting capital."
  },
  {
    question: "How long until I see results?",
    answer: "Most students make their first sale within 30-60 days. Getting to consistent $5K-$10K monthly income typically takes 3-6 months of focused work. Results depend on how much time you put in and market conditions."
  },
  {
    question: "Is this lifetime access?",
    answer: "Yes. Pay once, access forever. You'll also get all future updates and new modules we add to the course at no extra charge."
  },
  {
    question: "What if I don't have much time?",
    answer: "You'll need at least 5-10 hours per week to see real progress. This isn't passive income at first—you're building a real business. But once it's set up, you can reduce your time commitment significantly."
  },
  {
    question: "Can I get a refund if it doesn't work for me?",
    answer: "Currently, all sales are final. We're confident in the quality of our courses, but success requires your effort and commitment. Review the course details carefully before purchasing."
  },
  {
    question: "Do you offer payment plans?",
    answer: "Not at this time. All courses require a one-time payment. However, most students recover their investment within 60-90 days of launching."
  },
  {
    question: "Will I get support if I'm stuck?",
    answer: "Yes. Each course includes access to a private community where you can ask questions, share wins, and get help from both instructors and other students who are on the same journey."
  }
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="bg-gradient-to-br from-gray-900 via-blue-950 to-black py-20 border-t border-blue-900/30">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Common questions
          </h2>
          <p className="text-lg text-gray-300">
            Everything you need to know before getting started
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-blue-900/30 rounded-lg overflow-hidden hover:border-blue-700/50 transition-colors"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-4 flex items-center justify-between text-left bg-blue-950/30 hover:bg-blue-950/50 transition-colors"
              >
                <span className="font-semibold text-white pr-8">{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-gray-400 flex-shrink-0 transition-transform ${
                    openIndex === index ? 'transform rotate-180' : ''
                  }`}
                />
              </button>
              {openIndex === index && (
                <div className="px-6 pb-4 pt-2 bg-blue-950/50 border-t border-blue-900/30">
                  <p className="text-gray-300 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
