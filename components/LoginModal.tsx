/**
 * ============================================================================
 * LOGIN MODAL COMPONENT
 * ============================================================================
 * 
 * PURPOSE:
 * Provides an admin login interface as a modal overlay.
 * Validates credentials against the auth config file.
 * 
 * FEATURES:
 * - Email/Password form
 * - Credential validation via auth.config.ts
 * - Loading state during authentication
 * - Error message display
 * - Escape to close modal
 * - Glass morphism styling with blue theme
 * 
 * AUTHENTICATION FLOW:
 * 1. User enters email & password
 * 2. On submit, credentials validated against ADMIN_USERS in auth.config.ts
 * 3. If valid → Session stored, onLoginSuccess called
 * 4. If invalid → Error displayed
 * 
 * SESSION STORAGE:
 * - 'isAdminAuthenticated': 'true' if logged in
 * - 'adminEmail': Admin's email
 * - 'adminName': Admin's display name
 * 
 * PROPS:
 * @param onClose - Callback when modal is closed without login
 * @param onLoginSuccess - Callback when login is successful
 * 
 * THEME: Blue/Indigo futuristic
 * 
 * @component
 * @example
 * <LoginModal 
 *   onClose={() => setShowModal(false)}
 *   onLoginSuccess={() => navigateToAdmin()}
 * />
 * ============================================================================
 */

import React, { useState, useEffect } from 'react';
import { validateAdminCredentials } from '../config/auth.config';

// ============================================================================
// COMPONENT PROPS INTERFACE
// ============================================================================

interface LoginModalProps {
    /** Callback when modal is closed */
    onClose: () => void;
    /** Callback when login is successful */
    onLoginSuccess: () => void;
}

// ============================================================================
// COMPONENT
// ============================================================================

const LoginModal: React.FC<LoginModalProps> = ({ onClose, onLoginSuccess }) => {
    // -------------------------------------------------------------------------
    // STATE
    // -------------------------------------------------------------------------

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    // -------------------------------------------------------------------------
    // EFFECTS
    // -------------------------------------------------------------------------

    /**
     * Handle Escape key to close modal
     */
    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                onClose();
            }
        };
        window.addEventListener('keydown', handleEscape);
        return () => window.removeEventListener('keydown', handleEscape);
    }, [onClose]);

    // -------------------------------------------------------------------------
    // HANDLERS
    // -------------------------------------------------------------------------

    /**
     * Handle form submission
     * Validates credentials and updates session storage
     */
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setIsLoading(true);

        // Simulate network delay for UX
        await new Promise(resolve => setTimeout(resolve, 500));

        // Validate credentials using centralized auth config
        const adminUser = validateAdminCredentials(email, password);

        if (adminUser) {
            // Store auth state in sessionStorage
            sessionStorage.setItem('isAdminAuthenticated', 'true');
            sessionStorage.setItem('adminEmail', adminUser.email);
            sessionStorage.setItem('adminName', adminUser.name);
            onLoginSuccess();
        } else {
            setError('Invalid email or password. Please try again.');
        }

        setIsLoading(false);
    };

    // -------------------------------------------------------------------------
    // RENDER
    // -------------------------------------------------------------------------

    return (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            {/* Modal Container */}
            <div className="glass rounded-2xl shadow-2xl max-w-md w-full overflow-hidden animate-fade-in border border-[rgba(123,104,238,0.3)]">

                {/* ===== Header ===== */}
                <div className="bg-gradient-to-r from-[#00D4FF] to-[#7B68EE] p-6 text-white">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center text-xl font-bold">
                                ॐ
                            </div>
                            <div>
                                <h2 className="text-xl font-bold">Admin Login</h2>
                                <p className="text-white/80 text-sm">Panniru Thirumurai</p>
                            </div>
                        </div>
                        {/* Close Button */}
                        <button
                            onClick={onClose}
                            className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
                            aria-label="Close modal"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                </div>

                {/* ===== Form ===== */}
                <form onSubmit={handleSubmit} className="p-6 space-y-5 bg-[#1A1230]">
                    {/* Email Field */}
                    <div>
                        <label className="block text-xs font-bold text-[#6B6B8D] uppercase tracking-wider mb-2">
                            Email Address
                        </label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your admin email"
                            required
                            className="
                w-full px-4 py-3 rounded-xl 
                bg-[#231845] 
                border border-[rgba(123,104,238,0.2)]
                text-white 
                placeholder-[#6B6B8D]
                focus:border-[#00D4FF] focus:ring-2 focus:ring-[rgba(0,212,255,0.2)] 
                outline-none transition-all
              "
                        />
                    </div>

                    {/* Password Field */}
                    <div>
                        <label className="block text-xs font-bold text-[#6B6B8D] uppercase tracking-wider mb-2">
                            Password
                        </label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter your password"
                            required
                            className="
                w-full px-4 py-3 rounded-xl 
                bg-[#231845] 
                border border-[rgba(123,104,238,0.2)]
                text-white 
                placeholder-[#6B6B8D]
                focus:border-[#00D4FF] focus:ring-2 focus:ring-[rgba(0,212,255,0.2)] 
                outline-none transition-all
              "
                        />
                    </div>

                    {/* Error Message */}
                    {error && (
                        <div className="bg-red-900/30 border border-red-500/30 text-red-400 px-4 py-3 rounded-xl text-sm flex items-center gap-2">
                            <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            {error}
                        </div>
                    )}

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={isLoading}
                        className={`
              w-full py-3 rounded-xl font-bold text-white transition-all 
              flex items-center justify-center gap-2
              ${isLoading
                                ? 'bg-[#6B6B8D] cursor-not-allowed'
                                : 'btn-gradient hover:shadow-[0_0_25px_rgba(0,212,255,0.5)]'
                            }
            `}
                    >
                        {isLoading ? (
                            <>
                                <svg className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full" viewBox="0 0 24 24"></svg>
                                Signing in...
                            </>
                        ) : (
                            <>
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                                </svg>
                                Sign In
                            </>
                        )}
                    </button>

                    {/* Info Text */}
                    <p className="text-center text-xs text-[#6B6B8D]">
                        Admin access is restricted to authorized personnel only.
                    </p>
                </form>
            </div>

            {/* CSS Animation */}
            <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fade-in {
          animation: fade-in 0.2s ease-out;
        }
      `}</style>
        </div>
    );
};

export default LoginModal;
