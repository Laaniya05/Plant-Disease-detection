import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer className="bg-gray-800 text-white py-6 mt-8">
            <div className="container mx-auto px-4 text-center">
                <p>&copy; {new Date().getFullYear()} AgriDetect. All rights reserved.</p>
                <p className="text-sm text-gray-400 mt-2">Empowering farmers with AI technology.</p>
            </div>
        </footer>
    );
};

export default Footer;
