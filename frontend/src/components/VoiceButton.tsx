'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMic, FiMicOff, FiCheck } from 'react-icons/fi';

interface VoiceButtonProps {
  onTranscriptionComplete: (transcription: string) => void;
  isProcessing?: boolean;
  disabled?: boolean;
}

export const VoiceButton = ({
  onTranscriptionComplete,
  isProcessing = false,
  disabled = false
}: VoiceButtonProps) => {
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessingState, setIsProcessingState] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [showWaveform, setShowWaveform] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isRecording && !isProcessingState) {
      timerRef.current = setInterval(() => {
        setRecordingTime((prev) => prev + 1);
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRecording, isProcessingState]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      
      audioChunksRef.current = [];
      mediaRecorder.ondataavailable = (e) => {
        audioChunksRef.current.push(e.data);
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/wav' });
        // Simulate voice transcription
        handleAudioProcessing(audioBlob);
      };

      mediaRecorder.start();
      mediaRecorderRef.current = mediaRecorder;
      setIsRecording(true);
      setRecordingTime(0);
      setShowWaveform(true);
    } catch (error) {
      console.error('Microphone access denied:', error);
      alert('Microphone access is required for voice recording');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
      mediaRecorderRef.current.stream.getTracks().forEach((track) => track.stop());
      setIsRecording(false);
      setShowWaveform(false);
    }
  };

  const handleAudioProcessing = async (audioBlob: Blob) => {
    setIsProcessingState(true);
    
    // Simulate processing with wave animation
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Mock transcription - replace with actual API call
    const mockTranscriptions = [
      'I want to know about PrEP for HIV prevention',
      'Can you tell me about long-acting injectables',
      'What are the side effects of PEP',
      'I need information about emergency contraception'
    ];
    const randomTranscription =
      mockTranscriptions[Math.floor(Math.random() * mockTranscriptions.length)];

    setIsProcessingState(false);
    setShowWaveform(false);
    onTranscriptionComplete(randomTranscription);
  };

  const containerVariants = {
    rest: { scale: 1 },
    hover: { scale: 1.05 },
    tap: { scale: 0.95 }
  };

  const pulseVariants = {
    initial: { scale: 1, opacity: 0 },
    animate: {
      scale: [1, 1.3, 1],
      opacity: [1, 0.5, 0],
      transition: {
        duration: 1.5,
        repeat: Infinity,
        ease: 'easeOut'
      }
    }
  };

  const waveVariants = {
    initial: { scaleX: 0 },
    animate: {
      scaleX: 1,
      transition: {
        duration: 1.5,
        repeat: Infinity,
        ease: 'easeInOut'
      }
    }
  };

  const recordingTimeVariants = {
    initial: { y: -20, opacity: 0 },
    animate: { y: 0, opacity: 1 },
    exit: { y: 20, opacity: 0 }
  };

  return (
    <div className="flex flex-col items-center justify-center gap-6">
      {/* Recording Time Display */}
      <AnimatePresence>
        {isRecording && (
          <motion.div
            variants={recordingTimeVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="text-center"
          >
            <motion.p
              animate={{ opacity: [1, 0.6, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
              className="text-safevoice-coral-500 font-semibold text-lg"
            >
              🔴 Recording: {recordingTime}s
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Listening Indicator - Only show when recording */}
      <AnimatePresence>
        {isRecording && !isProcessingState && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full bg-safevoice-coral-100 dark:bg-safevoice-coral-900/30 border-2 border-safevoice-coral-400 dark:border-safevoice-coral-600"
          >
            <span className="text-xs sm:text-sm font-semibold text-safevoice-coral-600 dark:text-safevoice-coral-400">👂 Listening...</span>
            <div className="flex gap-1">
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="w-1.5 h-1.5 rounded-full bg-safevoice-coral-500 dark:bg-safevoice-coral-400"
                  animate={{
                    opacity: [0.4, 1, 0.4],
                    scale: [0.8, 1.2, 0.8]
                  }}
                  transition={{
                    duration: 0.6,
                    delay: i * 0.15,
                    repeat: Infinity,
                    ease: 'easeInOut'
                  }}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Wave Animation (Processing State) */}
      <AnimatePresence>
        {showWaveform && isProcessingState && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="w-full flex gap-2 justify-center items-center h-12 mb-4"
          >
            {[0, 1, 2, 3, 4].map((i) => (
              <motion.div
                key={i}
                className="w-1 h-8 bg-gradient-to-t from-safevoice-primary to-safevoice-teal-300 rounded-full"
                animate={{
                  height: ['8px', '32px', '8px'],
                  y: [0, -12, 0]
                }}
                transition={{
                  duration: 1,
                  delay: i * 0.1,
                  repeat: Infinity,
                  ease: 'easeInOut'
                }}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Processing Text */}
      <AnimatePresence>
        {isProcessingState && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="text-center"
          >
            <motion.p
              animate={{ opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="text-safevoice-secondary dark:text-safevoice-teal-300 font-medium text-xs sm:text-sm"
            >
              ✨ Processing your voice...
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Voice Button */}
      <motion.div
        variants={containerVariants}
        initial="rest"
        whileHover={!isRecording && !isProcessingState && !disabled ? 'hover' : 'rest'}
        whileTap={!isRecording && !isProcessingState && !disabled ? 'tap' : 'rest'}
        className="relative"
      >
        {/* Outer Pulse Ring */}
        {!isRecording && !isProcessingState && (
          <>
            {[0, 1, 2].map((i) => (
              <motion.div
                key={`pulse-${i}`}
                variants={pulseVariants}
                initial="initial"
                animate="animate"
                transition={{ delay: i * 0.3 }}
                className="absolute inset-0 rounded-full border-4 border-safevoice-primary"
                style={{
                  width: `${88 * (1 + i * 0.3)}px`,
                  height: `${88 * (1 + i * 0.3)}px`,
                  top: `${-(88 * (1 + i * 0.3) - 88) / 2}px`,
                  left: `${-(88 * (1 + i * 0.3) - 88) / 2}px`
                } as React.CSSProperties}
              />
            ))}
          </>
        )}

        {/* Recording Wave Animation */}
        <AnimatePresence>
          {isRecording && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 rounded-full bg-safevoice-coral-400"
              style={{ width: 'var(--size)', height: 'var(--size)' }}
              onAnimationStart={(e) => {
                e.currentTarget.style.setProperty('--size', '88px');
              }}
            >
              <motion.div
                className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-safevoice-coral-300 to-transparent"
                variants={waveVariants}
                initial="initial"
                animate="animate"
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Button */}
        <motion.button
          onClick={isRecording ? stopRecording : startRecording}
          disabled={isProcessingState || disabled}
          className={`relative w-20 sm:w-22 h-20 sm:h-22 rounded-full font-bold text-lg sm:text-xl transition-all shadow-lg flex items-center justify-center
            ${
              isRecording
                ? 'bg-gradient-to-br from-safevoice-coral-500 to-safevoice-coral-600 dark:from-safevoice-coral-600 dark:to-safevoice-coral-700 text-white shadow-xl'
                : isProcessingState
                ? 'bg-gradient-to-br from-safevoice-teal-400 to-safevoice-teal-500 dark:from-safevoice-teal-600 dark:to-safevoice-teal-700 text-white'
                : disabled
                ? 'bg-gray-300 dark:bg-gray-600 text-gray-600 dark:text-gray-400 cursor-not-allowed'
                : 'bg-gradient-to-br from-safevoice-primary to-safevoice-secondary dark:from-safevoice-teal-600 dark:to-safevoice-teal-700 text-white hover:shadow-xl'
            }
          `}
          whileHover={!isRecording && !isProcessingState && !disabled ? { y: -4 } : {}}
          whileTap={!isRecording && !isProcessingState && !disabled ? { y: 0 } : {}}
          animate={isRecording ? { scale: [1, 0.95, 1] } : {}}
          transition={isRecording ? { duration: 0.5, repeat: Infinity } : {}}
        >
          <motion.div
            animate={isRecording ? { rotate: [0, 10, -10, 0] } : {}}
            transition={isRecording ? { duration: 0.4, repeat: Infinity } : {}}
          >
            {isRecording ? (
              <FiMicOff className="w-8 h-8" />
            ) : isProcessingState ? (
              <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity }}>
                ⏳
              </motion.div>
            ) : (
              <FiMic className="w-8 h-8" />
            )}
          </motion.div>
        </motion.button>

        {/* Success Checkmark */}
        <AnimatePresence>
          {!isRecording && !isProcessingState && (
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0 }}
              className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-safevoice-success text-white flex items-center justify-center shadow-md"
            >
              <FiCheck className="w-5 h-5" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Helper Text */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className={`text-sm font-medium text-center ${
          isRecording ? 'text-safevoice-coral-600' : 'text-safevoice-secondary'
        }`}
      >
        {isRecording
          ? 'Release to stop recording'
          : isProcessingState
          ? 'Analyzing your input...'
          : 'Tap and hold to record'}
      </motion.p>
    </div>
  );
};
