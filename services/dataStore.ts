/**
 * JSON-based Data Storage Service
 * 
 * This provides a simple flat-file JSON database for MVP.
 * Will be replaced with Firebase Firestore in production.
 */

import { ExtendedVerseAnalysis } from '../types';

// Types for stored data
export interface StoredPathigam {
    id: string;
    thirumuraiId: number;
    title: string;
    thalam: string;
    author: string;
    pan: string;
    originalText: string;
    createdAt: string;
    updatedAt: string;
    analysis: {
        ta: ExtendedVerseAnalysis | null;  // Tamil analysis
        en: ExtendedVerseAnalysis | null;  // English analysis
    };
    status: 'draft' | 'published';
}

export interface StoredVerse {
    id: string;
    pathigamId: string;
    verseNumber: number;
    originalText: string;
    audioUrl?: string;
    analysis: {
        ta: ExtendedVerseAnalysis | null;
        en: ExtendedVerseAnalysis | null;
    };
}

// In-memory storage (simulates JSON file for MVP)
// In production, this will be replaced with Firebase calls
class JsonDataStore {
    private pathigams: Map<string, StoredPathigam> = new Map();
    private verses: Map<string, StoredVerse> = new Map();
    private storageKey = 'panniru_thirumurai_data';

    constructor() {
        this.loadFromLocalStorage();
    }

    // Load data from localStorage (browser persistence for MVP)
    private loadFromLocalStorage(): void {
        if (typeof window !== 'undefined') {
            try {
                const stored = localStorage.getItem(this.storageKey);
                if (stored) {
                    const data = JSON.parse(stored);
                    if (data.pathigams) {
                        this.pathigams = new Map(Object.entries(data.pathigams));
                    }
                    if (data.verses) {
                        this.verses = new Map(Object.entries(data.verses));
                    }
                }
            } catch (error) {
                console.error('Failed to load from localStorage:', error);
            }
        }
    }

    // Save data to localStorage
    private saveToLocalStorage(): void {
        if (typeof window !== 'undefined') {
            try {
                const data = {
                    pathigams: Object.fromEntries(this.pathigams),
                    verses: Object.fromEntries(this.verses)
                };
                localStorage.setItem(this.storageKey, JSON.stringify(data));
            } catch (error) {
                console.error('Failed to save to localStorage:', error);
            }
        }
    }

    // Generate unique ID
    private generateId(): string {
        return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    }

    // Pathigam CRUD operations
    async createPathigam(data: Omit<StoredPathigam, 'id' | 'createdAt' | 'updatedAt'>): Promise<StoredPathigam> {
        const id = this.generateId();
        const now = new Date().toISOString();
        const pathigam: StoredPathigam = {
            ...data,
            id,
            createdAt: now,
            updatedAt: now
        };
        this.pathigams.set(id, pathigam);
        this.saveToLocalStorage();
        return pathigam;
    }

    async getPathigam(id: string): Promise<StoredPathigam | null> {
        return this.pathigams.get(id) || null;
    }

    async getAllPathigams(): Promise<StoredPathigam[]> {
        return Array.from(this.pathigams.values());
    }

    async getPathigamsByThirumurai(thirumuraiId: number): Promise<StoredPathigam[]> {
        return Array.from(this.pathigams.values()).filter(p => p.thirumuraiId === thirumuraiId);
    }

    async updatePathigam(id: string, updates: Partial<StoredPathigam>): Promise<StoredPathigam | null> {
        const existing = this.pathigams.get(id);
        if (!existing) return null;

        const updated: StoredPathigam = {
            ...existing,
            ...updates,
            id, // Ensure ID can't be changed
            updatedAt: new Date().toISOString()
        };
        this.pathigams.set(id, updated);
        this.saveToLocalStorage();
        return updated;
    }

    async deletePathigam(id: string): Promise<boolean> {
        const deleted = this.pathigams.delete(id);
        if (deleted) this.saveToLocalStorage();
        return deleted;
    }

    // Update analysis for a specific language
    async updatePathigamAnalysis(
        id: string,
        language: 'ta' | 'en',
        analysis: ExtendedVerseAnalysis
    ): Promise<StoredPathigam | null> {
        const existing = this.pathigams.get(id);
        if (!existing) return null;

        const updated: StoredPathigam = {
            ...existing,
            analysis: {
                ...existing.analysis,
                [language]: analysis
            },
            updatedAt: new Date().toISOString()
        };
        this.pathigams.set(id, updated);
        this.saveToLocalStorage();
        return updated;
    }

    // Get statistics
    async getStats(): Promise<{
        totalPathigams: number;
        publishedPathigams: number;
        draftPathigams: number;
        pathigamsByThirumurai: Record<number, number>;
    }> {
        const pathigams = Array.from(this.pathigams.values());
        const pathigamsByThirumurai: Record<number, number> = {};

        pathigams.forEach(p => {
            pathigamsByThirumurai[p.thirumuraiId] = (pathigamsByThirumurai[p.thirumuraiId] || 0) + 1;
        });

        return {
            totalPathigams: pathigams.length,
            publishedPathigams: pathigams.filter(p => p.status === 'published').length,
            draftPathigams: pathigams.filter(p => p.status === 'draft').length,
            pathigamsByThirumurai
        };
    }

    // Export all data as JSON (for backup)
    exportData(): string {
        return JSON.stringify({
            pathigams: Object.fromEntries(this.pathigams),
            verses: Object.fromEntries(this.verses),
            exportedAt: new Date().toISOString()
        }, null, 2);
    }

    // Import data from JSON (for restore)
    importData(jsonString: string): boolean {
        try {
            const data = JSON.parse(jsonString);
            if (data.pathigams) {
                this.pathigams = new Map(Object.entries(data.pathigams));
            }
            if (data.verses) {
                this.verses = new Map(Object.entries(data.verses));
            }
            this.saveToLocalStorage();
            return true;
        } catch (error) {
            console.error('Failed to import data:', error);
            return false;
        }
    }

    // Clear all data (be careful!)
    clearAll(): void {
        this.pathigams.clear();
        this.verses.clear();
        this.saveToLocalStorage();
    }
}

// Singleton instance
export const dataStore = new JsonDataStore();
