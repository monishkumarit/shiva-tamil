/**
 * Theme Configuration
 * 
 * Blue/Indigo futuristic theme inspired by DeFi design
 * Based on: https://dribbble.com/shots/15936454-Defi-landing-page-ui
 */

export const THEME = {
    // Background colors
    background: {
        primary: '#0F0A1F',      // Deep dark indigo (almost black)
        secondary: '#1A1230',    // Slightly lighter purple
        tertiary: '#231845',     // Card backgrounds
        accent: '#2D1B69',       // Highlighted sections
    },

    // Primary accent (neon cyan/blue)
    accent: {
        primary: '#00D4FF',      // Bright cyan
        secondary: '#4EEBF9',    // Lighter cyan
        glow: '#00F5FF',         // Neon glow effect
        soft: '#7B68EE',         // Soft purple-blue
    },

    // Text colors
    text: {
        primary: '#FFFFFF',      // White for headings
        secondary: '#B0B0D1',    // Light lavender for body
        muted: '#6B6B8D',        // Muted text
        accent: '#00D4FF',       // Accent text (cyan)
    },

    // Gradients
    gradients: {
        primary: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        button: 'linear-gradient(90deg, #00D4FF 0%, #7B68EE 100%)',
        background: 'linear-gradient(180deg, #0F0A1F 0%, #1A1230 100%)',
        card: 'linear-gradient(135deg, rgba(45, 27, 105, 0.5) 0%, rgba(26, 18, 48, 0.5) 100%)',
        glow: 'radial-gradient(circle, rgba(0,212,255,0.15) 0%, transparent 70%)',
    },

    // Semantic colors
    semantic: {
        success: '#10B981',      // Green
        error: '#EF4444',        // Red
        warning: '#F59E0B',      // Amber
        info: '#00D4FF',         // Cyan
    },

    // Border colors
    border: {
        subtle: 'rgba(123, 104, 238, 0.2)',
        accent: 'rgba(0, 212, 255, 0.3)',
        glow: 'rgba(0, 212, 255, 0.5)',
    },

    // Shadow effects
    shadow: {
        glow: '0 0 20px rgba(0, 212, 255, 0.3)',
        card: '0 4px 20px rgba(0, 0, 0, 0.3)',
        button: '0 0 15px rgba(0, 212, 255, 0.4)',
    }
} as const;

// CSS custom properties for easy use
export const getCSSVariables = (): string => `
  :root {
    --bg-primary: ${THEME.background.primary};
    --bg-secondary: ${THEME.background.secondary};
    --bg-tertiary: ${THEME.background.tertiary};
    --bg-accent: ${THEME.background.accent};
    
    --accent-primary: ${THEME.accent.primary};
    --accent-secondary: ${THEME.accent.secondary};
    --accent-glow: ${THEME.accent.glow};
    --accent-soft: ${THEME.accent.soft};
    
    --text-primary: ${THEME.text.primary};
    --text-secondary: ${THEME.text.secondary};
    --text-muted: ${THEME.text.muted};
    --text-accent: ${THEME.text.accent};
    
    --border-subtle: ${THEME.border.subtle};
    --border-accent: ${THEME.border.accent};
    --border-glow: ${THEME.border.glow};
    
    --shadow-glow: ${THEME.shadow.glow};
    --shadow-card: ${THEME.shadow.card};
    --shadow-button: ${THEME.shadow.button};
  }
`;

// Tailwind-compatible class mappings (for reference)
export const TAILWIND_CLASSES = {
    bg: {
        primary: 'bg-[#0F0A1F]',
        secondary: 'bg-[#1A1230]',
        tertiary: 'bg-[#231845]',
        accent: 'bg-[#2D1B69]',
    },
    text: {
        primary: 'text-white',
        secondary: 'text-[#B0B0D1]',
        muted: 'text-[#6B6B8D]',
        accent: 'text-[#00D4FF]',
    },
    border: {
        subtle: 'border-[rgba(123,104,238,0.2)]',
        accent: 'border-[rgba(0,212,255,0.3)]',
    }
} as const;
