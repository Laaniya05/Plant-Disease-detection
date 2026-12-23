import React from 'react';

const AboutPage: React.FC = () => {
    return (
        <div className="max-w-4xl mx-auto text-gray-700">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-extrabold text-gray-800">About AgriDetect</h1>
                <p className="mt-4 text-lg text-gray-600">Leveraging AI to cultivate a healthier future for agriculture.</p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-md mb-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Our Mission</h2>
                <p className="leading-relaxed">
                    Our mission is to empower farmers, gardeners, and agricultural professionals with accessible, state-of-the-art technology. 
                    We believe that by providing accurate, instant plant disease diagnosis and actionable advice, we can help improve crop yields, 
                    reduce reliance on harsh chemicals, and promote sustainable farming practices worldwide. AgriDetect aims to be a reliable partner in the field, 
                    turning complex data into simple, effective solutions.
                </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div className="bg-white p-8 rounded-lg shadow-md">
                    <h2 className="text-2xl font-bold text-gray-800 mb-4">Our Vision</h2>
                     <p className="leading-relaxed">
                        We envision a world where technology and agriculture work hand-in-hand to solve critical challenges. A future where every farmer, 
                        regardless of scale or location, has the tools to protect their crops, optimize resources, and contribute to a secure and 
                        abundant global food supply.
                    </p>
                </div>
                 <div className="bg-white p-8 rounded-lg shadow-md">
                    <h2 className="text-2xl font-bold text-gray-800 mb-4">Our Technology</h2>
                    <p className="leading-relaxed">
                        AgriDetect is built upon the powerful Google Gemini model, a cutting-edge artificial intelligence. This allows us to analyze
                        plant imagery with remarkable precision. Our system is continuously learning and improving, ensuring that our users receive
                        the most up-to-date and reliable information for their crop management needs.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default AboutPage;
