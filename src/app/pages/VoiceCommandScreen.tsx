import React, { useState, useEffect } from 'react';
import { useAccessibility } from '@/app/contexts/AccessibilityContext';
import clsx from 'clsx';
import { Mic } from 'lucide-react';
import { motion } from 'motion/react';

type VoiceCommandScreenProps = {
  onCommand: (command: string) => void;
  onCancel: () => void;
};

export const VoiceCommandScreen = ({ onCommand, onCancel }: VoiceCommandScreenProps) => {
  const { highContrast, textSize } = useAccessibility();
  const [status, setStatus] = useState('Listening...');

  useEffect(() => {
    // Simulate listening delay
    const timer = setTimeout(() => {
      setStatus('Processing...');
      // Simulate command recognition randomly for demo purposes
      // In a real app, this would be speech-to-text logic
      setTimeout(() => {
         // Just auto-select call for demo after a delay
         onCommand('call');
      }, 1500);
    }, 3000);

    return () => clearTimeout(timer);
  }, [onCommand]);

  return (
    <div
      className={clsx(
        'flex flex-col items-center justify-center h-full text-center px-6',
        highContrast ? 'bg-black text-white' : 'bg-white text-gray-900'
      )}
    >
      <div className="relative mb-12">
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.2, 0.5] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className={clsx(
            'absolute inset-0 rounded-full',
            highContrast ? 'bg-yellow-400' : 'bg-blue-400'
          )}
        />
        <div
          className={clsx(
            'relative z-10 w-32 h-32 rounded-full flex items-center justify-center shadow-xl',
            highContrast ? 'bg-yellow-400 text-black' : 'bg-blue-600 text-white'
          )}
        >
          <Mic size={64} />
        </div>
      </div>

      <h2
        className="font-bold mb-4"
        style={{ fontSize: `${28 * textSize}px` }}
      >
        {status}
      </h2>

      <div className="flex flex-col gap-2 opacity-80" style={{ fontSize: `${18 * textSize}px` }}>
        <p>Try saying:</p>
        <p className="font-bold">"Call Sarah"</p>
        <p className="font-bold">"Video call Sarah"</p>
      </div>

      <button
        onClick={onCancel}
        className={clsx(
          'mt-12 px-8 py-3 rounded-full font-bold border-2',
          highContrast ? 'border-red-500 text-red-500 hover:bg-red-900' : 'border-red-500 text-red-600 hover:bg-red-50'
        )}
        style={{ fontSize: `${18 * textSize}px` }}
      >
        Cancel
      </button>
    </div>
  );
};
