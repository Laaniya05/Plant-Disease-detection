import React, { useState } from 'react';

interface AuthPageProps {
    onLogin: () => void;
}

const AuthPage: React.FC<AuthPageProps> = ({ onLogin }) => {
    const [isLoginView, setIsLoginView] = useState(true);

    const toggleView = (e: React.MouseEvent) => {
        e.preventDefault();
        setIsLoginView(!isLoginView);
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center p-4">
             <div className="max-w-md w-full bg-white p-8 rounded-lg shadow-lg animate-fade-in-up">
                <h1 className="text-2xl font-bold text-center mb-6">{isLoginView ? 'Sign In' : 'Create an Account'}</h1>
                <form onSubmit={(e) => { e.preventDefault(); onLogin(); }}>
                    {!isLoginView && (
                         <div className="mb-4">
                            <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
                            <input type="text" id="name" name="name" required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500" />
                        </div>
                    )}
                    <div className="mb-4">
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
                        <input type="email" id="email" name="email" required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500" />
                    </div>
                    <div className="mb-6">
                        <label htmlFor="password"
                               className="block text-sm font-medium text-gray-700">Password</label>
                        <input type="password" id="password" name="password" required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500" />
                    </div>
                    <button type="submit" className="w-full bg-green-600 text-white font-bold py-2 px-4 rounded-md hover:bg-green-700 transition-colors">
                        {isLoginView ? 'Sign In' : 'Sign Up'}
                    </button>
                    <p className="text-center text-sm text-gray-600 mt-4">
                        {isLoginView ? "Don't have an account?" : "Already have an account?"}
                        <a href="#" onClick={toggleView} className="font-medium text-green-600 hover:text-green-500 ml-1">
                            {isLoginView ? 'Sign up' : 'Sign in'}
                        </a>
                    </p>
                </form>
            </div>
        </div>
    );
};

export default AuthPage;