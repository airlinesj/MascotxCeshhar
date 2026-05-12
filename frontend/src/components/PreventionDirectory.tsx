'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronDown, FiTrendingUp, FiDollarSign, FiAlertCircle, FiCheck } from 'react-icons/fi';

interface PreventionOption {
  id: string;
  name: string;
  icon: string;
  description: string;
  effectiveness: number;
  usage: string;
  pros: string[];
  cons: string[];
  cost: string;
  sideEffects: string[];
}

const PREVENTION_OPTIONS: PreventionOption[] = [
  {
    id: 'prep',
    name: 'PrEP (Pre-Exposure Prophylaxis)',
    icon: '💊',
    description: 'Daily pill that prevents HIV infection. For people at risk.',
    effectiveness: 99,
    usage: 'Take 1 pill daily at the same time',
    pros: ['99% effective when taken daily', 'Can start/stop whenever you want', 'Flexible'],
    cons: ['Requires daily pill commitment', 'Doesn\'t prevent other STIs'],
    cost: 'Free-$50/month depending on location',
    sideEffects: ['Nausea', 'Headaches', 'Rare: kidney issues']
  },
  {
    id: 'pep',
    name: 'PEP (Post-Exposure Prophylaxis)',
    icon: '⏰',
    description: 'Emergency medication taken after possible HIV exposure. Start within 72 hours.',
    effectiveness: 95,
    usage: 'Take for 28 days (28 pills total). Start ASAP after exposure.',
    pros: ['Lifesaver for emergencies', 'Only used when needed', 'Highly effective if quick'],
    cons: ['Must start within 72 hours', 'Side effects more common', 'Doesn\'t prevent pregnancy'],
    cost: '$300-1000 per course (emergency covered)',
    sideEffects: ['Nausea', 'Vomiting', 'Diarrhea', 'Fatigue']
  },
  {
    id: 'injection',
    name: 'Injectable Contraception',
    icon: '💉',
    description: 'Shot every 3 months (Depo) or yearly (SAYANA). No daily pill needed!',
    effectiveness: 97,
    usage: 'One injection every 3-12 months. Done at clinic in 2 minutes.',
    pros: ['Super long-lasting', 'Forget about it', 'Private', 'Can regulate periods'],
    cons: ['Can\'t reverse immediately', 'May have spotting at first', 'Need clinic visit'],
    cost: 'Free-$30 per injection (often free)',
    sideEffects: ['Irregular periods (normalizes)', 'Weight fluctuation', 'Headaches']
  },
  {
    id: 'implant',
    name: 'Implant (Arm Rod)',
    icon: '📌',
    description: 'Tiny rod in your arm lasting 3-5 years. Set and forget!',
    effectiveness: 99,
    usage: 'One small rod inserted under skin in upper arm. Lasts 3-5 years.',
    pros: ['99%+ effective', 'Can\'t forget it', 'Very discrete', 'Reversible'],
    cons: ['Small procedure needed', 'Upfront cost higher', 'Irregular periods possible'],
    cost: '$0-500 upfront (often covered)',
    sideEffects: ['Spotting initially', 'Some weight change', 'Headaches rare']
  },
  {
    id: 'iud',
    name: 'IUD (Copper or Hormonal)',
    icon: '🔄',
    description: 'T-shaped device in uterus. Works 5-10 years. No hormones (copper) or low hormones.',
    effectiveness: 99,
    usage: 'Inserted at clinic (5-10 min procedure). Lasts 5-10 years depending on type.',
    pros: ['Ultra effective', 'Very long-lasting', 'Nothing to remember', 'Can regulate periods (hormonal)'],
    cons: ['Small procedure + cramping', 'Spotting/heavy periods (copper)', 'Not STI protection'],
    cost: '$0-800 upfront (often free at govt clinics)',
    sideEffects: ['Cramping during/after insertion', 'Heavier periods (copper)', 'Spotting']
  },
  {
    id: 'condom',
    name: 'Condoms',
    icon: '🎈',
    description: 'Barrier protection. Prevents pregnancy AND STIs. Use with every hookup!',
    effectiveness: 98,
    usage: 'Roll on erect penis before any penetration. Use new one each time.',
    pros: ['Only STI protection', 'Available everywhere', 'No side effects', 'Easy to use', 'Cheap'],
    cons: ['Requires partner cooperation', 'Can break if not used right', 'Need one every time'],
    cost: 'Free-$1 per condom (often free at clinics)',
    sideEffects: ['Latex allergy? Get non-latex ones']
  }
];

interface AccordionItemProps {
  option: PreventionOption;
  isOpen: boolean;
  onToggle: () => void;
}

const AccordionItem = ({ option, isOpen, onToggle }: AccordionItemProps) => {
  return (
    <motion.div
      className="rounded-lg sm:rounded-2xl overflow-hidden bg-white dark:bg-gray-800 shadow-md hover:shadow-lg dark:hover:shadow-dark transition-shadow"
    >
      {/* Header */}
      <button
        onClick={onToggle}
        className="w-full p-3 sm:p-4 flex items-start gap-2 sm:gap-4 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
      >
        {/* Icon */}
        <div className="text-3xl sm:text-4xl flex-shrink-0">{option.icon}</div>

        {/* Content */}
        <div className="flex-1 text-left min-w-0">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <h3 className="font-bold text-base sm:text-lg text-gray-900 dark:text-white">{option.name}</h3>
            <motion.div
              animate={{ rotate: isOpen ? 180 : 0 }}
              className="text-safevoice-primary dark:text-safevoice-teal-400 flex-shrink-0"
            >
              <FiChevronDown />
            </motion.div>
          </div>
          <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mb-2">{option.description}</p>

          {/* Effectiveness Badge */}
          <div className="flex items-center gap-1 bg-green-100 dark:bg-green-900/30 px-2 sm:px-3 py-1 rounded-full w-fit">
            <FiTrendingUp className="text-green-600 dark:text-green-400 text-xs sm:text-sm" />
            <span className="text-xs sm:text-sm font-bold text-green-700 dark:text-green-300">{option.effectiveness}% effective</span>
          </div>
        </div>
      </button>

      {/* Expanded Details */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="border-t border-gray-200 dark:border-gray-700 bg-gradient-to-br from-gray-50 dark:from-gray-700 to-white dark:to-gray-800 px-3 sm:px-4 py-3 sm:py-4 space-y-3 sm:space-y-4"
          >
            {/* How to Use */}
            <div>
              <h4 className="font-bold text-gray-900 dark:text-white text-xs sm:text-sm mb-2">💬 How to Use</h4>
              <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-300">{option.usage}</p>
            </div>

            {/* Pros & Cons */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
              <div>
                <h4 className="font-bold text-green-700 dark:text-green-300 text-xs sm:text-sm mb-2 flex items-center gap-2">
                  <FiCheck /> Pros
                </h4>
                <ul className="space-y-1">
                  {option.pros.map((pro, i) => (
                    <li key={i} className="text-xs sm:text-sm text-gray-700 dark:text-gray-300 flex gap-2">
                      <span className="text-green-600 dark:text-green-400">✓</span> {pro}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-orange-700 dark:text-orange-300 text-xs sm:text-sm mb-2 flex items-center gap-2">
                  <FiAlertCircle /> Things to Know
                </h4>
                <ul className="space-y-1">
                  {option.cons.map((con, i) => (
                    <li key={i} className="text-xs sm:text-sm text-gray-700 dark:text-gray-300 flex gap-2">
                      <span className="text-orange-600 dark:text-orange-400">•</span> {con}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Cost */}
            <div className="bg-blue-50 dark:bg-blue-900/30 rounded-lg sm:rounded-xl p-2 sm:p-3 flex items-start gap-3">
              <FiDollarSign className="text-blue-600 dark:text-blue-400 text-lg flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-xs sm:text-sm font-semibold text-blue-900 dark:text-blue-300">Cost</p>
                <p className="text-xs sm:text-sm text-blue-800 dark:text-blue-200">{option.cost}</p>
              </div>
            </div>

            {/* Side Effects */}
            {option.sideEffects.length > 0 && (
              <div className="bg-yellow-50 dark:bg-yellow-900/30 rounded-lg sm:rounded-xl p-2 sm:p-3">
                <p className="text-xs sm:text-sm font-semibold text-yellow-900 dark:text-yellow-300 mb-2">⚠️ Possible Side Effects</p>
                <div className="flex flex-wrap gap-2">
                  {option.sideEffects.map((effect, i) => (
                    <span
                      key={i}
                      className="text-xs bg-yellow-200 dark:bg-yellow-700 text-yellow-900 dark:text-yellow-100 px-2 sm:px-2.5 py-1 rounded-full"
                    >
                      {effect}
                    </span>
                  ))}
                </div>
                <p className="text-xs text-yellow-800 dark:text-yellow-200 mt-2">Most side effects reduce after 3 months. Talk to a healthcare provider about YOUR concerns.</p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export const PreventionDirectory = () => {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-3 sm:space-y-4"
    >
      {/* Info Banner */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-blue-100 dark:from-blue-900/30 to-cyan-100 dark:to-cyan-900/30 rounded-lg sm:rounded-2xl p-3 sm:p-4 border-l-4 border-blue-500 dark:border-blue-400"
      >
        <p className="text-xs sm:text-sm font-semibold text-blue-900 dark:text-blue-300 flex items-center gap-2 flex-wrap">
          💡 <span>No single perfect option - find what works for YOUR body and lifestyle</span>
        </p>
      </motion.div>

      {/* Options Grid */}
      <div className="space-y-2 sm:space-y-3">
        {PREVENTION_OPTIONS.map((option, idx) => (
          <motion.div
            key={option.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
          >
            <AccordionItem
              option={option}
              isOpen={expandedId === option.id}
              onToggle={() => setExpandedId(expandedId === option.id ? null : option.id)}
            />
          </motion.div>
        ))}
      </div>

      {/* Footer Note */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="bg-gradient-to-r from-purple-100 dark:from-purple-900/30 to-pink-100 dark:to-pink-900/30 rounded-lg sm:rounded-2xl p-3 sm:p-4 border border-purple-300 dark:border-purple-600"
      >
        <p className="text-xs sm:text-sm text-purple-900 dark:text-purple-300 font-semibold mb-2">💭 Can't decide?</p>
        <p className="text-xs sm:text-sm text-purple-800 dark:text-purple-200">
          Talk to a healthcare provider! They can help you choose based on YOUR body, lifestyle, and goals. No judgment. Totally confidential. You deserve personalized advice. 🔒
        </p>
      </motion.div>
    </motion.div>
  );
};
