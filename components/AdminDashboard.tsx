/**
 * ============================================================================
 * ADMIN DASHBOARD COMPONENT
 * ============================================================================
 * 
 * PURPOSE:
 * Provides an administrative interface for adding and analyzing new Pathigams
 * using the Google Gemini AI service.
 * 
 * FEATURES:
 * - Paste and analyze full Pathigams (1-11 verses)
 * - Multi-verse detection and analysis
 * - AI-powered word splits, explanations, and significance
 * - Verse count indicator
 * - Pathigam summary for multi-verse entries
 * - Progress indicators during analysis
 * - Publish functionality (placeholder for future)
 * 
 * WORKFLOW:
 * 1. Admin enters Thirumurai, Author, Thalam, Pan metadata
 * 2. Admin pastes original verse text
 * 3. Click "Analyze with Gemini AI"
 * 4. AI processes and returns analysis
 * 5. Admin reviews and can "Publish" (future: saves to database)
 * 
 * PROPS:
 * @param onBack - Callback when exiting the dashboard
 * 
 * THEME: Blue/Indigo futuristic
 * 
 * @component
 * ============================================================================
 */

import React, { useState } from 'react';
import { analyzeThirumuraiVerse, ExtendedVerseAnalysis } from '../services/geminiService';

// ============================================================================
// COMPONENT PROPS INTERFACE
// ============================================================================

interface AdminDashboardProps {
  /** Callback when user wants to exit the dashboard */
  onBack: () => void;
}

// ============================================================================
// COMPONENT
// ============================================================================

const AdminDashboard: React.FC<AdminDashboardProps> = ({ onBack }) => {
  // -------------------------------------------------------------------------
  // STATE
  // -------------------------------------------------------------------------

  /** Raw verse text input */
  const [verseText, setVerseText] = useState('');

  /** Loading state during AI analysis */
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  /** AI analysis result */
  const [analysis, setAnalysis] = useState<ExtendedVerseAnalysis | null>(null);

  /** Error message if analysis fails */
  const [error, setError] = useState<string | null>(null);

  /** Progress message during analysis */
  const [analyzeProgress, setAnalyzeProgress] = useState('');

  // -------------------------------------------------------------------------
  // HANDLERS
  // -------------------------------------------------------------------------

  /**
   * Handle the analyze button click
   * Sends verse text to Gemini AI for analysis
   */
  const handleAnalyze = async () => {
    if (!verseText.trim()) return;

    setIsAnalyzing(true);
    setError(null);
    setAnalysis(null);
    setAnalyzeProgress('Connecting to Gemini AI...');

    try {
      // Estimate verse count for progress message
      const estimatedVerses = (verseText.match(/\d+\s+/g) || []).length || 1;
      if (estimatedVerses > 1) {
        setAnalyzeProgress(`Analyzing ${estimatedVerses} verses... This may take a moment.`);
      } else {
        setAnalyzeProgress('Analyzing verse with AI...');
      }

      const result = await analyzeThirumuraiVerse(verseText);
      setAnalysis(result);
      setAnalyzeProgress('');
    } catch (err) {
      console.error('Analysis error:', err);
      setError(err instanceof Error ? err.message : 'Analysis failed. Please check your API key and network.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  // -------------------------------------------------------------------------
  // RENDER
  // -------------------------------------------------------------------------

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* ===== Header ===== */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white">Digital Architect</h1>
          <p className="text-[#B0B0D1]">Preserve the sacred using modern intelligence</p>
        </div>
        <button
          onClick={onBack}
          className="text-[#B0B0D1] hover:text-white font-medium flex items-center gap-2 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Exit Dashboard
        </button>
      </div>

      {/* ===== Two Column Layout ===== */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

        {/* ----- Left Panel: Input Form ----- */}
        <div className="space-y-6">
          <div className="glass p-6 rounded-2xl border border-[rgba(123,104,238,0.2)]">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-white">
              <svg className="w-5 h-5 text-[#00D4FF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              Add New Pathigam
            </h2>

            {/* Metadata Grid */}
            <div className="grid grid-cols-2 gap-4 mb-4">
              {/* Thirumurai Select */}
              <div>
                <label className="block text-xs font-bold text-[#6B6B8D] uppercase mb-1">Thirumurai</label>
                <select className="w-full bg-[#231845] border border-[rgba(123,104,238,0.2)] rounded-lg p-2 text-white focus:ring-2 focus:ring-[#00D4FF] outline-none">
                  {[...Array(12)].map((_, i) => (
                    <option key={i + 1} value={i + 1}>{i + 1}வது திருமுறை</option>
                  ))}
                </select>
              </div>

              {/* Author Input */}
              <div>
                <label className="block text-xs font-bold text-[#6B6B8D] uppercase mb-1">Author</label>
                <input
                  type="text"
                  className="w-full bg-[#231845] border border-[rgba(123,104,238,0.2)] rounded-lg p-2 text-white placeholder-[#6B6B8D] focus:ring-2 focus:ring-[#00D4FF] outline-none"
                  placeholder="e.g. திருஞானசம்பந்தர்"
                />
              </div>

              {/* Thalam Input */}
              <div>
                <label className="block text-xs font-bold text-[#6B6B8D] uppercase mb-1">Thalam (Temple)</label>
                <input
                  type="text"
                  className="w-full bg-[#231845] border border-[rgba(123,104,238,0.2)] rounded-lg p-2 text-white placeholder-[#6B6B8D] focus:ring-2 focus:ring-[#00D4FF] outline-none"
                  placeholder="e.g. புகலூர்"
                />
              </div>

              {/* Pan Input */}
              <div>
                <label className="block text-xs font-bold text-[#6B6B8D] uppercase mb-1">Pan (Musical Mode)</label>
                <input
                  type="text"
                  className="w-full bg-[#231845] border border-[rgba(123,104,238,0.2)] rounded-lg p-2 text-white placeholder-[#6B6B8D] focus:ring-2 focus:ring-[#00D4FF] outline-none"
                  placeholder="e.g. நட்டபாடை"
                />
              </div>
            </div>

            {/* Verse Text Textarea */}
            <div className="mb-4">
              <label className="block text-xs font-bold text-[#6B6B8D] uppercase mb-1">
                Original Verse Text
                <span className="text-[#4A4A6A] font-normal ml-2">(Paste single verse or complete Pathigam)</span>
              </label>
              <textarea
                value={verseText}
                onChange={(e) => setVerseText(e.target.value)}
                rows={12}
                className="w-full bg-[#231845] border border-[rgba(123,104,238,0.2)] rounded-lg p-3 font-serif tamil-font text-lg text-white placeholder-[#6B6B8D] focus:ring-2 focus:ring-[#00D4FF] outline-none"
                placeholder="பதிகத்தின் முழுப் பாடல்களையும் இங்கே ஒட்டவும்...

Paste the complete Pathigam text here. The AI will analyze all verses."
              />
              {/* Character & Verse Count */}
              <div className="flex justify-between mt-1">
                <span className="text-xs text-[#6B6B8D]">
                  {verseText.length} characters
                </span>
                <span className="text-xs text-[#6B6B8D]">
                  ~{(verseText.match(/\d+\s+/g) || []).length || (verseText.trim() ? 1 : 0)} verse(s) detected
                </span>
              </div>
            </div>

            {/* Analyze Button */}
            <button
              onClick={handleAnalyze}
              disabled={isAnalyzing || !verseText.trim()}
              className={`w-full py-3 rounded-xl flex items-center justify-center gap-2 font-bold text-white transition-all ${isAnalyzing
                  ? 'bg-[#6B6B8D] cursor-not-allowed'
                  : 'btn-gradient hover:shadow-[0_0_25px_rgba(0,212,255,0.5)]'
                }`}
            >
              {isAnalyzing ? (
                <>
                  <svg className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full" viewBox="0 0 24 24"></svg>
                  {analyzeProgress || 'Analyzing...'}
                </>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  Analyze with Gemini AI
                </>
              )}
            </button>

            {/* Error Display */}
            {error && (
              <div className="mt-3 bg-red-900/30 border border-red-500/30 text-red-400 px-4 py-3 rounded-xl text-sm flex items-start gap-2">
                <svg className="w-5 h-5 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div>
                  <p className="font-medium">Analysis Failed</p>
                  <p className="text-red-300">{error}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ----- Right Panel: Results ----- */}
        <div className="glass rounded-2xl border border-dashed border-[rgba(123,104,238,0.3)] p-6 flex flex-col min-h-[600px] max-h-[80vh] overflow-hidden">

          {/* Empty State */}
          {!analysis && !isAnalyzing && (
            <div className="m-auto text-center text-[#6B6B8D]">
              <svg className="w-20 h-20 mx-auto mb-4 opacity-30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.674M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
              <p className="text-lg font-medium text-[#B0B0D1]">AI Analysis Results</p>
              <p className="text-sm mt-1">Paste a verse or Pathigam and click analyze</p>
            </div>
          )}

          {/* Loading State */}
          {isAnalyzing && (
            <div className="m-auto text-center">
              <div className="relative w-20 h-20 mx-auto mb-4">
                <div className="absolute inset-0 border-4 border-[#231845] rounded-full"></div>
                <div className="absolute inset-0 border-4 border-[#00D4FF] rounded-full border-t-transparent animate-spin"></div>
              </div>
              <p className="text-[#B0B0D1] font-medium">{analyzeProgress}</p>
              <p className="text-sm text-[#6B6B8D] mt-2">Please wait while the AI processes the sacred text...</p>
            </div>
          )}

          {/* Results Display */}
          {analysis && (
            <div className="space-y-5 overflow-y-auto flex-1 pr-2">
              {/* Header with Stats */}
              <div className="flex items-center justify-between sticky top-0 bg-[#1A1230]/90 backdrop-blur py-2 z-10">
                <div className="flex items-center gap-3">
                  <span className="bg-green-900/30 text-green-400 px-3 py-1 rounded-full text-xs font-bold border border-green-500/30">
                    ✓ ANALYSIS COMPLETE
                  </span>
                  {analysis.verseCount && analysis.verseCount > 1 && (
                    <span className="bg-[#231845] text-[#00D4FF] px-3 py-1 rounded-full text-xs font-bold border border-[rgba(0,212,255,0.3)]">
                      {analysis.verseCount} VERSES
                    </span>
                  )}
                </div>
                <button className="btn-gradient text-white px-4 py-2 rounded-lg text-sm font-bold transition-colors flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                  </svg>
                  Publish
                </button>
              </div>

              {/* Pathigam Summary (for multi-verse) */}
              {analysis.pathigamSummary && (
                <div className="bg-gradient-to-r from-[#2D1B69]/50 to-[#231845]/50 p-4 rounded-xl border border-[rgba(0,212,255,0.2)]">
                  <h3 className="text-xs font-bold text-[#00D4FF] uppercase mb-2 flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Pathigam Summary
                  </h3>
                  <p className="text-[#B0B0D1] tamil-font leading-relaxed">{analysis.pathigamSummary}</p>
                </div>
              )}

              {/* Modern Explanation */}
              <div>
                <h3 className="text-xs font-bold text-[#6B6B8D] uppercase mb-2 flex items-center gap-2">
                  <svg className="w-4 h-4 text-[#00D4FF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9M6.088 9.5a18.071 18.071 0 01.2-2.5" />
                  </svg>
                  Modern Explanation (எளிய விளக்கம்)
                </h3>
                <div className="bg-[#231845] p-4 rounded-xl border border-[rgba(123,104,238,0.2)] max-h-64 overflow-y-auto">
                  <p className="text-[#B0B0D1] tamil-font leading-relaxed whitespace-pre-wrap">{analysis.modernTamilExplanation}</p>
                </div>
              </div>

              {/* Special Significance */}
              {analysis.specialSignificance && analysis.specialSignificance.length > 0 && (
                <div>
                  <h3 className="text-xs font-bold text-[#6B6B8D] uppercase mb-2 flex items-center gap-2">
                    <svg className="w-4 h-4 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                    </svg>
                    Special Significance ({analysis.specialSignificance.length} points)
                  </h3>
                  <div className="bg-amber-900/20 p-4 rounded-xl border border-amber-500/20 max-h-48 overflow-y-auto">
                    <ul className="space-y-2">
                      {analysis.specialSignificance.map((point, idx) => (
                        <li key={idx} className="flex gap-2 text-sm">
                          <span className="text-amber-400 font-bold">{idx + 1}.</span>
                          <span className="text-[#B0B0D1] tamil-font">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {/* Word Splits */}
              <div>
                <h3 className="text-xs font-bold text-[#6B6B8D] uppercase mb-2 flex items-center gap-2">
                  <svg className="w-4 h-4 text-[#7B68EE]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
                  </svg>
                  Word Analysis (சீர் பிரித்தல்) - {analysis.wordSplits.length} entries
                </h3>
                <div className="bg-[#231845] p-4 rounded-xl border border-[rgba(123,104,238,0.2)] max-h-72 overflow-y-auto">
                  <div className="space-y-3">
                    {analysis.wordSplits.map((item, idx) => (
                      <div key={idx} className="border-b border-[rgba(123,104,238,0.1)] pb-2 last:border-0 last:pb-0">
                        <span className="font-bold text-[#00D4FF] tamil-font block">{item.word}</span>
                        <span className="text-[#B0B0D1] tamil-font text-sm">{item.meaning}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
