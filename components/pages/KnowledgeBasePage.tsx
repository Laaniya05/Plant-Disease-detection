import React, { useState } from 'react';
import { KnowledgeItem } from '../../types';

// In a real application, this data would likely come from a CMS or database.
const mockKnowledgeData: KnowledgeItem[] = [
    {
        id: '1', name: 'Powdery Mildew', type: 'Disease',
        description: 'A fungal disease that affects a wide range of plants, characterized by white powdery spots on leaves and stems. It thrives in high humidity and moderate temperatures.',
        prevention: ['Ensure good air circulation by properly spacing plants.', 'Avoid overhead watering, especially late in the day.', 'Plant resistant varieties when available.', 'Prune or stake plants to improve air flow.'],
        treatment: ['Apply fungicides like potassium bicarbonate, neem oil, or sulfur-based sprays.', 'Remove and destroy affected plant parts to prevent spread.', 'Increase air circulation around the plants.'],
        imageUrl: 'https://via.placeholder.com/150/92c952'
    },
    {
        id: '2', name: 'Aphids', type: 'Pest',
        description: 'Small sap-sucking insects that can cause distorted growth, yellowing leaves, and transmit plant viruses. They often cluster on new growth and the undersides of leaves.',
        prevention: ['Introduce natural predators like ladybugs, lacewings, and hoverflies.', 'Use reflective mulches to deter them.', 'Inspect plants regularly, especially new growth.'],
        treatment: ['Spray with insecticidal soap or neem oil.', 'Use a strong jet of water to dislodge them from plants.', 'Encourage beneficial insects that prey on aphids.'],
        imageUrl: 'https://via.placeholder.com/150/771796'
    },
    {
        id: '3', name: 'Soil pH Management', type: 'General Care',
        description: 'Maintaining the correct soil pH is crucial for nutrient availability. Most plants prefer a slightly acidic to neutral pH (6.0-7.0).',
        prevention: ['Test your soil pH annually using a soil test kit.', 'Incorporate compost and organic matter to buffer soil pH.'],
        treatment: ['Add ground agricultural limestone to raise pH (make it more alkaline).', 'Add elemental sulfur, aluminum sulfate, or organic matter like pine needles to lower pH (make it more acidic).'],
        imageUrl: 'https://via.placeholder.com/150/24a334'
    },
     {
        id: '4', name: 'Black Spot', type: 'Disease',
        description: 'A common fungal disease on roses, causing black spots with fringed edges on leaves, which then turn yellow and drop off.',
        prevention: ['Keep leaves dry by watering the soil, not the plant.', 'Clean up and destroy fallen leaves and debris.', 'Provide good air circulation by pruning.', 'Plant resistant varieties of roses.'],
        treatment: ['Use a fungicide specifically for black spot, such as one containing chlorothalonil or myclobutanil.', 'Prune affected canes during the dormant season.'],
        imageUrl: 'https://via.placeholder.com/150/d32776'
    },
];

const KnowledgeBasePage: React.FC = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedItem, setSelectedItem] = useState<KnowledgeItem | null>(null);

    const filteredData = mockKnowledgeData.filter(item =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (selectedItem) {
        return (
             <div className="max-w-4xl mx-auto">
                <button onClick={() => setSelectedItem(null)} className="mb-4 text-green-600 hover:text-green-800 font-semibold">&larr; Back to Knowledge Base</button>
                <div className="bg-white p-8 rounded-lg shadow-lg">
                    <h1 className="text-3xl font-bold mb-4">{selectedItem.name} <span className="text-base font-normal text-gray-500 bg-gray-100 px-2 py-1 rounded-full">{selectedItem.type}</span></h1>
                    <p className="text-gray-700 mb-6">{selectedItem.description}</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <h2 className="text-xl font-semibold mb-3">Prevention</h2>
                             <ul className="list-disc list-inside space-y-2 text-gray-700">
                                {selectedItem.prevention.map((p, i) => <li key={i}>{p}</li>)}
                            </ul>
                        </div>
                         <div>
                            <h2 className="text-xl font-semibold mb-3">Treatment / Management</h2>
                             <ul className="list-disc list-inside space-y-2 text-gray-700">
                                {selectedItem.treatment.map((t, i) => <li key={i}>{t}</li>)}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="max-w-6xl mx-auto">
            <h1 className="text-3xl font-bold mb-4 text-center">Knowledge Base</h1>
            <p className="text-center text-gray-600 mb-8">Browse articles on common plant diseases, pests, and general care topics.</p>
            <div className="mb-8">
                <input
                    type="text"
                    placeholder="Search for a disease, pest, or topic..."
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                    className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none"
                />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredData.map(item => (
                    <div key={item.id} className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer hover:shadow-xl transition-shadow flex flex-col" onClick={() => setSelectedItem(item)}>
                        <div className="p-6 flex-grow">
                            <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded-full">{item.type}</span>
                            <h2 className="text-xl font-bold mt-2 mb-2">{item.name}</h2>
                            <p className="text-gray-600 text-sm line-clamp-3">{item.description}</p>
                        </div>
                        <div className="p-6 bg-gray-50 text-right text-green-600 font-semibold">
                            Read More &rarr;
                        </div>
                    </div>
                ))}
                 {filteredData.length === 0 && (
                    <p className="text-gray-500 md:col-span-3 text-center">No results found for "{searchTerm}".</p>
                )}
            </div>
        </div>
    );
};

export default KnowledgeBasePage;