import React from 'react';
import { View } from '../../types';
import { LeafIcon } from '../icons/LeafIcon';
import { TargetIcon } from '../icons/TargetIcon';
import { ChipIcon } from '../icons/ChipIcon';
import { UploadIcon } from '../icons/UploadIcon';
import { ReportIcon } from '../icons/ReportIcon';

interface HomePageProps {
    setView: (view: View) => void;
}

const HomePage: React.FC<HomePageProps> = ({ setView }) => {
    return (
        <div className="text-center">
            <header className="bg-green-100 rounded-lg p-12 mb-12">
                <LeafIcon className="w-20 h-20 mx-auto text-green-600 mb-4" />
                <h1 className="text-5xl font-extrabold text-green-800 mb-4">Welcome to Plant Disease Detection And Treatment</h1>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                    Your AI-powered assistant for identifying plant diseases and improving crop health.
                    Upload an image of a plant leaf and get an instant diagnosis and expert recommendations.
                </p>
                <button
                    onClick={() => setView('detect')}
                    className="mt-8 bg-green-600 text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-green-700 transition-transform transform hover:scale-105"
                >
                    Get Started
                </button>
            </header>

            <section className="py-12">
                <h2 className="text-3xl font-bold mb-8">How It Works</h2>
                <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    <div className="p-6 bg-white rounded-lg shadow-md">
                        <UploadIcon className="w-16 h-16 mx-auto text-green-600 mb-4" />
                        <h3 className="text-xl font-semibold mb-2">1. Upload Image</h3>
                        <p className="text-gray-600">Take a clear photo of the affected plant leaf and upload it to our system.</p>
                    </div>
                    <div className="p-6 bg-white rounded-lg shadow-md">
                        <ChipIcon className="w-16 h-16 mx-auto text-green-600 mb-4" />
                        <h3 className="text-xl font-semibold mb-2">2. AI Analysis</h3>
                        <p className="text-gray-600">Our advanced AI model, powered by Google Gemini, analyzes the image for signs of disease.</p>
                    </div>
                    <div className="p-6 bg-white rounded-lg shadow-md">
                        <ReportIcon className="w-16 h-16 mx-auto text-green-600 mb-4" />
                        <h3 className="text-xl font-semibold mb-2">3. Get Report</h3>
                        <p className="text-gray-600">Receive a detailed report with the diagnosis, confidence score, and actionable treatment plans.</p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default HomePage;