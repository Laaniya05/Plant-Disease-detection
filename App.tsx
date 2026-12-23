import React, { useState } from 'react';
import { View, DetectionResult } from './types';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './components/pages/HomePage';
import DetectionPage from './components/pages/DetectionPage';
import DashboardPage from './components/pages/DashboardPage';
import ReportPage from './components/pages/ReportPage';
import KnowledgeBasePage from './components/pages/KnowledgeBasePage';
import AboutPage from './components/pages/AboutPage';
import ContactPage from './components/pages/ContactPage';
import AuthPage from './components/pages/AuthPage';
import Chatbot from './components/Chatbot';

const App: React.FC = () => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [view, setView] = useState<View>('home');
    const [detectionResults, setDetectionResults] = useState<DetectionResult[]>([]);
    const [selectedDetection, setSelectedDetection] = useState<DetectionResult | null>(null);

    const handleLogin = () => {
        setIsAuthenticated(true);
        setView('home');
    };

    const handleNewDetection = (result: DetectionResult) => {
        setDetectionResults(prev => [result, ...prev]);
        setSelectedDetection(result);
        setView('report');
    };

    const handleViewReport = (result: DetectionResult) => {
        setSelectedDetection(result);
        setView('report');
    };

    const handleDeleteResult = (id: string) => {
        setDetectionResults(prev => prev.filter(result => result.id !== id));
        // If the deleted result was the currently selected one, clear it
        if (selectedDetection && selectedDetection.id === id) {
            setSelectedDetection(null);
        }
    };

    const renderView = () => {
        switch (view) {
            case 'home':
                return <HomePage setView={setView} />;
            case 'detect':
                return <DetectionPage onDetectionComplete={handleNewDetection} />;
            case 'dashboard':
                return <DashboardPage detectionResults={detectionResults} onViewReport={handleViewReport} onDeleteResult={handleDeleteResult} />;
            case 'report':
                return selectedDetection ? <ReportPage detectionResult={selectedDetection} /> : <DashboardPage detectionResults={detectionResults} onViewReport={handleViewReport} onDeleteResult={handleDeleteResult} />;
            case 'knowledge':
                return <KnowledgeBasePage />;
            case 'about':
                return <AboutPage />;
            case 'contact':
                return <ContactPage />;
            // Auth is handled by the main conditional rendering
            default:
                return <HomePage setView={setView} />;
        }
    };

    if (!isAuthenticated) {
        return <AuthPage onLogin={handleLogin} />;
    }

    return (
        <div className="flex flex-col min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 font-sans text-gray-800">
            <Navbar currentView={view} setView={setView} />
            <main className="flex-grow container mx-auto px-4 py-8">
                {renderView()}
            </main>
            <Footer />
            <Chatbot />
        </div>
    );
};

export default App;