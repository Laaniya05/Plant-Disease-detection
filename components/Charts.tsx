import React from 'react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    PieChart,
    Pie,
    Cell,
    LineChart,
    Line,
    ResponsiveContainer,
    RadialBarChart,
    RadialBar
} from 'recharts';
import { DetectionResult } from '../types';

interface ChartsProps {
    detectionResults: DetectionResult[];
}

const Charts: React.FC<ChartsProps> = ({ detectionResults }) => {
    // Use a key based on the latest detection to force re-render when data changes
    const latestDetection = detectionResults[0];
    const chartKey = `charts-${detectionResults.length}-${latestDetection?.id || 'empty'}`;
    
    // Process data for disease distribution pie chart
    const diseaseData = detectionResults.reduce((acc: any[], result) => {
        const existing = acc.find(item => item.name === result.diseaseName);
        if (existing) {
            existing.value += 1;
        } else {
            acc.push({ name: result.diseaseName, value: 1 });
        }
        return acc;
    }, []);

    // Process data for confidence trends over time
    const confidenceData = detectionResults
        .slice()
        .reverse()
        .map((result, index) => ({
            detection: `${index + 1}`,
            confidence: (result.confidence * 100).toFixed(1),
            date: new Date(result.timestamp).toLocaleDateString(),
            disease: result.diseaseName
        }));

    // Process data for confidence levels distribution
    const confidenceRanges = [
        { range: '90-100%', count: 0, color: '#10B981' },
        { range: '80-89%', count: 0, color: '#F59E0B' },
        { range: '70-79%', count: 0, color: '#EF4444' },
        { range: '60-69%', count: 0, color: '#8B5CF6' },
        { range: '<60%', count: 0, color: '#6B7280' }
    ];

    detectionResults.forEach(result => {
        const confidence = result.confidence * 100;
        if (confidence >= 90) confidenceRanges[0].count++;
        else if (confidence >= 80) confidenceRanges[1].count++;
        else if (confidence >= 70) confidenceRanges[2].count++;
        else if (confidence >= 60) confidenceRanges[3].count++;
        else confidenceRanges[4].count++;
    });

    // Colors for pie chart
    const COLORS = ['#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#06B6D4', '#84CC16', '#F97316'];

    if (detectionResults.length === 0) {
        return (
            <div className="bg-white p-8 rounded-lg shadow-md text-center">
                <h3 className="text-xl font-semibold text-gray-700 mb-2">No Data Available</h3>
                <p className="text-gray-500">Upload and analyze some plant images to see charts and insights.</p>
            </div>
        );
    }

    return (
        <div className="space-y-8 transition-all duration-500 ease-in-out" key={chartKey}>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Detection Analytics</h2>
            
            {/* Disease Distribution */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-100 p-6 rounded-lg shadow-md transform transition-all duration-300 hover:shadow-lg border border-green-200">
                <h3 className="text-xl font-semibold mb-4 text-green-800">Disease Distribution</h3>
                <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                        <Pie
                            data={diseaseData}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                            outerRadius={80}
                            fill="#8884d8"
                            dataKey="value"
                        >
                            {diseaseData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip />
                    </PieChart>
                </ResponsiveContainer>
            </div>

            {/* Confidence Trends */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-100 p-6 rounded-lg shadow-md transform transition-all duration-300 hover:shadow-lg border border-blue-200">
                <h3 className="text-xl font-semibold mb-4 text-blue-800">Detection Confidence Trends</h3>
                <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={confidenceData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="detection" />
                        <YAxis domain={[0, 100]} />
                        <Tooltip 
                            formatter={(value: any, name: any, props: any) => [
                                `${value}%`, 
                                'Confidence',
                                `Disease: ${props.payload.disease}`
                            ]}
                            labelFormatter={(label) => `Detection #${label}`}
                        />
                        <Legend />
                        <Line 
                            type="monotone" 
                            dataKey="confidence" 
                            stroke="#10B981" 
                            strokeWidth={3}
                            dot={{ fill: '#10B981', strokeWidth: 2, r: 6 }}
                            activeDot={{ r: 8 }}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>

            {/* Confidence Distribution */}
            <div className="bg-gradient-to-br from-purple-50 to-violet-100 p-6 rounded-lg shadow-md transform transition-all duration-300 hover:shadow-lg border border-purple-200">
                <h3 className="text-xl font-semibold mb-4 text-purple-800">Confidence Level Distribution</h3>
                <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={confidenceRanges}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="range" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="count" fill="#10B981">
                            {confidenceRanges.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>

            {/* Summary Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-gradient-to-br from-green-100 to-emerald-200 p-6 rounded-lg shadow-md text-center transform transition-all duration-300 hover:shadow-lg hover:scale-105 border border-green-300">
                    <div className="text-3xl font-bold text-green-700">{detectionResults.length}</div>
                    <div className="text-green-600">Total Detections</div>
                </div>
                <div className="bg-gradient-to-br from-blue-100 to-cyan-200 p-6 rounded-lg shadow-md text-center transform transition-all duration-300 hover:shadow-lg hover:scale-105 border border-blue-300">
                    <div className="text-3xl font-bold text-blue-700">
                        {((detectionResults.reduce((sum, r) => sum + r.confidence, 0) / detectionResults.length) * 100).toFixed(1)}%
                    </div>
                    <div className="text-blue-600">Average Confidence</div>
                </div>
                <div className="bg-gradient-to-br from-yellow-100 to-amber-200 p-6 rounded-lg shadow-md text-center transform transition-all duration-300 hover:shadow-lg hover:scale-105 border border-yellow-300">
                    <div className="text-3xl font-bold text-yellow-700">
                        {diseaseData.length}
                    </div>
                    <div className="text-yellow-600">Unique Diseases</div>
                </div>
                <div className="bg-gradient-to-br from-purple-100 to-violet-200 p-6 rounded-lg shadow-md text-center transform transition-all duration-300 hover:shadow-lg hover:scale-105 border border-purple-300">
                    <div className="text-3xl font-bold text-purple-700">
                        {detectionResults.filter(r => r.diseaseName.toLowerCase() === 'healthy').length}
                    </div>
                    <div className="text-purple-600">Healthy Plants</div>
                </div>
            </div>
        </div>
    );
};

export default Charts;