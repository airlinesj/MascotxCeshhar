import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

interface MicrophoneProps {
  onTranscriptionComplete: (transcription: string) => void;
  isProcessing?: boolean;
}

export const MicrophoneComponent = ({
  onTranscriptionComplete,
  isProcessing = false
}: MicrophoneProps) => {
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isRecording) {
      timerRef.current = setInterval(() => {
        setRecordingTime((prev) => prev + 1);
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
      setRecordingTime(0);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRecording]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data);
      };

      mediaRecorder.onstop = async () => {
        // In a real app, send audio to backend for transcription
        // For demo, create a mock transcription
        const mockTranscription = 'Started PrEP medication today, one tablet daily, with food. Reminder set for 8 AM.';
        onTranscriptionComplete(mockTranscription);
        stream.getTracks().forEach((track) => track.stop());
      };

      mediaRecorder.start();
      mediaRecorderRef.current = mediaRecorder;
      setIsRecording(true);
    } catch (error) {
      console.error('Microphone access denied:', error);
      alert('Microphone access is required for voice recording');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-col items-center gap-6 p-8 bg-gradient-to-br from-safevoice-light to-white rounded-2xl border border-safevoice-primary/20">
      {/* Recording Animation */}
      <motion.div
        className="relative w-32 h-32 flex items-center justify-center"
        animate={isRecording ? { scale: [1, 1.05, 1] } : {}}
        transition={{ duration: 1.5, repeat: isRecording ? Infinity : 0 }}
      >
        <div
          className={`absolute inset-0 rounded-full ${
            isRecording
              ? 'bg-gradient-to-r from-safevoice-primary/30 to-safevoice-secondary/30 animate-pulse'
              : 'bg-gray-200'
          }`}
        />

        <button
          onClick={isRecording ? stopRecording : startRecording}
          disabled={isProcessing}
          className={`relative z-10 w-24 h-24 rounded-full flex items-center justify-center text-white text-3xl transition-all ${
            isRecording
              ? 'bg-gradient-to-r from-safevoice-primary to-safevoice-secondary hover:shadow-lg'
              : 'bg-gradient-to-r from-safevoice-secondary to-safevoice-primary hover:shadow-lg'
          } disabled:opacity-50 disabled:cursor-not-allowed`}
        >
          {isRecording ? '⛔' : '🎤'}
        </button>
      </motion.div>

      {/* Recording Status */}
      <div className="text-center">
        <p className="text-sm text-gray-600 mb-2">
          {isProcessing ? 'Processing...' : isRecording ? 'Recording...' : 'Tap to start recording'}
        </p>
        {isRecording && (
          <motion.p
            className="text-2xl font-bold text-safevoice-primary font-mono"
            animate={{ opacity: [1, 0.5] }}
            transition={{ duration: 1, repeat: Infinity }}
          >
            {formatTime(recordingTime)}
          </motion.p>
        )}
      </div>

      {/* Instructions */}
      <div className="text-center text-xs text-gray-500 space-y-1">
        <p>📱 Speak naturally about your medication</p>
        <p>🎤 Include medication name, dosage, and frequency</p>
      </div>
    </div>
  );
};
