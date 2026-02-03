import React, { useState } from 'react';
import { AccessibilityProvider, useAccessibility } from '@/app/contexts/AccessibilityContext';
import { BottomNav } from '@/app/components/BottomNav';
import { VoiceGuide } from '@/app/components/VoiceGuide';
import { HomeScreen } from '@/app/pages/HomeScreen';
import { CallScreen } from '@/app/pages/CallScreen';
import { SettingsScreen } from '@/app/pages/SettingsScreen';
import { VoiceCommandScreen } from '@/app/pages/VoiceCommandScreen';
import { ChatScreen } from '@/app/pages/ChatScreen';
import { contacts, Contact } from '@/app/data/contacts';
import clsx from 'clsx';
import { Toaster, toast } from 'sonner';

const AppContent = () => {
  const { highContrast } = useAccessibility();
  const [currentView, setCurrentView] = useState<'home' | 'settings' | 'voice' | 'call' | 'video' | 'chat'>('home');
  const [lastView, setLastView] = useState<'home' | 'settings'>('home');
  const [activeContact, setActiveContact] = useState<Contact | null>(contacts[0]); // Default to Sarah for initial load/voice demo

  const handleNavigate = (view: string) => {
    if (view === 'voice') {
      setLastView(currentView === 'voice' || currentView === 'call' || currentView === 'video' || currentView === 'chat' ? 'home' : currentView as any);
      setCurrentView('voice');
    } else if (view === 'home' || view === 'settings') {
      setCurrentView(view);
      setLastView(view);
    }
  };

  const handleCall = (contact: Contact) => {
    setActiveContact(contact);
    setCurrentView('call');
  };

  const handleVideoCall = (contact: Contact) => {
    setActiveContact(contact);
    setCurrentView('video');
  };

  const handleMessage = (contact: Contact) => {
    setActiveContact(contact);
    setCurrentView('chat');
  };

  const handleEndCall = () => {
    setCurrentView('home');
  };

  const handleVoiceCommand = (cmd: string) => {
     const lowerCmd = cmd.toLowerCase();
     // Simple parsing logic
     let targetContact = contacts[0]; // Default Sarah
     
     if (lowerCmd.includes('sarah')) targetContact = contacts.find(c => c.name === 'Sarah') || contacts[0];
     if (lowerCmd.includes('doctor')) targetContact = contacts.find(c => c.relation === 'Doctor') || contacts[2];
     if (lowerCmd.includes('son')) targetContact = contacts.find(c => c.relation === 'Son') || contacts[1];

     setActiveContact(targetContact);

     if (lowerCmd.includes('call') && lowerCmd.includes('video')) {
         setCurrentView('video');
     } else if (lowerCmd.includes('call')) {
         setCurrentView('call');
     } else if (lowerCmd.includes('message')) {
         setCurrentView('chat');
     } else {
         toast.info("Command recognized: " + cmd);
         setCurrentView(lastView);
     }
  };

  const getVoiceGuideText = () => {
    switch (currentView) {
      case 'home':
        return "Tap a contact to Call or Message. You can also use Voice Commands.";
      case 'settings':
        return "Adjust text size, button size, or high contrast here.";
      case 'call':
      case 'video':
        return `Talking to ${activeContact?.name}. Tap the red button to hang up.`;
      case 'chat':
        return `Chatting with ${activeContact?.name}. Type a message below.`;
      case 'voice':
        return "Listening... Say 'Call Sarah' or 'Video Call Doctor'.";
      default:
        return "";
    }
  };

  const isFullscreenView = currentView === 'call' || currentView === 'video' || currentView === 'voice';

  return (
    <div
      className={clsx(
        'min-h-screen w-full flex items-center justify-center p-4',
        'bg-stone-200' // Desktop background
      )}
    >
        {/* Smartphone Frame Container */}
        <div
            className={clsx(
                'relative w-full max-w-sm h-[850px] shadow-2xl rounded-[3rem] border-[12px] overflow-hidden flex flex-col transition-colors duration-300',
                 highContrast ? 'border-gray-800 bg-black' : 'border-gray-900 bg-white' 
            )}
        >
            {/* Notch / Dynamic Island */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-black rounded-b-2xl z-50 pointer-events-none" />

            {/* Main Content Area */}
            <main className="flex-1 overflow-hidden relative flex flex-col h-full pt-8"> 
                {/* pt-8 pushes content below notch */}
                <div className="flex-1 overflow-y-auto scrollbar-hide relative">
                     {currentView === 'home' && (
                        <HomeScreen
                            onCall={handleCall}
                            onVideoCall={handleVideoCall}
                            onMessage={handleMessage}
                        />
                    )}
                    {currentView === 'settings' && <SettingsScreen />}
                    {currentView === 'voice' && (
                        <VoiceCommandScreen
                            onCommand={handleVoiceCommand}
                            onCancel={() => setCurrentView(lastView)}
                        />
                    )}
                    {(currentView === 'call' || currentView === 'video') && activeContact && (
                        <CallScreen
                            contact={activeContact}
                            mode={currentView === 'video' ? 'video' : 'voice'}
                            onEndCall={handleEndCall}
                        />
                    )}
                    {currentView === 'chat' && activeContact && (
                        <ChatScreen 
                            contact={activeContact}
                            onBack={() => setCurrentView('home')}
                        />
                    )}
                </div>
            
                {/* Bottom Section (Fixed) */}
                {!isFullscreenView && currentView !== 'chat' && (
                    <div className="flex-none z-40 bg-inherit pb-2">
                        <VoiceGuide text={getVoiceGuideText()} />
                        <BottomNav currentTab={currentView} onNavigate={handleNavigate} />
                    </div>
                )}
            </main>
        </div>
        <Toaster position="top-center" />
    </div>
  );
};

export default function App() {
  return (
    <AccessibilityProvider>
      <AppContent />
    </AccessibilityProvider>
  );
}
