/**
 * Application Configuration
 * 
 * Central configuration for the Panniru Thirumurai application.
 */

// Supported languages
export type Language = 'ta' | 'en';

export const LANGUAGES = {
    ta: {
        code: 'ta',
        name: 'தமிழ்',
        englishName: 'Tamil'
    },
    en: {
        code: 'en',
        name: 'English',
        englishName: 'English'
    }
} as const;

// Default language
export const DEFAULT_LANGUAGE: Language = 'ta';

// App metadata
export const APP_CONFIG = {
    name: 'Panniru Thirumurai',
    subtitle: 'The Modern Bridge',
    tagline: 'Preserving the Sacred, Explaining the Divine: Bridging 14 Centuries through AI.',
    version: '1.0.0-mvp'
};

// Storage configuration (for MVP using local JSON, will migrate to Firebase)
export const STORAGE_CONFIG = {
    type: 'json' as const, // 'json' for MVP, 'firebase' for production
    jsonPath: './data',
    firebase: {
        // Firebase config will be added later
        projectId: '',
        apiKey: '',
        authDomain: ''
    }
};
