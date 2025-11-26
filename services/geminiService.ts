import { GoogleGenAI, Type, Modality } from "@google/genai";
import { DialogueLine, ExplanationResult } from "../types";

const genAI = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const explainDialogue = async (dialogue: DialogueLine[]): Promise<ExplanationResult> => {
    try {
        const dialogueText = dialogue.map(line => `${line.speaker}: ${line.text}`).join('\n');
        
        const response = await genAI.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Analyze the following English conversation for a language learner. 
            
            Provide:
            1. 3-5 key vocabulary words. Format as "Term: Definition".
            2. 2-3 important grammar points. Format as "Concept: Explanation".
            3. 1-2 cultural or usage tips. Format as "Topic: Tip".
            
            Conversation:
            ${dialogueText}`,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        vocabulary: {
                            type: Type.ARRAY,
                            items: { type: Type.STRING },
                            description: "List of key vocabulary words formatted as 'Term: Definition'"
                        },
                        grammar: {
                            type: Type.ARRAY,
                            items: { type: Type.STRING },
                            description: "List of grammar points formatted as 'Concept: Explanation'"
                        },
                        tips: {
                            type: Type.ARRAY,
                            items: { type: Type.STRING },
                            description: "Cultural or usage tips formatted as 'Topic: Tip'"
                        }
                    },
                    required: ["vocabulary", "grammar", "tips"]
                }
            }
        });

        if (response.text) {
            return JSON.parse(response.text) as ExplanationResult;
        } else {
            throw new Error("Empty response from AI");
        }
    } catch (error) {
        console.error("Error explaining dialogue:", error);
        return {
            vocabulary: ["Error: Could not fetch vocabulary."],
            grammar: ["Error: Could not fetch grammar."],
            tips: ["Error: Please check your connection."]
        };
    }
};

export const generateSpeech = async (text: string, voiceName: string): Promise<string | undefined> => {
    try {
        const response = await genAI.models.generateContent({
            model: "gemini-2.5-flash-preview-tts",
            contents: [{ parts: [{ text: text }] }],
            config: {
                responseModalities: [Modality.AUDIO],
                speechConfig: {
                    voiceConfig: {
                        prebuiltVoiceConfig: { voiceName: voiceName },
                    },
                },
            },
        });
        
        // Return the base64 audio data
        return response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    } catch (error) {
        console.error("Error generating speech:", error);
        return undefined;
    }
};