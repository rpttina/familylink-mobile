import React, { createContext, useContext, useState, ReactNode } from 'react';

type AccessibilityContextType = {
  textSize: number; // 1 to 3
  setTextSize: (size: number) => void;
  buttonSize: number; // 1 to 3
  setButtonSize: (size: number) => void;
  highContrast: boolean;
  setHighContrast: (enabled: boolean) => void;
  voiceGuideEnabled: boolean;
  setVoiceGuideEnabled: (enabled: boolean) => void;
};

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined);

export const AccessibilityProvider = ({ children }: { children: ReactNode }) => {
  const [textSize, setTextSize] = useState(1.5); // Default medium-ish
  const [buttonSize, setButtonSize] = useState(1.5); // Default medium-ish
  const [highContrast, setHighContrast] = useState(false);
  const [voiceGuideEnabled, setVoiceGuideEnabled] = useState(true);

  return (
    <AccessibilityContext.Provider
      value={{
        textSize,
        setTextSize,
        buttonSize,
        setButtonSize,
        highContrast,
        setHighContrast,
        voiceGuideEnabled,
        setVoiceGuideEnabled,
      }}
    >
      {children}
    </AccessibilityContext.Provider>
  );
};

export const useAccessibility = () => {
  const context = useContext(AccessibilityContext);
  if (!context) {
    throw new Error('useAccessibility must be used within an AccessibilityProvider');
  }
  return context;
};
