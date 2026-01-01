
import { GoogleGenAI, Type } from "@google/genai";
import { VerseAnalysis } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Extended analysis for multi-verse Pathigams
export interface ExtendedVerseAnalysis extends VerseAnalysis {
  verseCount?: number;
  pathigamSummary?: string;
}

export const analyzeThirumuraiVerse = async (verseText: string): Promise<ExtendedVerseAnalysis> => {
  // Count approximate verses (each verse typically ends with a number or new section)
  const verseCount = (verseText.match(/\d+\s+/g) || []).length || 1;
  const isMultiVerse = verseCount > 1;

  const systemPrompt = isMultiVerse
    ? `You are a world-renowned Thirumurai Scholar with expertise in 7th-12th century Classical Tamil literature.

You are analyzing a COMPLETE PATHIGAM (பதிகம்) containing ${verseCount} verses. This is a sacred hymn from the Panniru Thirumurai.

IMPORTANT: Analyze ALL verses completely. Do not truncate or skip any verse.

Return a comprehensive JSON object with:

1. wordSplits: Array of objects with {word: string, meaning: string}
   - Break down KEY phrases from EACH verse (aim for 3-5 key phrases per verse)
   - Format: "Verse X: [phrase]" so readers know which verse it's from
   - Include the most spiritually significant and linguistically interesting phrases

2. modernTamilExplanation: A COMPLETE explanation covering ALL ${verseCount} verses
   - Write in modern Tamil prose
   - Explain the meaning of each verse in order
   - Include verse numbers for reference (எ.கா: "முதல் பாடல்:", "இரண்டாம் பாடல்:")
   - This should be comprehensive (at least 1-2 paragraphs per verse)

3. specialSignificance: Array of strings (aim for 5-10 points)
   - Theological themes across the Pathigam
   - Historical context (temple, author, occasion)
   - Key metaphors and literary devices used
   - Musical mode (பண்) significance if mentioned
   - Connection to Shaiva philosophy

4. verseCount: Number of verses analyzed (${verseCount})

5. pathigamSummary: A 2-3 sentence summary of the entire Pathigam's theme and significance.

Respond ONLY in valid JSON format. Ensure the response is COMPLETE.`
    : `You are a world-renowned Thirumurai Scholar with expertise in 7th-12th century Classical Tamil literature.

Analyze the provided Thirumurai verse and return a JSON object with:

1. wordSplits: Array of objects with {word: string, meaning: string}
   - Break down the verse into meaningful segments (சீர் பிரித்தல்)
   - Include ALL significant phrases with their meanings
   - Aim for 8-15 word splits for thorough analysis

2. modernTamilExplanation: A clear, comprehensive Tamil prose explanation
   - Write in simple modern Tamil for contemporary readers
   - Explain the spiritual and literal meaning
   - Should be 2-3 paragraphs minimum

3. specialSignificance: Array of strings (aim for 3-5 points)
   - Metaphors and poetic devices used
   - Theological significance
   - Historical/temple context if relevant

Respond ONLY in valid JSON format.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.0-flash',
      contents: `Analyze this Panniru Thirumurai ${isMultiVerse ? 'Pathigam (complete set of verses)' : 'verse'}:\n\n${verseText}`,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
        maxOutputTokens: 8192, // Increased for longer responses
        temperature: 0.3, // Lower for more consistent, accurate output
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            wordSplits: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  word: { type: Type.STRING },
                  meaning: { type: Type.STRING }
                },
                required: ["word", "meaning"]
              }
            },
            modernTamilExplanation: { type: Type.STRING },
            specialSignificance: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            verseCount: { type: Type.NUMBER },
            pathigamSummary: { type: Type.STRING }
          },
          required: ["wordSplits", "modernTamilExplanation", "specialSignificance"]
        }
      },
    });

    const result = JSON.parse(response.text) as ExtendedVerseAnalysis;

    // Add verse count if not returned by API
    if (!result.verseCount && isMultiVerse) {
      result.verseCount = verseCount;
    }

    return result;
  } catch (error) {
    console.error('Gemini API Error:', error);
    throw new Error(`Failed to analyze verse: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
};

// Function to analyze a single verse from a Pathigam (for verse-by-verse analysis)
export const analyzeSingleVerse = async (verseText: string, verseNumber: number): Promise<VerseAnalysis> => {
  const response = await ai.models.generateContent({
    model: 'gemini-2.0-flash',
    contents: `Analyze verse ${verseNumber} from this Thirumurai Pathigam:\n\n${verseText}`,
    config: {
      systemInstruction: `You are a Thirumurai Scholar. Analyze this single verse (பாடல் ${verseNumber}) thoroughly.
      
Return a JSON with:
1. wordSplits: Complete word-by-word breakdown with meanings
2. modernTamilExplanation: Full prose explanation in modern Tamil
3. specialSignificance: Key points about this specific verse`,
      responseMimeType: "application/json",
      maxOutputTokens: 4096,
      temperature: 0.3,
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          wordSplits: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                word: { type: Type.STRING },
                meaning: { type: Type.STRING }
              },
              required: ["word", "meaning"]
            }
          },
          modernTamilExplanation: { type: Type.STRING },
          specialSignificance: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          }
        },
        required: ["wordSplits", "modernTamilExplanation", "specialSignificance"]
      }
    },
  });

  return JSON.parse(response.text) as VerseAnalysis;
};
