/**
 * ============================================================================
 * VERSE DETAIL COMPONENT
 * ============================================================================
 * 
 * PURPOSE:
 * Displays a single verse in detail with its AI-generated analysis.
 * Split-view layout: Original text on left, AI analysis on right.
 * 
 * FEATURES:
 * - Left panel: Original verse text, metadata, audio player (placeholder)
 * - Right panel: Word splits, modern explanation, special significance
 * - Download and share buttons (placeholder)
 * - Back navigation
 * 
 * LAYOUT:
 * ┌─────────────────────┬─────────────────────┐
 * │   ORIGINAL VERSE    │   AI ANALYSIS       │
 * │                     │                     │
 * │   - Metadata        │   - Word Splits     │
 * │   - Sacred Text     │   - Explanation     │
 * │   - Audio Player    │   - Significance    │
 * │   - Share/Download  │                     │
 * └─────────────────────┴─────────────────────┘
 * 
 * PROPS:
 * @param pathigam - Pathigam metadata (title, author, thalam, pan)
 * @param originalText - The original verse text in Tamil
 * @param analysis - AI-generated analysis (wordSplits, explanation, significance)
 * @param onBack - Callback when back button is clicked
 * 
 * THEME: Blue/Indigo futuristic
 * 
 * @component
 * ============================================================================
 */

import React from 'react';
import { Pathigam, VerseAnalysis } from '../types';

// ============================================================================
// COMPONENT PROPS INTERFACE
// ============================================================================

interface VerseDetailProps {
  /** Pathigam metadata */
  pathigam: Pathigam;
  /** Original verse text in Tamil */
  originalText: string;
  /** AI-generated analysis */
  analysis: VerseAnalysis;
  /** Callback for back navigation */
  onBack: () => void;
}

// ============================================================================
// COMPONENT
// ============================================================================

const VerseDetail: React.FC<VerseDetailProps> = ({ pathigam, originalText, analysis, onBack }) => {
  return (
    <div className="flex flex-col lg:flex-row min-h-[calc(100vh-120px)] glass rounded-2xl shadow-xl overflow-hidden border border-[rgba(123,104,238,0.2)]">

      {/* ===================================================================
          LEFT PANEL: Original Sacred Text
          =================================================================== */}
      <div className="lg:w-1/2 p-8 lg:p-12 bg-gradient-to-br from-[#1A1230] to-[#0F0A1F] border-r border-[rgba(123,104,238,0.2)] flex flex-col">

        {/* Back Button */}
        <button
          onClick={onBack}
          className="mb-8 text-[#00D4FF] font-medium flex items-center gap-2 hover:underline"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to List
        </button>

        {/* Pathigam Metadata */}
        <div className="mb-6">
          <h2 className="text-3xl font-bold text-white tamil-font mb-2">{pathigam.title}</h2>
          <div className="flex flex-wrap gap-3 text-sm">
            <span className="bg-[rgba(0,212,255,0.1)] text-[#00D4FF] px-3 py-1 rounded-full tamil-font border border-[rgba(0,212,255,0.2)]">
              {pathigam.author}
            </span>
            <span className="bg-[rgba(123,104,238,0.1)] text-[#7B68EE] px-3 py-1 rounded-full tamil-font border border-[rgba(123,104,238,0.2)]">
              {pathigam.thalam}
            </span>
            <span className="bg-[rgba(123,104,238,0.1)] text-[#7B68EE] px-3 py-1 rounded-full tamil-font border border-[rgba(123,104,238,0.2)]">
              பண்: {pathigam.pan}
            </span>
          </div>
        </div>

        {/* Original Verse Text Display */}
        <div className="flex-grow flex flex-col justify-center items-center py-12">
          <div className="max-w-md w-full">
            <pre className="
              whitespace-pre-wrap 
              text-2xl 
              leading-relaxed 
              text-white 
              font-serif 
              tamil-font 
              text-center 
              bg-[#231845]/50 
              p-8 
              rounded-xl 
              shadow-inner 
              border border-[rgba(123,104,238,0.3)]
              glow
            ">
              {originalText}
            </pre>

            {/* Audio Player Placeholder */}
            <div className="mt-8 glass p-4 rounded-lg flex items-center justify-between border border-[rgba(123,104,238,0.2)]">
              <div className="flex items-center gap-3">
                <div className="bg-gradient-to-r from-[#00D4FF] to-[#7B68EE] p-2 rounded-full text-white">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" />
                  </svg>
                </div>
                <span className="text-sm font-medium text-[#B0B0D1]">Odhuvar rendition</span>
              </div>
              <span className="text-xs text-[#00D4FF] font-bold uppercase tracking-tighter">SACRED AUDIO</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex gap-4">
          <button className="flex-1 bg-[#231845] hover:bg-[#2D1B69] text-[#B0B0D1] py-3 rounded-xl flex items-center justify-center gap-2 transition-colors border border-[rgba(123,104,238,0.2)]">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Download Card
          </button>
          <button className="flex-1 bg-[#231845] hover:bg-[#2D1B69] text-[#B0B0D1] py-3 rounded-xl flex items-center justify-center gap-2 transition-colors border border-[rgba(123,104,238,0.2)]">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
            </svg>
            Share Verse
          </button>
        </div>
      </div>

      {/* ===================================================================
          RIGHT PANEL: AI Analysis
          =================================================================== */}
      <div className="lg:w-1/2 p-8 lg:p-12 overflow-y-auto max-h-[100vh] bg-[#0F0A1F]">

        {/* Section Header */}
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-4">
            <div className="h-px bg-[rgba(123,104,238,0.3)] flex-grow"></div>
            <span className="text-xs font-bold text-[#6B6B8D] uppercase tracking-[0.2em]">AI Scholar Deep-Dive</span>
            <div className="h-px bg-[rgba(123,104,238,0.3)] flex-grow"></div>
          </div>

          {/* Word-by-word Meaning Section */}
          <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <svg className="w-6 h-6 text-[#7B68EE]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
            Word-by-word Meaning (சீர் பிரித்தல்)
          </h3>

          <div className="space-y-4">
            {analysis.wordSplits.map((item, idx) => (
              <div
                key={idx}
                className="glass p-4 rounded-xl border border-[rgba(123,104,238,0.1)] hover:border-[rgba(0,212,255,0.3)] transition-colors"
              >
                <div className="text-lg font-bold text-[#00D4FF] tamil-font mb-1">{item.word}</div>
                <div className="text-[#B0B0D1] tamil-font leading-relaxed">{item.meaning}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Modern Explanation Section */}
        <div className="mb-10">
          <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <svg className="w-6 h-6 text-[#00D4FF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9M6.088 9.5a18.071 18.071 0 01.2-2.5" />
            </svg>
            Modern Explanation (எளிய விளக்கம்)
          </h3>
          <div className="bg-gradient-to-r from-[#2D1B69]/30 to-[#231845]/30 p-6 rounded-2xl border border-[rgba(0,212,255,0.2)]">
            <p className="text-[#B0B0D1] leading-relaxed tamil-font text-lg italic">
              "{analysis.modernTamilExplanation}"
            </p>
          </div>
        </div>

        {/* Special Significance Section */}
        <div>
          <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <svg className="w-6 h-6 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            Special Significance (சிறப்பு அம்சங்கள்)
          </h3>
          <ul className="space-y-3">
            {analysis.specialSignificance.map((note, idx) => (
              <li key={idx} className="flex gap-3">
                <span className="text-amber-400 mt-1">•</span>
                <span className="text-[#B0B0D1] tamil-font">{note}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default VerseDetail;
