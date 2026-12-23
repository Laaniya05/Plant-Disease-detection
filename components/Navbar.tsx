import React from 'react';
import { View } from '../types';
import { LeafIcon } from './icons/LeafIcon';

interface NavbarProps {
    currentView: View;
    setView: (view: View) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentView, setView }) => {
    const navItems: { view: View; label: string }[] = [
        { view: 'home', label: 'Home' },
        { view: 'detect', label: 'Detect Disease' },
        { view: 'dashboard', label: 'Dashboard' },
        { view: 'knowledge', label: 'Knowledge Base' },
        { view: 'about', label: 'About' },
        { view: 'contact', label: 'Contact' },
    ];

    return (
        <header className="bg-white shadow-md sticky top-0 z-40">
            <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                <div className="flex items-center space-x-2 cursor-pointer" onClick={() => setView('home')}>
                    <LeafIcon className="w-8 h-8 text-green-600" />
                    <h1 className="text-xl font-bold text-green-700">Plant Disease Detection</h1>
                </div>
                <nav className="hidden md:flex items-center space-x-6">
                    {navItems.map((item) => (
                        <button
                            key={item.view}
                            onClick={() => setView(item.view)}
                            className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                                currentView === item.view
                                    ? 'bg-green-600 text-white'
                                    : 'text-gray-600 hover:bg-green-100 hover:text-green-800'
                            }`}
                        >
                            {item.label}
                        </button>
                    ))}
                </nav>
                <div className="md:hidden">
                    {/* A mobile menu button could be added here for responsiveness */}
                </div>
            </div>
        </header>
    );
};

export default Navbar;