// Fix: Add 'knowledge' to View type to support the knowledge base page.
export type View = 'home' | 'detect' | 'dashboard' | 'about' | 'report' | 'auth' | 'contact' | 'knowledge';

export interface TreatmentSuggestion {
    step: number;
    description: string;
}

export interface GrowthSuggestion {
    title: string;
    description: string;
}

export interface DetectionResult {
    id: string;
    timestamp: string;
    imagePreviewUrl: string;
    diseaseName: string;
    confidence: number;
    description: string;
    symptoms: string[];
    causes: string[];
    treatmentSuggestions: TreatmentSuggestion[];
    proTip?: string;
    growthSuggestions: GrowthSuggestion[];
}

// Fix: Add ChatMessage interface for chatbot component
export interface ChatMessage {
    id: string;
    text: string;
    sender: 'user' | 'bot';
}

// Fix: Add KnowledgeItem interface for knowledge base component
export interface KnowledgeItem {
    id: string;
    name: string;
    type: 'Disease' | 'Pest' | 'General Care';
    description: string;
    prevention: string[];
    treatment: string[];
    imageUrl: string;
}
