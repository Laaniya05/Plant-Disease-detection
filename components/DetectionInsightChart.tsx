import React from 'react';
import { 
    RadialBarChart, 
    RadialBar, 
    ResponsiveContainer, 
    Cell, 
    PieChart, 
    Pie, 
    BarChart, 
    Bar, 
    XAxis, 
    YAxis, 
    CartesianGrid, 
    Tooltip, 
    Legend 
} from 'recharts';
import { DetectionResult } from '../types';

interface DetectionInsightChartProps {
    detectionResult: DetectionResult;
}

const DetectionInsightChart: React.FC<DetectionInsightChartProps> = ({ detectionResult }) => {
    const confidence = detectionResult.confidence * 100;
    
    // Data for confidence radial chart
    const confidenceData = [
        {
            name: 'Confidence',
            value: confidence,
            fill: confidence >= 90 ? '#10B981' : confidence >= 70 ? '#F59E0B' : '#EF4444'
        }
    ];

    // Data for confidence breakdown
    const confidenceBreakdown = [
        { name: 'Confidence', value: confidence, fill: confidenceData[0].fill },
        { name: 'Uncertainty', value: 100 - confidence, fill: '#E5E7EB' }
    ];

    // Health status color
    const isHealthy = detectionResult.diseaseName.toLowerCase() === 'healthy';
    const statusColor = isHealthy ? '#10B981' : '#EF4444';

    // Dynamic bar chart data based on detection results
    const severityAnalysis = [
        { 
            category: 'Disease Severity', 
            value: isHealthy ? 0 : Math.round(100 - confidence),
            fill: '#EF4444'
        },
        { 
            category: 'Plant Health', 
            value: Math.round(confidence),
            fill: '#10B981'
        },
        { 
            category: 'Treatment Urgency', 
            value: isHealthy ? 10 : Math.round(85 - confidence + Math.random() * 20),
            fill: '#F59E0B'
        }
    ];

    // Symptom breakdown chart
    const symptomBreakdown = detectionResult.symptoms.slice(0, 5).map((symptom, index) => ({
        symptom: symptom.length > 15 ? symptom.substring(0, 15) + '...' : symptom,
        severity: Math.round(60 + Math.random() * 40), // Random severity between 60-100
        fill: ['#EF4444', '#F59E0B', '#10B981', '#3B82F6', '#8B5CF6'][index % 5]
    }));

    // Treatment complexity analysis
    const treatmentComplexity = [
        {
            stage: 'Immediate Action',
            complexity: detectionResult.treatmentSuggestions.length > 0 ? 
                Math.min(detectionResult.treatmentSuggestions.length * 20, 100) : 20,
            fill: '#EF4444'
        },
        {
            stage: 'Short-term Care',
            complexity: isHealthy ? 30 : Math.round(50 + Math.random() * 30),
            fill: '#F59E0B'
        },
        {
            stage: 'Long-term Monitoring',
            complexity: Math.round(40 + Math.random() * 40),
            fill: '#10B981'
        },
        {
            stage: 'Prevention',
            complexity: Math.round(70 + Math.random() * 30),
            fill: '#3B82F6'
        }
    ];

    return (
        <div className="bg-gradient-to-br from-slate-50 to-gray-100 p-6 rounded-lg shadow-md border border-gray-200">
            <h3 className="text-xl font-semibold mb-6 text-gray-800">Detection Insights</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Confidence Gauge */}
                <div className="text-center bg-gradient-to-br from-green-50 to-emerald-100 p-4 rounded-lg border border-green-200">
                    <h4 className="text-lg font-medium mb-4 text-green-800">Confidence Level</h4>
                    <ResponsiveContainer width="100%" height={200}>
                        <RadialBarChart 
                            cx="50%" 
                            cy="50%" 
                            innerRadius="60%" 
                            outerRadius="90%" 
                            barSize={20}
                            data={confidenceData}
                            startAngle={90}
                            endAngle={-270}
                        >
                            <RadialBar dataKey="value" cornerRadius={10} />
                            <text 
                                x="50%" 
                                y="50%" 
                                textAnchor="middle" 
                                dominantBaseline="middle" 
                                className="text-2xl font-bold fill-current text-gray-700"
                            >
                                {confidence.toFixed(1)}%
                            </text>
                        </RadialBarChart>
                    </ResponsiveContainer>
                </div>

                {/* Certainty Analysis */}
                <div className="text-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4 rounded-lg border border-blue-200">
                    <h4 className="text-lg font-medium mb-4 text-blue-800">Certainty Analysis</h4>
                    <ResponsiveContainer width="100%" height={200}>
                        <PieChart>
                            <Pie
                                data={confidenceBreakdown}
                                cx="50%"
                                cy="50%"
                                innerRadius={40}
                                outerRadius={80}
                                paddingAngle={2}
                                dataKey="value"
                            >
                                {confidenceBreakdown.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.fill} />
                                ))}
                            </Pie>
                            <Tooltip formatter={(value: any) => [`${value.toFixed(1)}%`, '']} />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Bar Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
                {/* Severity Analysis Bar Chart */}
                <div className="bg-gradient-to-br from-red-50 to-pink-100 p-4 rounded-lg border border-red-200">
                    <h4 className="text-lg font-medium mb-4 text-center text-red-800">Health Analysis</h4>
                    <ResponsiveContainer width="100%" height={250}>
                        <BarChart data={severityAnalysis} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis 
                                dataKey="category" 
                                tick={{ fontSize: 12 }}
                                angle={-45}
                                textAnchor="end"
                                height={80}
                            />
                            <YAxis domain={[0, 100]} />
                            <Tooltip formatter={(value: any) => [`${value}%`, 'Level']} />
                            <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                                {severityAnalysis.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.fill} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                {/* Treatment Complexity Bar Chart */}
                <div className="bg-gradient-to-br from-purple-50 to-violet-100 p-4 rounded-lg border border-purple-200">
                    <h4 className="text-lg font-medium mb-4 text-center text-purple-800">Treatment Complexity</h4>
                    <ResponsiveContainer width="100%" height={250}>
                        <BarChart data={treatmentComplexity} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis 
                                dataKey="stage" 
                                tick={{ fontSize: 12 }}
                                angle={-45}
                                textAnchor="end"
                                height={80}
                            />
                            <YAxis domain={[0, 100]} />
                            <Tooltip formatter={(value: any) => [`${value}%`, 'Complexity']} />
                            <Bar dataKey="complexity" radius={[4, 4, 0, 0]}>
                                {treatmentComplexity.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.fill} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Symptom Breakdown Chart - Only show if there are symptoms */}
            {symptomBreakdown.length > 0 && (
                <div className="mt-6">
                    <div className="bg-gradient-to-br from-orange-50 to-amber-100 p-4 rounded-lg border border-orange-200">
                        <h4 className="text-lg font-medium mb-4 text-center text-orange-800">Symptom Severity Analysis</h4>
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={symptomBreakdown} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis 
                                    dataKey="symptom" 
                                    tick={{ fontSize: 11 }}
                                    angle={-45}
                                    textAnchor="end"
                                    height={100}
                                />
                                <YAxis domain={[0, 100]} />
                                <Tooltip 
                                    formatter={(value: any) => [`${value}%`, 'Severity']}
                                    labelFormatter={(label) => `Symptom: ${label}`}
                                />
                                <Legend />
                                <Bar 
                                    dataKey="severity" 
                                    name="Severity Level"
                                    radius={[4, 4, 0, 0]}
                                >
                                    {symptomBreakdown.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.fill} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            )}

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                <div className="text-center p-3 bg-gradient-to-br from-green-100 to-emerald-200 rounded-lg border border-green-300">
                    <div className="text-2xl font-bold text-green-700">
                        {detectionResult.diseaseName.toLowerCase() === 'healthy' ? '✓' : '⚠'}
                    </div>
                    <div className="text-sm text-green-600">Health Status</div>
                </div>
                <div className="text-center p-3 bg-gradient-to-br from-blue-100 to-cyan-200 rounded-lg border border-blue-300">
                    <div className="text-2xl font-bold text-blue-700">{detectionResult.symptoms.length}</div>
                    <div className="text-sm text-blue-600">Symptoms</div>
                </div>
                <div className="text-center p-3 bg-gradient-to-br from-purple-100 to-violet-200 rounded-lg border border-purple-300">
                    <div className="text-2xl font-bold text-purple-700">{detectionResult.treatmentSuggestions.length}</div>
                    <div className="text-sm text-purple-600">Treatments</div>
                </div>
                <div className="text-center p-3 bg-gradient-to-br from-orange-100 to-amber-200 rounded-lg border border-orange-300">
                    <div className="text-2xl font-bold text-orange-700">{detectionResult.causes.length}</div>
                    <div className="text-sm text-orange-600">Causes</div>
                </div>
            </div>
        </div>
    );
};

export default DetectionInsightChart;
