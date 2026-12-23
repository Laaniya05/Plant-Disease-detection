import React from 'react';
import { WhatsappIcon } from '../icons/WhatsappIcon';

const ContactPage: React.FC = () => {
    
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        alert('Thank you for your message! We will get back to you shortly.');
        e.currentTarget.reset();
    };

    return (
        <div className="max-w-3xl mx-auto">
            <h1 className="text-3xl font-bold text-center mb-8">Contact Us</h1>
            <div className="bg-white p-8 rounded-lg shadow-lg grid md:grid-cols-2 gap-8">
                <div>
                    <h2 className="text-xl font-semibold mb-4">Get in Touch</h2>
                    <p className="text-gray-600 mb-4">Have questions, feedback, or partnership inquiries? We'd love to hear from you.</p>
                    <div className="space-y-2">
                         <p className="text-gray-700"><strong>Email:</strong> <a href="mailto:support@agridetect.com" className="text-green-600">support@agridetect.com</a></p>
                        <p className="text-gray-700"><strong>Phone:</strong> <a href="tel:+916362707095" className="text-green-600">+91 6362707095</a></p>
                    </div>
                    <div className="mt-6">
                        <a href="https://wa.me/916362707095" target="_blank" rel="noopener noreferrer" className="inline-flex items-center space-x-2 text-green-600 hover:text-green-800 font-semibold">
                           <WhatsappIcon className="w-6 h-6" />
                           <span>Chat on WhatsApp</span>
                        </a>
                    </div>
                </div>
                <div>
                    <form onSubmit={handleSubmit}>
                        <div className="mb-4">
                            <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
                            <input type="text" id="name" name="name" required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500"/>
                        </div>
                        <div className="mb-4">
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
                            <input type="email" id="email" name="email" required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500"/>
                        </div>
                         <div className="mb-4">
                            <label htmlFor="message" className="block text-sm font-medium text-gray-700">Message</label>
                            <textarea id="message" name="message" rows={4} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500"></textarea>
                        </div>
                        <button type="submit" className="w-full bg-green-600 text-white font-bold py-2 px-4 rounded-md hover:bg-green-700">
                            Send Message
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ContactPage;