'use client';

import { motion } from 'framer-motion';
import { SmartDecisionHub } from '@/components/SmartDecisionHub';
import { AIPromotionCard } from '@/components/AIPromotionCard';
import { LoginModal } from '@/components/LoginModal';
import { Header } from '@/components/Header';
import { Dashboard } from '@/components/Dashboard';
import { useState, useEffect } from 'react';
import { useAuthStore } from '@/context/authStore';

export default function Home() {
  const { isAuthenticated } = useAuthStore();
  const [showLogin, setShowLogin] = useState(!isAuthenticated);
  const [showDashboard, setShowDashboard] = useState(false);

  useEffect(() => {
    setShowDashboard(isAuthenticated);
    setShowLogin(!isAuthenticated);
  }, [isAuthenticated]);

  return (
    <div className="w-full">
      {showDashboard && isAuthenticated ? (
        <Dashboard onLogout={() => setShowDashboard(false)} />
      ) : (
        <>
          <Header />
          {showLogin && <LoginModal onSuccess={() => setShowDashboard(true)} />}
          
          <div className="w-full min-h-screen">
            {/* Hero Background */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="relative overflow-hidden"
            >
              <div className="absolute inset-0 -z-10">
                {/* Animated gradient background */}
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-safevoice-teal-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
                <div className="absolute -bottom-8 right-1/4 w-96 h-96 bg-safevoice-coral-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
                <div className="absolute top-1/2 right-0 w-96 h-96 bg-safevoice-teal-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
              </div>

              {/* Main Container */}
              <div className="relative w-full px-4 md:px-8 lg:px-12 py-16 md:py-24">
                <SmartDecisionHub />
              </div>
            </motion.div>

            {/* Additional Info Sections */}
            <motion.section
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true, margin: '-100px' }}
              className="w-full px-4 md:px-8 lg:px-12 py-16 md:py-24"
            >
              <div className="space-y-12">
                {/* AI Promotion Card */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  viewport={{ once: true }}
                >
                  <AIPromotionCard onSignupClick={() => setShowLogin(true)} />
                </motion.div>

                {/* About Section */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  viewport={{ once: true }}
                  className="glass-card p-8 rounded-3xl"
                >
                  <h2 className="text-3xl font-bold text-safevoice-secondary mb-4">
                    About SafeVoice
                  </h2>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    SafeVoice mHealth is a confidential digital health platform designed specifically 
                    for university students in Zimbabwe who are navigating critical decisions about HIV 
                    prevention and contraception. We believe that every student deserves access to 
                    accurate, judgment-free health information.
                  </p>
                  <p className="text-gray-700 leading-relaxed">
                    Created as part of the MASCOT Hackathon, SafeVoice uses voice technology and 
                    artificial intelligence to make health information more accessible, private, and 
                    personalized to your needs.
                  </p>
                </motion.div>

                {/* Features Highlight */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  viewport={{ once: true }}
                  className="space-y-4"
                >
                  <h2 className="text-3xl font-bold text-safevoice-secondary">Key Features</h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    {[
                      {
                        title: '🎤 Voice Capture',
                        desc: 'Speak your questions naturally. Our AI listens and responds thoughtfully.'
                      },
                      {
                        title: '🔐 Military-Grade Privacy',
                        desc: 'AES-256-GCM encryption ensures your data stays absolutely confidential.'
                      },
                      {
                        title: '🌙 Covert Mode',
                        desc: 'Switch to neutral wellness language for safety in public spaces.'
                      },
                      {
                        title: '📊 Smart Insights',
                        desc: 'Get personalized recommendations based on your health needs.'
                      },
                      {
                        title: '🏥 Service Locator',
                        desc: 'Find verified clinics and health services near your campus.'
                      },
                      {
                        title: '🎮 Gamification',
                        desc: 'Track your progress with streaks, points, and achievement badges.'
                      }
                    ].map((feature, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3, delay: i * 0.05 }}
                        viewport={{ once: true }}
                        className="glass-card p-4"
                      >
                        <h3 className="font-bold text-safevoice-secondary mb-2">{feature.title}</h3>
                        <p className="text-sm text-gray-700">{feature.desc}</p>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                {/* FAQ */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  viewport={{ once: true }}
                  className="space-y-4"
                >
                  <h2 className="text-3xl font-bold text-safevoice-secondary">Common Questions</h2>
                  <div className="space-y-3">
                    {[
                      {
                        q: 'Is my information really private?',
                        a: 'Yes. SafeVoice uses military-grade encryption and never stores identifying information with health data.'
                      },
                      {
                        q: 'Do I need an account to use SafeVoice?',
                        a: 'You can access most features without an account. Accounts are optional for personalized tracking.'
                      },
                      {
                        q: 'What if I have questions outside of health?',
                        a: 'SafeVoice is specifically designed for sexual and reproductive health. For other topics, consult your healthcare provider.'
                      },
                      {
                        q: 'Are the recommendations medically accurate?',
                        a: 'All information on SafeVoice is based on current medical guidelines and evidence-based practices.'
                      }
                    ].map((faq, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: i * 0.05 }}
                        viewport={{ once: true }}
                        className="glass-card p-4"
                      >
                        <h4 className="font-semibold text-safevoice-secondary mb-2">{faq.q}</h4>
                        <p className="text-sm text-gray-700">{faq.a}</p>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </motion.section>

            {/* CTA Footer */}
            <motion.section
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="w-full bg-gradient-to-r from-safevoice-teal-500 to-safevoice-secondary text-white py-16 md:py-24"
            >
              <div className="w-full px-4 md:px-8 lg:px-12 text-center space-y-6">
                <motion.h2
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="text-3xl md:text-4xl font-bold"
                >
                  Start Your Wellness Journey Today
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="text-lg text-safevoice-teal-100 max-w-2xl mx-auto"
                >
                  Your health decisions matter. Get confidential support from SafeVoice.
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <button
                    onClick={() => setShowLogin(true)}
                    className="inline-block px-10 py-4 bg-white text-safevoice-secondary font-bold rounded-2xl hover:shadow-2xl transition-all"
                  >
                    Access Dashboard Now
                  </button>
                </motion.div>
              </div>
            </motion.section>
          </div>
        </>
      )}
    </div>
  );
}
