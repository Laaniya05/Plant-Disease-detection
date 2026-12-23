// Fix: Import Chat for chat functionality and ChatMessage for type safety.
import { GoogleGenAI, Type, Chat } from "@google/genai";
import type { DetectionResult, ChatMessage } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const fileToGenerativePart = async (file: File) => {
  const base64EncodedDataPromise = new Promise<string>((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve((reader.result as string).split(',')[1]);
    reader.readAsDataURL(file);
  });
  return {
    inlineData: { data: await base64EncodedDataPromise, mimeType: file.type },
  };
};

const diseaseDetectionSchema = {
    type: Type.OBJECT,
    properties: {
        isPlant: { type: Type.BOOLEAN, description: 'Is the image of a plant?'},
        diseaseDetected: { type: Type.BOOLEAN, description: 'Was a disease detected in the plant?'},
        diseaseName: { type: Type.STRING, description: 'Common name of the plant disease. Should be "Healthy" if no disease is found.' },
        confidence: { type: Type.NUMBER, description: 'Confidence score (0.0 to 1.0) of the detection.' },
        description: { type: Type.STRING, description: 'A brief, informative paragraph about the disease.' },
        symptoms: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: 'A list of key visual symptoms.'
        },
        causes: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: 'Common causes or contributing factors for the disease.'
        },
        treatmentSuggestions: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    step: { type: Type.INTEGER },
                    description: { type: Type.STRING }
                }
            },
            description: 'A step-by-step list of treatment suggestions.'
        },
        growthSuggestions: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    title: { type: Type.STRING, description: 'Title for the suggestion (e.g., "Pest Control", "Fertilization Guide").' },
                    description: { type: Type.STRING, description: 'Detailed, actionable suggestion. For fertilizers or treatments, include recommended quantities for both small gardens and large fields (e.g., per plant or per acre).' }
                },
            },
            description: 'A list of 3 actionable tips for general plant care, pest control, and fertilization.'
        }
    }
};

export const detectDisease = async (imageFile: File, imagePreviewUrl: string): Promise<DetectionResult> => {
    try {
        const imagePart = await fileToGenerativePart(imageFile);
        
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: {
                parts: [
                    { text: 'You are an expert plant pathologist and agronomist. Analyze the provided image of a plant leaf. If the image is not a plant, indicate that. If it is a plant, identify any diseases. If the plant is healthy, state that. Provide a detailed analysis in the requested JSON format. Crucially, also provide a list of three actionable growth suggestions: one for pest control, one for fertilization (including quantity recommendations for small gardens AND large fields), and one for general plant care to improve health.' },
                    imagePart
                ]
            },
            config: {
                responseMimeType: "application/json",
                responseSchema: diseaseDetectionSchema,
            }
        });

        const jsonString = response.text.trim();
        const parsedResult = JSON.parse(jsonString);

        if (parsedResult.isPlant === false) {
            throw new Error("The uploaded image does not appear to be a plant. Please upload a clear image of a plant leaf.");
        }
        
        if (parsedResult.diseaseDetected === false || parsedResult.diseaseName.toLowerCase() === 'healthy') {
             return {
                id: `detection-${Date.now()}`,
                timestamp: new Date().toISOString(),
                imagePreviewUrl,
                diseaseName: "Healthy",
                confidence: parsedResult.confidence || 0.98,
                description: "The plant appears to be healthy. No signs of disease were detected.",
                symptoms: ["No visible spots, discoloration, or wilting."],
                causes: ["Good nutrition, proper watering, and adequate sunlight."],
                treatmentSuggestions: [{step: 1, description: "Continue with the current care routine to maintain plant health."}],
                growthSuggestions: [
                    { title: "Preventative Pest Control", description: "Introduce beneficial insects like ladybugs or lacewings to your garden to naturally control pest populations. For larger fields, consider planting border crops like marigolds or dill to deter common pests." },
                    { title: "Maintain Soil Health", description: "Top-dress your garden beds with 1-2 inches of compost annually. For fields, apply 5-10 tons of compost per acre before planting to improve soil structure and nutrient content." },
                    { title: "Optimal Watering", description: "Ensure consistent moisture by watering deeply 1-2 times per week, rather than shallow daily watering. Use drip irrigation for fields to maximize water efficiency and reduce leaf wetness, which can prevent fungal diseases."}
                ]
            };
        }

        return {
            id: `detection-${Date.now()}`,
            timestamp: new Date().toISOString(),
            imagePreviewUrl,
            diseaseName: parsedResult.diseaseName,
            confidence: parsedResult.confidence,
            description: parsedResult.description,
            symptoms: parsedResult.symptoms,
            causes: parsedResult.causes,
            treatmentSuggestions: parsedResult.treatmentSuggestions,
            growthSuggestions: parsedResult.growthSuggestions,
        };
    } catch (error) {
        console.error("Error in Gemini API call:", error);
        let errorMessage = "An unknown error occurred during analysis.";
        if(error instanceof Error){
            errorMessage = error.message.includes("does not appear to be a plant") 
                ? error.message
                : "Failed to analyze the image. The AI model could not process the request. Please try again with a different image.";
        }
        throw new Error(errorMessage);
    }
};

// Fix: Implement the chatWithBot function to handle chatbot interactions.
export const chatWithBot = async (history: ChatMessage[], newMessage: string): Promise<string> => {
    try {
        const chat: Chat = ai.chats.create({
            model: 'gemini-2.5-flash',
            config: {
                systemInstruction: "You are AgriBot, a friendly and knowledgeable assistant for plant care. Provide helpful and concise advice. Do not answer questions that are not related to plants, gardening, or agriculture.",
            },
            history: history
                .filter(m => m.id !== '1') // Exclude the initial greeting from the history
                .map(message => ({
                    role: message.sender === 'user' ? 'user' : 'model',
                    parts: [{ text: message.text }]
                })),
        });

        const response = await chat.sendMessage({ message: newMessage });
        return response.text;
    } catch (error) {
        console.error("Error in Gemini chat call:", error);
        throw new Error("Failed to get response from AgriBot. Please try again.");
    }
};