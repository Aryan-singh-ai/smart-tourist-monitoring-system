/* eslint-disable @typescript-eslint/no-explicit-any */
// src/services/AIService.ts
import { GoogleGenerativeAI, GenerativeModel } from "@google/generative-ai";

// Load Gemini API key from .env
const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY; 
// For CRA: process.env.REACT_APP_GEMINI_API_KEY

if (!GEMINI_API_KEY) {
  console.error("⚠️ Gemini API key is missing. Add it to your .env file.");
}

// Initialize the AI client
const genAI = new GoogleGenerativeAI(GEMINI_API_KEY || "");

export interface ItineraryFormData {
  nationality: string;
  visitDuration: string;
  accommodationAddress: string;
  interests?: string;
}

export class AIService {
  /**
   * Retry wrapper with exponential backoff + jitter
   */
  private static async retryGenerate(
    model: GenerativeModel,
    prompt: string,
    retries = 5,
    baseDelayMs = 2000 // start with 2s
  ): Promise<string> {
    for (let attempt = 1; attempt <= retries; attempt++) {
      try {
        const result = await model.generateContent(prompt);
        return result.response.text();
      } catch (error: any) {
        const status = error?.status || error?.response?.status;

        if (status === 429 && attempt < retries) {
          // Exponential backoff with jitter
          const backoff = baseDelayMs * Math.pow(2, attempt - 1);
          const jitter = Math.floor(Math.random() * 1000); // up to +1s
          const waitTime = backoff + jitter;

          console.warn(
            `⚠️ Rate limit hit (attempt ${attempt}). Retrying in ${(waitTime / 1000).toFixed(
              1
            )}s...`
          );

          await new Promise((res) => setTimeout(res, waitTime));
        } else {
          throw error;
        }
      }
    }
    throw new Error("Failed to generate content after multiple retries due to rate limit.");
  }

  /**
   * Generate a safe, day-wise tourist itinerary
   */
  static async generateItinerary(formData: ItineraryFormData): Promise<string> {
    try {
      const model = genAI.getGenerativeModel({ model: "gemini-1.5-pro" });

      const prompt = `
      You are a smart tourist assistant. Create a safe, enjoyable travel itinerary.
      Details:
      - Tourist nationality: ${formData.nationality}
      - Duration: ${formData.visitDuration}
      - Stay location: ${formData.accommodationAddress}
      - Interests: ${formData.interests || "sightseeing, culture, food, adventure"}
      
      Rules:
      - Prioritize safety, accessibility, and popular tourist spots.
      - Suggest places with cultural and eco-friendly value.
      - Add travel tips and emergency safety notes.
      - Return in a clear day-wise bullet point format.
      `;

      return await this.retryGenerate(model, prompt);
    } catch (error) {
      console.error("AI itinerary generation failed:", error);
      return "⚠️ Could not generate itinerary. Please try again later.";
    }
  }
}
