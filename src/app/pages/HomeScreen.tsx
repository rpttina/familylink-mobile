import React from 'react';
import { ContactCard } from '@/app/components/ContactCard';
import { useAccessibility } from '@/app/contexts/AccessibilityContext';
import { contacts, Contact } from '@/app/data/contacts';
import clsx from 'clsx';
import { Sun, Moon, Type, MoveDiagonal } from 'lucide-react';

type HomeScreenProps = {
  onCall: (contact: Contact) => void;
  onVideoCall: (contact: Contact) => void;
  onMessage: (contact: Contact) => void;
};

export const HomeScreen = ({ onCall, onVideoCall, onMessage }: HomeScreenProps) => {
  const {
    textSize,
    setTextSize,
    buttonSize,
    setButtonSize,
    highContrast,
    setHighContrast,
  } = useAccessibility();

  const labelStyle = { fontSize: `${18 * textSize}px` };

  return (
    <div className="flex flex-col gap-8 h-full">
      {/* Header */}
      <div className="flex justify-between items-center px-2">
        <h1
          className={clsx('font-bold', highContrast ? 'text-white' : 'text-gray-900')}
          style={{ fontSize: `${28 * textSize}px` }}
        >
          FamilyLink
        </h1>
        <button
          onClick={() => setHighContrast(!highContrast)}
          className={clsx(
            'p-3 rounded-full border-2 transition-all',
            highContrast
              ? 'bg-yellow-400 border-yellow-400 text-black'
              : 'bg-white border-gray-200 text-gray-600'
          )}
          aria-label="Toggle High Contrast"
        >
          {highContrast ? <Sun size={32} /> : <Moon size={32} />}
        </button>
      </div>

      {/* Main Contact List */}
      <section className="flex flex-col gap-6">
        <h2
          className={clsx('font-bold px-2', highContrast ? 'text-yellow-400' : 'text-gray-700')}
          style={{ fontSize: `${22 * textSize}px` }}
        >
          My Contacts
        </h2>
        {contacts.map((contact) => (
          <ContactCard
            key={contact.id}
            name={contact.name}
            relation={contact.relation}
            image={contact.image}
            onCall={() => onCall(contact)}
            onVideoCall={() => onVideoCall(contact)}
            onMessage={() => onMessage(contact)}
          />
        ))}
      </section>

      {/* Accessibility Controls */}
      <section
        className={clsx(
          'p-6 rounded-3xl transition-colors duration-300 mt-4',
          highContrast
            ? 'bg-gray-900 border-2 border-white'
            : 'bg-white shadow-md border border-gray-100'
        )}
      >
        <h3
          className={clsx('mb-6 font-bold', highContrast ? 'text-white' : 'text-gray-800')}
          style={{ fontSize: `${20 * textSize}px` }}
        >
          Display Settings
        </h3>

        <div className="flex flex-col gap-6">
          {/* Text Size Slider */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <Type size={24} className={highContrast ? 'text-yellow-400' : 'text-gray-500'} />
              <label
                className={clsx('font-medium', highContrast ? 'text-yellow-300' : 'text-gray-700')}
                style={labelStyle}
              >
                Text Size
              </label>
            </div>
            <input
              type="range"
              min="1"
              max="2"
              step="0.1"
              value={textSize}
              onChange={(e) => setTextSize(parseFloat(e.target.value))}
              className="w-full h-12 accent-blue-600 cursor-pointer"
            />
            <div className={clsx('flex justify-between px-1', highContrast ? 'text-white' : 'text-gray-500')}>
              <span>Small</span>
              <span>Large</span>
            </div>
          </div>

          {/* Button Size Slider */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <MoveDiagonal size={24} className={highContrast ? 'text-yellow-400' : 'text-gray-500'} />
              <label
                className={clsx('font-medium', highContrast ? 'text-yellow-300' : 'text-gray-700')}
                style={labelStyle}
              >
                Button Size
              </label>
            </div>
            <input
              type="range"
              min="1"
              max="2"
              step="0.1"
              value={buttonSize}
              onChange={(e) => setButtonSize(parseFloat(e.target.value))}
              className="w-full h-12 accent-blue-600 cursor-pointer"
            />
            <div className={clsx('flex justify-between px-1', highContrast ? 'text-white' : 'text-gray-500')}>
              <span>Normal</span>
              <span>Extra Large</span>
            </div>
          </div>
        </div>
      </section>
      
      {/* Spacer for bottom nav */}
      <div className="h-20" />
    </div>
  );
};
