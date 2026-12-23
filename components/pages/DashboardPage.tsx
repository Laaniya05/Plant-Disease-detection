import React, { useState } from 'react';
import { DetectionResult } from '../../types';
import { ReportIcon } from '../icons/ReportIcon';
import { DeleteIcon } from '../icons/DeleteIcon';
import Charts from '../Charts';

interface DashboardPageProps {
    detectionResults: DetectionResult[];
    onViewReport: (result: DetectionResult) => void;
    onDeleteResult: (id: string) => void;
}

const DashboardPage: React.FC<DashboardPageProps> = ({ detectionResults, onViewReport, onDeleteResult }) => {
    const [showCharts, setShowCharts] = useState(true);
    const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
    const [newItemAnimation, setNewItemAnimation] = useState<string | null>(null);

    // Animate new items when detection results change
    React.useEffect(() => {
        if (detectionResults.length > 0) {
            const latestId = detectionResults[0].id;
            setNewItemAnimation(latestId);
            const timer = setTimeout(() => setNewItemAnimation(null), 2000);
            return () => clearTimeout(timer);
        }
    }, [detectionResults.length]);

    const handleDeleteClick = (id: string) => {
        setDeleteConfirm(id);
    };

    const confirmDelete = (id: string) => {
        onDeleteResult(id);
        setDeleteConfirm(null);
    };

    const cancelDelete = () => {
        setDeleteConfirm(null);
    };

    return (
        <div className="max-w-6xl mx-auto">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">Detection History</h1>
                {detectionResults.length > 0 && (
                    <button
                        onClick={() => setShowCharts(!showCharts)}
                        className="bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white px-6 py-2 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
                    >
                        {showCharts ? 'Hide Charts' : 'Show Charts'}
                    </button>
                )}
            </div>

            {detectionResults.length > 0 && showCharts && (
                <div className="mb-8">
                    <Charts detectionResults={detectionResults} />
                </div>
            )}

            {detectionResults.length === 0 ? (
                <div className="text-center bg-white p-12 rounded-lg shadow-md">
                    <ReportIcon className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                    <h2 className="text-xl font-semibold text-gray-700">No detections yet.</h2>
                    <p className="text-gray-500 mt-2">Start by analyzing a plant image on the 'Detect Disease' page.</p>
                </div>
            ) : (
                <div className="bg-white rounded-lg shadow-md overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Image</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Disease</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Confidence</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {detectionResults.map((result) => (
                                    <tr 
                                        key={result.id}
                                        className={`transition-all duration-500 ${
                                            newItemAnimation === result.id 
                                                ? 'bg-green-50 border-l-4 border-green-500 animate-pulse' 
                                                : 'hover:bg-gray-50'
                                        }`}
                                    >
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <img className="h-12 w-12 rounded-md object-cover" src={result.imagePreviewUrl} alt="Plant" />
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm font-medium text-gray-900">{result.diseaseName}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${result.diseaseName.toLowerCase() === 'healthy' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                                                {(result.confidence * 100).toFixed(1)}%
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                            {new Date(result.timestamp).toLocaleString()}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            <div className="flex space-x-2 justify-end">
                                                <button 
                                                    onClick={() => onViewReport(result)} 
                                                    className="text-green-600 hover:text-green-900 bg-green-50 hover:bg-green-100 px-3 py-1 rounded-md transition-colors"
                                                >
                                                    View Report
                                                </button>
                                                {deleteConfirm === result.id ? (
                                                    <div className="flex space-x-1">
                                                        <button 
                                                            onClick={() => confirmDelete(result.id)}
                                                            className="text-red-600 hover:text-red-900 bg-red-50 hover:bg-red-100 px-2 py-1 rounded-md text-xs transition-colors"
                                                        >
                                                            Confirm
                                                        </button>
                                                        <button 
                                                            onClick={cancelDelete}
                                                            className="text-gray-600 hover:text-gray-900 bg-gray-50 hover:bg-gray-100 px-2 py-1 rounded-md text-xs transition-colors"
                                                        >
                                                            Cancel
                                                        </button>
                                                    </div>
                                                ) : (
                                                    <button 
                                                        onClick={() => handleDeleteClick(result.id)}
                                                        className="text-red-600 hover:text-red-900 bg-red-50 hover:bg-red-100 px-3 py-1 rounded-md transition-colors flex items-center space-x-1"
                                                    >
                                                        <DeleteIcon className="w-4 h-4" />
                                                        <span>Delete</span>
                                                    </button>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
};

export default DashboardPage;