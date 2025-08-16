import { GoogleGenAI, Type } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // In a real app, you might want to handle this more gracefully.
  // For this context, we assume the key is always present.
  console.warn("API_KEY environment variable not set. Gemini API calls will fail.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

export const generateWinnerDescription = async (songTitle: string): Promise<string> => {
  if (!API_KEY) {
    return "The ultimate champion of the playlist!";
  }

  try {
    const prompt = `You are an epic tournament announcer. The song "${songTitle}" has just won the entire playlist bracket battle. Generate a short, fun, and celebratory "award speech" for the song. Make it sound like a champion's announcement, under 60 words. Be creative and enthusiastic!`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    return response.text;
  } catch (error) {
    console.error("Gemini API call failed:", error);
    // Fallback message in case of an API error
    return `After a long and arduous battle, "${songTitle}" has emerged as the undisputed champion of the playlist!`;
  }
};

export const extractSongsFromPastedText = async (pastedText: string): Promise<string[]> => {
  if (!API_KEY) {
    throw new Error("API_KEY is not configured.");
  }
  if (!pastedText.trim()) {
    return [];
  }

  try {
    const prompt = `From the following text, which is copied from a YouTube Music playlist page, extract the song titles and artists. Format each as "Song Title by Artist". Return a JSON array of these strings. Ignore all other text.
---
${pastedText}
---`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.STRING,
            description: "A song formatted as 'Song Title by Artist'",
          },
        },
      },
    });

    const result = JSON.parse(response.text);

    if (Array.isArray(result) && result.every(item => typeof item === 'string')) {
      return result.filter(song => song.trim().length > 0);
    } else {
      throw new Error("AI response was not in the expected format.");
    }
  } catch (error) {
    console.error("Gemini API call failed during song extraction:", error);
    throw new Error("Could not automatically extract songs. Please check the pasted content or enter them manually.");
  }
};
