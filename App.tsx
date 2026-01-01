/**
 * ============================================================================
 * APP.TSX - Main Application Component
 * ============================================================================
 * 
 * PURPOSE:
 * This is the root component of the Panniru Thirumurai application.
 * It handles:
 *   - View/Route management (Directory, Pathigam List, Verse Detail, Admin)
 *   - Authentication state management
 *   - Language preference (Tamil/English)
 *   - Global layout (Header, Main Content, Footer)
 * 
 * ARCHITECTURE:
 * Uses React hooks for state management (useState, useEffect)
 * Session-based auth stored in sessionStorage
 * Language preference stored in localStorage
 * 
 * THEME: Blue/Indigo futuristic (based on DeFi design)
 * 
 * @author Panniru Thirumurai Team
 * @version 1.0.0-mvp
 * ============================================================================
 */

import React, { useState, useEffect } from 'react';
import { AppView, Thirumurai, Pathigam } from './types';
import { THIRUMURAIS, SAMPLE_PATHIGAM, SAMPLE_VERSE_ANALYSIS } from './constants';
import ThirumuraiCard from './components/ThirumuraiCard';
import VerseDetail from './components/VerseDetail';
import AdminDashboard from './components/AdminDashboard';
import LoginModal from './components/LoginModal';
import LanguageToggle from './components/LanguageToggle';
import { Language, DEFAULT_LANGUAGE } from './config/app.config';

// ============================================================================
// MAIN APP COMPONENT
// ============================================================================

const App: React.FC = () => {
  // -------------------------------------------------------------------------
  // STATE MANAGEMENT
  // -------------------------------------------------------------------------

  /** Current view/page being displayed */
  const [view, setView] = useState<AppView>(AppView.DIRECTORY);

  /** ID of the selected Thirumurai (1-12) */
  const [selectedThirumurai, setSelectedThirumurai] = useState<number | null>(null);

  /** Search query input value */
  const [searchQuery, setSearchQuery] = useState('');

  /** Controls login modal visibility */
  const [showLoginModal, setShowLoginModal] = useState(false);

  /** Admin authentication status */
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);

  /** Current language preference (Tamil 'ta' or English 'en') */
  const [language, setLanguage] = useState<Language>(DEFAULT_LANGUAGE);

  // -------------------------------------------------------------------------
  // EFFECTS - Initialization & Routing
  // -------------------------------------------------------------------------

  /**
   * Load saved language preference from localStorage on mount
   */
  useEffect(() => {
    const savedLang = localStorage.getItem('preferredLanguage') as Language;
    if (savedLang && (savedLang === 'ta' || savedLang === 'en')) {
      setLanguage(savedLang);
    }
  }, []);

  /**
   * Check authentication status and handle URL-based routing
   * Runs on mount and listens for browser back/forward navigation
   */
  useEffect(() => {
    // Restore auth state from session
    const authStatus = sessionStorage.getItem('isAdminAuthenticated');
    if (authStatus === 'true') {
      setIsAdminAuthenticated(true);
    }

    // Handle URL-based routing for /admin
    const handleRouting = () => {
      const path = window.location.pathname;
      if (path === '/admin') {
        if (sessionStorage.getItem('isAdminAuthenticated') === 'true') {
          setView(AppView.ADMIN);
        } else {
          setShowLoginModal(true);
        }
      }
    };

    handleRouting();

    // Listen for browser navigation (back/forward buttons)
    window.addEventListener('popstate', handleRouting);
    return () => window.removeEventListener('popstate', handleRouting);
  }, []);

  // -------------------------------------------------------------------------
  // EVENT HANDLERS
  // -------------------------------------------------------------------------

  /**
   * Handle language change and persist to localStorage
   * @param newLang - New language code ('ta' or 'en')
   */
  const handleLanguageChange = (newLang: Language) => {
    setLanguage(newLang);
    localStorage.setItem('preferredLanguage', newLang);
  };

  /**
   * Handle successful login - update auth state and navigate to admin
   */
  const handleLoginSuccess = () => {
    setIsAdminAuthenticated(true);
    setShowLoginModal(false);
    setView(AppView.ADMIN);
    window.history.pushState({}, '', '/admin');
  };

  /**
   * Handle logout - clear session and return to directory
   */
  const handleLogout = () => {
    sessionStorage.removeItem('isAdminAuthenticated');
    sessionStorage.removeItem('adminEmail');
    sessionStorage.removeItem('adminName');
    setIsAdminAuthenticated(false);
    setView(AppView.DIRECTORY);
    window.history.pushState({}, '', '/');
  };

  /**
   * Handle login button click - show modal or navigate to admin
   */
  const handleLoginClick = () => {
    if (isAdminAuthenticated) {
      setView(AppView.ADMIN);
      window.history.pushState({}, '', '/admin');
    } else {
      setShowLoginModal(true);
    }
  };

  /**
   * Handle Thirumurai card click - navigate to pathigam list
   * @param id - Thirumurai ID (1-12)
   */
  const handleThirumuraiClick = (id: number) => {
    setSelectedThirumurai(id);
    setView(AppView.PATHIGAM_LIST);
  };

  /**
   * Handle Pathigam click - navigate to verse detail view
   * @param id - Pathigam ID
   */
  const handlePathigamClick = (id: string) => {
    setView(AppView.VERSE_DETAIL);
  };

  // Get current Thirumurai data for pathigam list view
  const currentThirumurai = THIRUMURAIS.find(t => t.id === selectedThirumurai);

  // -------------------------------------------------------------------------
  // RENDER
  // -------------------------------------------------------------------------

  return (
    <div className="min-h-screen flex flex-col">
      {/* ===================================================================
          NOTE: Om background is handled via CSS in index.html (body::before)
          - Centered at 8% opacity with cyan glow effect
          - Radial gradient ambient light via body::after
          =================================================================== */}

      {/* ===================================================================
          HEADER / NAVBAR
          - Glass morphism style with blur
          - Logo, Navigation, Language Toggle, Auth Buttons
          =================================================================== */}
      <header className="glass sticky top-0 z-50 border-b border-[rgba(123,104,238,0.2)]">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          {/* Logo & Brand */}
          <div
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => setView(AppView.DIRECTORY)}
          >
            <div className="w-10 h-10 bg-gradient-to-br from-[#00D4FF] to-[#7B68EE] rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg glow">
              ॐ
            </div>
            <div>
              <h1 className="text-lg font-bold text-white leading-tight group-hover:text-[#00D4FF] transition-colors">
                Panniru Thirumurai
              </h1>
              <p className="text-[10px] text-[#00D4FF] font-bold uppercase tracking-widest leading-none">
                The Modern Bridge
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {/* Nav Links */}
            <nav className="flex items-center gap-6 text-sm font-medium text-[#B0B0D1]">
              <button
                onClick={() => setView(AppView.DIRECTORY)}
                className={`hover:text-[#00D4FF] transition-colors ${view === AppView.DIRECTORY ? 'text-[#00D4FF]' : ''}`}
              >
                Directory
              </button>
              <a href="#" className="hover:text-[#00D4FF] transition-colors">History</a>
              <a href="#" className="hover:text-[#00D4FF] transition-colors">Odhuvar Gallery</a>
              <a href="#" className="hover:text-[#00D4FF] transition-colors">Temple Map</a>
            </nav>

            {/* Divider */}
            <div className="h-6 w-px bg-[rgba(123,104,238,0.3)]"></div>

            {/* Language Toggle */}
            <LanguageToggle currentLanguage={language} onLanguageChange={handleLanguageChange} />

            {/* Divider */}
            <div className="h-6 w-px bg-[rgba(123,104,238,0.3)]"></div>

            {/* Auth Buttons */}
            {isAdminAuthenticated ? (
              <div className="flex items-center gap-3">
                {/* Dashboard Button */}
                <button
                  onClick={handleLoginClick}
                  className="bg-[#231845] hover:bg-[#2D1B69] text-[#00D4FF] px-4 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2 border border-[rgba(0,212,255,0.3)]"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  Dashboard
                </button>
                {/* Logout Button */}
                <button
                  onClick={handleLogout}
                  className="bg-[#231845] hover:bg-red-900/50 text-[#B0B0D1] hover:text-red-400 px-3 py-2 rounded-lg text-sm font-medium transition-all border border-[rgba(123,104,238,0.2)]"
                  title="Logout"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                </button>
              </div>
            ) : (
              /* Login Button */
              <button
                onClick={handleLoginClick}
                className="btn-gradient text-white px-4 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                </svg>
                Login
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-[#B0B0D1]">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          </button>
        </div>
      </header>

      {/* ===================================================================
          MAIN CONTENT AREA
          Renders different views based on current state
          =================================================================== */}
      <main className="flex-grow py-8 px-4">
        {/* -----------------------------------------------------------------
            VIEW: DIRECTORY (Homepage)
            Shows all 12 Thirumurais as cards
            ----------------------------------------------------------------- */}
        {view === AppView.DIRECTORY && (
          <div className="max-w-7xl mx-auto">
            {/* Hero Section */}
            <div className="text-center mb-16 space-y-4">
              <span className="text-[#00D4FF] font-bold tracking-[0.3em] uppercase text-xs">
                The Path of Discovery
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-white tamil-font">
                பன்னிரு திருமுறைகள்
              </h2>
              <p className="text-[#B0B0D1] max-w-2xl mx-auto leading-relaxed italic">
                "Preserving the Sacred, Explaining the Divine: Bridging 14 Centuries through AI."
              </p>

              {/* Search Bar */}
              <div className="max-w-xl mx-auto mt-8 relative">
                <input
                  type="text"
                  placeholder="Search by Thalam, Author or Verse..."
                  className="w-full pl-12 pr-4 py-4 rounded-full bg-[#231845] border border-[rgba(123,104,238,0.3)] text-white placeholder-[#6B6B8D] focus:ring-2 focus:ring-[#00D4FF] focus:border-[#00D4FF] outline-none transition-all"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6B6B8D]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>

            {/* Thirumurai Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {THIRUMURAIS.map(tm => (
                <ThirumuraiCard key={tm.id} thirumurai={tm} onClick={handleThirumuraiClick} />
              ))}
            </div>
          </div>
        )}

        {/* -----------------------------------------------------------------
            VIEW: PATHIGAM LIST
            Shows pathigams within a selected Thirumurai
            ----------------------------------------------------------------- */}
        {view === AppView.PATHIGAM_LIST && (
          <div className="max-w-5xl mx-auto">
            {/* Breadcrumb */}
            <div className="flex items-center gap-4 mb-8">
              <button onClick={() => setView(AppView.DIRECTORY)} className="text-[#00D4FF] font-bold flex items-center gap-1 hover:underline">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                All Volumes
              </button>
              <div className="h-4 w-px bg-[rgba(123,104,238,0.3)]"></div>
              <span className="text-[#6B6B8D] font-medium">{currentThirumurai?.name}</span>
            </div>

            {/* Pathigam List Card */}
            <div className="glass rounded-2xl overflow-hidden">
              {/* Header */}
              <div className="p-8 border-b border-[rgba(123,104,238,0.2)] bg-gradient-to-r from-[#2D1B69] to-[#231845]">
                <h2 className="text-3xl font-bold text-white mb-2 tamil-font">{currentThirumurai?.name}</h2>
                <p className="text-[#00D4FF] font-medium tamil-font">{currentThirumurai?.author}</p>
              </div>

              {/* Pathigam Entries */}
              <div className="divide-y divide-[rgba(123,104,238,0.1)]">
                {/* Sample Pathigam Entry */}
                <button
                  onClick={() => handlePathigamClick('pathigam-1')}
                  className="w-full p-6 text-left hover:bg-[rgba(0,212,255,0.05)] flex items-center justify-between transition-colors group"
                >
                  <div>
                    <h3 className="text-xl font-bold text-white tamil-font group-hover:text-[#00D4FF] transition-colors">
                      தோடுடைய செவியன்
                    </h3>
                    <div className="flex items-center gap-4 mt-2">
                      <span className="text-sm text-[#B0B0D1] flex items-center gap-1">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        பிரமாபுரம்
                      </span>
                      <span className="text-sm text-[#B0B0D1]">பண்: நட்டபாடை</span>
                    </div>
                  </div>
                  <div className="text-[#00D4FF] opacity-0 group-hover:opacity-100 transition-all transform translate-x-[-10px] group-hover:translate-x-0">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </button>

                {/* Mock more entries (Coming Soon) */}
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="p-6 opacity-40 cursor-not-allowed">
                    <h3 className="text-xl font-bold text-[#6B6B8D] tamil-font">Pathigam {i + 2}</h3>
                    <p className="text-sm text-[#4A4A6A]">Coming soon from the archives...</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* -----------------------------------------------------------------
            VIEW: VERSE DETAIL
            Shows verse with AI analysis
            ----------------------------------------------------------------- */}
        {view === AppView.VERSE_DETAIL && (
          <div className="max-w-7xl mx-auto">
            <VerseDetail
              pathigam={SAMPLE_PATHIGAM as Pathigam}
              originalText={`தோடுடைய செவியன்விடை \nயேறியோர் தூவெண்மதிசூடிக்\nகாடுடையசுட லைப்பொடிபூசிஎன்1 \nஉள்ளங்கவர் கள்வன்\nஏடுடையமல ரான்முனைநாட்பணிந் \nதேத்தஅருள் செய்த\nபீடுடையபிர மாபுரம்மேவிய \nபெம்மானிவ னன்றே`}
              analysis={SAMPLE_VERSE_ANALYSIS}
              onBack={() => setView(AppView.PATHIGAM_LIST)}
            />
          </div>
        )}

        {/* -----------------------------------------------------------------
            VIEW: ADMIN DASHBOARD
            For adding/analyzing new verses
            ----------------------------------------------------------------- */}
        {view === AppView.ADMIN && (
          <AdminDashboard onBack={() => {
            setView(AppView.DIRECTORY);
            window.history.pushState({}, '', '/');
          }} />
        )}
      </main>

      {/* ===================================================================
          FOOTER
          =================================================================== */}
      <footer className="bg-[#0A0614] text-white py-12 px-4 border-t border-[rgba(123,104,238,0.2)]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-[#00D4FF] to-[#7B68EE] rounded-lg flex items-center justify-center text-white font-bold text-xl">
                ॐ
              </div>
              <h1 className="text-xl font-bold">Panniru Thirumurai</h1>
            </div>
            <p className="text-[#6B6B8D] text-sm leading-relaxed tamil-font italic">
              "உலகெலாம் உணர்ந்து ஓதற்கு அரியவன், நிலவுலாவிய நீர்மலி வேணியன், அலகில் சோதியன், அம்பலத்து ஆடுவான், மலர்ச் சிலம்படி வாழ்த்தி வணங்குவாம்."
            </p>
          </div>

          {/* Navigation Column */}
          <div>
            <h4 className="text-[#00D4FF] font-bold mb-4 uppercase text-xs tracking-widest">Navigation</h4>
            <ul className="space-y-2 text-sm text-[#6B6B8D]">
              <li><a href="#" className="hover:text-white transition-colors">Directory of Songs</a></li>
              <li><a href="#" className="hover:text-white transition-colors">About Authors</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Temple Database</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Musical Modes (Pans)</a></li>
            </ul>
          </div>

          {/* Connect Column */}
          <div>
            <h4 className="text-[#00D4FF] font-bold mb-4 uppercase text-xs tracking-widest">Connect</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-[#231845] rounded-full flex items-center justify-center hover:bg-[#00D4FF] transition-colors border border-[rgba(123,104,238,0.2)]">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a href="#" className="w-10 h-10 bg-[#231845] rounded-full flex items-center justify-center hover:bg-[#00D4FF] transition-colors border border-[rgba(123,104,238,0.2)]">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.332 3.608 1.308.975.975 1.245 2.242 1.308 3.608.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.063 1.366-.333 2.633-1.308 3.608-.975.975-2.242 1.245-3.608 1.308-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.063-2.633-.333-3.608-1.308-.975-.975-1.245-2.242-1.308-3.608-.058-1.266-.07-1.646-.07-4.85s.012-3.584.07-4.85c.062-1.366.332-2.633 1.308-3.608.975-.975 2.242-1.245 3.608-1.308 1.266-.058 1.646-.07 4.85-.07zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.668-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>
            </div>
            <p className="mt-6 text-xs text-[#4A4A6A]">
              © 2024 Panniru Thirumurai Project. <br />All sacred texts sourced with devotion.
            </p>
          </div>
        </div>
      </footer>

      {/* ===================================================================
          LOGIN MODAL
          Shown when unauthenticated user tries to access admin
          =================================================================== */}
      {showLoginModal && (
        <LoginModal
          onClose={() => {
            setShowLoginModal(false);
            // Reset URL if we were trying to access /admin
            if (window.location.pathname === '/admin') {
              window.history.pushState({}, '', '/');
            }
          }}
          onLoginSuccess={handleLoginSuccess}
        />
      )}
    </div>
  );
};

export default App;
