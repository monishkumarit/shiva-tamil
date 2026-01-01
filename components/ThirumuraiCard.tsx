/**
 * ============================================================================
 * THIRUMURAI CARD COMPONENT
 * ============================================================================
 * 
 * PURPOSE:
 * Displays a single Thirumurai (sacred text volume) as an interactive card.
 * Used in the Directory view to show all 12 Thirumurais.
 * 
 * FEATURES:
 * - Glass morphism styling with blue theme
 * - Hover effects with glow animation
 * - Tamil font for religious text
 * - Click handler for navigation
 * 
 * PROPS:
 * @param thirumurai - The Thirumurai data object
 * @param onClick - Callback when card is clicked (receives Thirumurai ID)
 * 
 * THEME: Blue/Indigo futuristic
 * 
 * @component
 * @example
 * <ThirumuraiCard 
 *   thirumurai={{ id: 1, name: 'முதல் திருமுறை', author: 'திருஞானசம்பந்தர்', description: 'தேவாரம்' }}
 *   onClick={(id) => handleSelect(id)}
 * />
 * ============================================================================
 */

import React from 'react';
import { Thirumurai } from '../types';

// ============================================================================
// COMPONENT PROPS INTERFACE
// ============================================================================

interface ThirumuraiCardProps {
  /** Thirumurai data to display */
  thirumurai: Thirumurai;
  /** Callback function when card is clicked */
  onClick: (id: number) => void;
}

// ============================================================================
// COMPONENT
// ============================================================================

const ThirumuraiCard: React.FC<ThirumuraiCardProps> = ({ thirumurai, onClick }) => {
  return (
    <button
      onClick={() => onClick(thirumurai.id)}
      className="
        group 
        glass
        p-6 
        rounded-xl 
        border border-[rgba(123,104,238,0.2)]
        hover:border-[rgba(0,212,255,0.5)]
        hover:shadow-[0_0_20px_rgba(0,212,255,0.2)]
        transition-all 
        duration-300
        text-left 
        flex flex-col items-start
        hover:-translate-y-1
      "
    >
      {/* Thirumurai Number Badge */}
      <span className="text-[#00D4FF] font-bold text-sm uppercase tracking-wider mb-2">
        Thirumurai {thirumurai.id}
      </span>

      {/* Thirumurai Name (Tamil) */}
      <h3 className="
        text-2xl 
        font-bold 
        text-white 
        mb-2 
        tamil-font 
        group-hover:text-[#00D4FF] 
        transition-colors
      ">
        {thirumurai.name}
      </h3>

      {/* Author Name (Tamil) */}
      <p className="text-[#B0B0D1] text-sm tamil-font italic">
        {thirumurai.author}
      </p>

      {/* Description */}
      <p className="mt-4 text-[#6B6B8D] text-xs tamil-font">
        {thirumurai.description}
      </p>

      {/* Hover Arrow Indicator */}
      <div className="
        mt-4 
        opacity-0 
        group-hover:opacity-100 
        transition-all 
        transform 
        translate-x-[-10px] 
        group-hover:translate-x-0
        text-[#00D4FF]
      ">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      </div>
    </button>
  );
};

export default ThirumuraiCard;
