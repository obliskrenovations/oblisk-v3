import { GoogleGenAI } from "@google/genai";

const getClient = () => {
    return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

export const generateSEOStrategy = async (companyName: string, website: string): Promise<string> => {
    try {
        const client = getClient();
        
        const prompt = `
            You are a world-class digital marketing strategist specializing in Luxury Real Estate and High-End Home Renovations.
            
            The client is "${companyName}" (website: ${website}). 
            They are a newly online luxury home renovation company.
            
            Goal: Create a concise, high-impact strategy to:
            1. Rank on Google for keywords like "luxury home renovations", "bespoke interiors", "high-end remodeling".
            2. Be visible and cited as an authority on AI platforms like ChatGPT, Gemini, and Perplexity.
            3. Build domain authority.

            Format the response in Markdown with clear headings. 
            Focus on actionable steps: Technical SEO, Content Strategy (Entity SEO), and Local SEO.
            Keep the tone professional, sophisticated, and authoritative.
        `;

        const response = await client.models.generateContent({
            model: 'gemini-2.5-flash-preview',
            contents: prompt,
            config: {
                temperature: 0.7,
            }
        });

        return response.text || "Unable to generate strategy at this time.";
    } catch (error) {
        console.error("Error generating strategy:", error);
        throw new Error("Failed to communicate with AI service.");
    }
};

// Simple in-memory cache to prevent redundant API calls during a session
const translationCache: Record<string, string> = {};

export const translateText = async (text: string, targetLanguage: string): Promise<string> => {
    // Return original if English (source language)
    if (targetLanguage.startsWith('en')) return text;

    const cacheKey = `${targetLanguage}_${text}`;
    if (translationCache[cacheKey]) return translationCache[cacheKey];

    try {
        const client = getClient();
        const prompt = `Translate the following text to ${targetLanguage}. Maintain the tone (Luxury, Professional, Sophisticated). Only return the translated text, no explanations. Text: "${text}"`;

        const response = await client.models.generateContent({
            model: 'gemini-2.5-flash-preview',
            contents: prompt,
        });

        const translated = response.text?.trim() || text;
        translationCache[cacheKey] = translated;
        return translated;
    } catch (error) {
        console.warn("Translation failed, returning original:", error);
        return text;
    }
};