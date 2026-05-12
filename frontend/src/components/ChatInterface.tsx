'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSend, FiTrendingUp } from 'react-icons/fi';
import { VoiceButton } from './VoiceButton';

interface Message {
  id: string;
  type: 'user' | 'ai';
  content: string;
  timestamp: Date;
}

interface ChatInterfaceProps {
  covertMode?: boolean;
}

const AI_RESPONSES = {
  prep: '💊 **PrEP (Pre-Exposure Prophylaxis)** is a daily medication that can reduce the risk of HIV infection by up to 99% when taken consistently. It\'s especially effective for people at higher risk. You take it before potential exposure (not after). Available as a daily pill (Truvada) or injectable (Cabotegravir). Side effects are usually minimal. Want to know about access or effectiveness?',
  pep: '🚨 **PEP (Post-Exposure Prophylaxis)** is emergency medication taken AFTER potential HIV exposure. You must start it within 72 hours (ideally within 24 hours) and take it for 28 days. It\'s about 81-95% effective depending on when you start. This is different from PrEP - it\'s for emergencies, not daily use. Where can I help more?',
  pregnant: '🤰 **Pregnancy & Contraception**: Congratulations if you\'re expecting! Different methods have different safety profiles. Some are safe during pregnancy (like condoms), others aren\'t (like pills). If you\'re planning pregnancy, we can discuss options that are safe before and during. Need specific information about a method?',
  side_effects: '⚠️ **Side Effects vary by method**: Birth control pills might cause nausea or headaches (usually temporary). Long-acting methods can cause irregular periods initially. Injectables might have weight changes. IUDs can cause cramping. Most side effects reduce after 3 months. The best method is one you\'ll use consistently. Which method interests you?',
  cost: '💰 **Cost & Access**: Many clinics offer contraception at reduced cost or free! Your university health center likely has programs. Government clinics typically charge less. Some NGOs provide free services. The cost shouldn\'t stop you from getting protected. Where are you located? I can help with general access info.',
  default: '👋 **Hello!** I\'m SafeVoice AI - here to answer your health questions without judgment. I can help you understand: HIV prevention (PrEP/PEP), contraception options, side effects, access to services, and more. Ask me anything! No question is too personal here. 🔒',
  access: '🏥 **Finding Services**: Most universities have health centers with contraception and STI testing. Government clinics are often free or low-cost. Private pharmacies sell over-the-counter methods. Many NGOs provide confidential services. Want help finding specific services near you?',
  period: '🗓️ **Menstrual Health**: Irregular periods are common - don\'t worry! Stress, exercise, weight changes, or contraceptives can affect your cycle. Heavy periods? Mood changes? These are treatable. Many contraceptive methods can regulate periods or reduce them. Worth discussing with a healthcare provider for personalized advice.',
  consent: '💭 **Consent matters**: You have the right to choose (or not choose) any contraception. Your partner\'s preferences matter, but YOUR body, YOUR choice. You should never feel pressured. If someone is pressuring you into/away from contraception, that\'s a red flag. You deserve respectful healthcare.',
  sti: '🔬 **STI Testing & Prevention**: Testing is quick, confidential, and often free/cheap. Most STIs are easily treatable. Condoms prevent most STIs (84-95% effective). Regular testing + condoms + honest communication = safer sex. Don\'t shame yourself - most people get tested at some point. Very normal!',
  virgin: '🌟 **First Time Nervous?**: That\'s completely normal! Start with open communication with your partner. Contraception + condoms = extra protection. Go slow, don\'t rush. Lube helps. Pain isn\'t normal - tell your partner to stop. Sex should feel good for both of you. You\'ve got this! 💪'
};

const DEFAULT_MESSAGES: Message[] = [
  {
    id: '1',
    type: 'ai',
    content: '👋 Hi there! I\'m SafeVoice, your confidential health advisor. I\'m here to answer questions about HIV prevention, contraception, sexual health, and wellness - all without judgment. You can type questions or use the voice button. What\'s on your mind? 🔒',
    timestamp: new Date()
  }
];

export const ChatInterface = ({ covertMode = true }: ChatInterfaceProps) => {
  const [messages, setMessages] = useState<Message[]>(DEFAULT_MESSAGES);
  const [inputValue, setInputValue] = useState('');
  const [isLoadingResponse, setIsLoadingResponse] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getAIResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();

    if (lowerMessage.includes('prep')) return AI_RESPONSES.prep;
    if (lowerMessage.includes('pep')) return AI_RESPONSES.pep;
    if (lowerMessage.includes('pregnant') || lowerMessage.includes('pregnancy')) return AI_RESPONSES.pregnant;
    if (lowerMessage.includes('side effect') || lowerMessage.includes('effect') || lowerMessage.includes('reaction')) return AI_RESPONSES.side_effects;
    if (lowerMessage.includes('cost') || lowerMessage.includes('price') || lowerMessage.includes('afford') || lowerMessage.includes('money')) return AI_RESPONSES.cost;
    if (lowerMessage.includes('find') || lowerMessage.includes('clinic') || lowerMessage.includes('service') || lowerMessage.includes('where')) return AI_RESPONSES.access;
    if (lowerMessage.includes('period') || lowerMessage.includes('cycle') || lowerMessage.includes('bleed') || lowerMessage.includes('heavy')) return AI_RESPONSES.period;
    if (lowerMessage.includes('consent') || lowerMessage.includes('pressure') || lowerMessage.includes('force')) return AI_RESPONSES.consent;
    if (lowerMessage.includes('sti') || lowerMessage.includes('std') || lowerMessage.includes('disease') || lowerMessage.includes('infection')) return AI_RESPONSES.sti;
    if (lowerMessage.includes('virgin') || lowerMessage.includes('first time') || lowerMessage.includes('nervous') || lowerMessage.includes('scared')) return AI_RESPONSES.virgin;

    return AI_RESPONSES.default;
  };

  const handleSendMessage = async (message: string) => {
    if (!message.trim()) return;

    // Add user message
    const userMsg: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: message,
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsLoadingResponse(true);

    // Simulate AI response delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const aiMsg: Message = {
      id: (Date.now() + 1).toString(),
      type: 'ai',
      content: getAIResponse(message),
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, aiMsg]);
    setIsLoadingResponse(false);
  };

  const handleVoiceTranscription = (transcription: string) => {
    handleSendMessage(transcription);
  };

  const messageVariants = {
    initial: { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -10 }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="h-full flex flex-col bg-white dark:bg-gray-900 rounded-2xl sm:rounded-3xl shadow-xl overflow-hidden"
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-safevoice-teal-500 to-safevoice-secondary dark:from-safevoice-teal-700 dark:to-safevoice-teal-600 p-3 sm:p-4 text-white"
      >
        <div className="flex items-center gap-2 sm:gap-3">
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-xl sm:text-2xl flex-shrink-0"
          >
            🤖
          </motion.div>
          <div className="min-w-0 flex-1">
            <h3 className="font-bold text-base sm:text-lg truncate">SafeVoice AI Advisor</h3>
            <p className="text-xs sm:text-sm text-safevoice-teal-100">Always confidential • Evidence-based</p>
          </div>
          <motion.div
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-lg sm:text-xl flex-shrink-0"
          >
            ✨
          </motion.div>
        </div>
      </motion.div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-3 sm:space-y-4 bg-gradient-to-b from-safevoice-teal-50 dark:from-gray-800 to-white dark:to-gray-900">
        <AnimatePresence>
          {messages.map((message) => (
            <motion.div
              key={message.id}
              variants={messageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <motion.div
                whileHover={{ scale: 1.02 }}
                className={`max-w-xs sm:max-w-sm lg:max-w-md rounded-lg sm:rounded-2xl px-3 sm:px-4 py-2 sm:py-3 shadow-md text-sm sm:text-base ${
                  message.type === 'user'
                    ? 'bg-gradient-to-r from-safevoice-primary to-safevoice-teal-400 text-white rounded-br-none'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-bl-none'
                }`}
              >
                <p className={message.type === 'user' ? 'text-white' : 'dark:text-gray-100'}>
                  {message.content}
                </p>
                <p
                  className={`text-xs mt-1 ${
                    message.type === 'user' ? 'text-safevoice-teal-100' : 'text-gray-500 dark:text-gray-400'
                  }`}
                >
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Loading Indicator */}
        <AnimatePresence>
          {isLoadingResponse && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex justify-start"
            >
              <div className="bg-gray-100 dark:bg-gray-700 rounded-lg sm:rounded-2xl rounded-bl-none p-3 sm:p-4 flex gap-2">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ delay: i * 0.1, repeat: Infinity, duration: 1 }}
                    className="w-2 h-2 rounded-full bg-safevoice-primary"
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-3 sm:p-4 space-y-3 sm:space-y-4"
      >
        {/* Voice Button */}
        <div className="flex justify-center">
          <VoiceButton
            onTranscriptionComplete={handleVoiceTranscription}
            isProcessing={isLoadingResponse}
            disabled={isLoadingResponse}
          />
        </div>

        {/* Text Input */}
        <div className="flex gap-2">
          <motion.input
            whileFocus={{ scale: 1.02 }}
            type="text"
            placeholder="Type your question..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage(inputValue)}
            disabled={isLoadingResponse}
            className="flex-1 px-3 sm:px-4 py-2 sm:py-3 rounded-lg sm:rounded-2xl border-2 border-safevoice-teal-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:border-safevoice-primary dark:focus:border-safevoice-teal-400 focus:outline-none transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base placeholder-gray-500 dark:placeholder-gray-400"
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleSendMessage(inputValue)}
            disabled={isLoadingResponse || !inputValue.trim()}
            className="px-3 sm:px-4 py-2 sm:py-3 rounded-lg sm:rounded-2xl bg-gradient-to-r from-safevoice-primary to-safevoice-secondary text-white font-semibold flex items-center gap-2 hover:shadow-lg dark:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all flex-shrink-0"
          >
            <FiSend className="w-4 sm:w-5 h-4 sm:h-5" />
          </motion.button>
        </div>

        {/* Suggested Questions */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="flex flex-wrap gap-2"
        >
          {['What\'s the best contraception for me?', 'Tell me about side effects', 'How do I find a clinic near me?', 'I\'m nervous about my first time...'].map(
            (suggestion, i) => (
              <motion.button
                key={i}
                whileHover={{ scale: 1.05, backgroundColor: 'rgba(20, 184, 166, 0.2)' }}
                onClick={() => handleSendMessage(suggestion)}
                disabled={isLoadingResponse}
                className="text-xs px-2 sm:px-3 py-1 rounded-full bg-safevoice-teal-100 dark:bg-safevoice-teal-900/50 text-safevoice-secondary dark:text-safevoice-teal-300 font-medium hover:bg-safevoice-teal-200 dark:hover:bg-safevoice-teal-800/50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors whitespace-nowrap sm:whitespace-normal"
              >
                {suggestion}
              </motion.button>
            )
          )}
        </motion.div>
      </motion.div>
    </motion.div>
  );
};
