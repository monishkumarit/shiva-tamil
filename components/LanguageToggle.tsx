/**
 * ============================================================================
 * LANGUAGE TOGGLE COMPONENT
 * ============================================================================
 * 
 * PURPOSE:
 * Provides a toggle switch for users to select their preferred language
 * between Tamil (தமிழ்) and English (EN).
 * 
 * FEATURES:
 * - Visual toggle with active state indication
 * - Cyan accent for active language
 * - Smooth transitions on hover and state change
 * 
 * PROPS:
 * @param currentLanguage - Currently selected language ('ta' or 'en')
 * @param onLanguageChange - Callback when language is changed
 * 
 * PERSISTENCE:
 * Language preference is stored in localStorage by parent component (App.tsx)
 * 
 * THEME: Blue/Indigo futuristic
 * 
 * @component
 * @example
 * <LanguageToggle 
 *   currentLanguage="ta" 
 *   onLanguageChange={(lang) => setLanguage(lang)} 
 * />
 * ============================================================================
 */

import React from 'react';
import { Language } from '../config/app.config';

// ============================================================================
// COMPONENT PROPS INTERFACE
// ============================================================================

interface LanguageToggleProps {
    /** Currently active language */
    currentLanguage: Language;
    /** Callback function when language changes */
    onLanguageChange: (language: Language) => void;
}

// ============================================================================
// COMPONENT
// ============================================================================

const LanguageToggle: React.FC<LanguageToggleProps> = ({ currentLanguage, onLanguageChange }) => {
    return (
        <div className="flex items-center bg-[#1A1230] rounded-lg p-1 border border-[rgba(123,104,238,0.2)]">
            {/* Tamil Button */}
            <button
                onClick={() => onLanguageChange('ta')}
                className={`
          px-3 py-1.5 rounded-md text-sm font-medium transition-all
          ${currentLanguage === 'ta'
                        ? 'bg-gradient-to-r from-[#00D4FF] to-[#7B68EE] text-white shadow-sm'
                        : 'text-[#6B6B8D] hover:text-[#B0B0D1]'
                    }
        `}
                title="Tamil (தமிழ்)"
                aria-label="Switch to Tamil"
            >
                தமிழ்
            </button>

            {/* English Button */}
            <button
                onClick={() => onLanguageChange('en')}
                className={`
          px-3 py-1.5 rounded-md text-sm font-medium transition-all
          ${currentLanguage === 'en'
                        ? 'bg-gradient-to-r from-[#00D4FF] to-[#7B68EE] text-white shadow-sm'
                        : 'text-[#6B6B8D] hover:text-[#B0B0D1]'
                    }
        `}
                title="English"
                aria-label="Switch to English"
            >
                EN
            </button>
        </div>
    );
};

export default LanguageToggle;
