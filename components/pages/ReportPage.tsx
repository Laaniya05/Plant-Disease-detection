import React, { useRef } from 'react';
import { DetectionResult } from '../../types';
import { PrintIcon } from '../icons/PrintIcon';
import { DownloadIcon } from '../icons/DownloadIcon';
import DetectionInsightChart from '../DetectionInsightChart';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

interface ReportPageProps {
    detectionResult: DetectionResult;
}

const ReportPage: React.FC<ReportPageProps> = ({ detectionResult }) => {
    const reportRef = useRef<HTMLDivElement>(null);
    
    const {
        imagePreviewUrl,
        diseaseName,
        confidence,
        description,
        symptoms,
        causes,
        treatmentSuggestions,
        growthSuggestions
    } = detectionResult;

    const handlePrint = () => {
        window.print();
    };

    const handleDownloadPDF = async () => {
        if (!reportRef.current) return;

        try {
            // Create a clone of the element to modify for PDF
            const element = reportRef.current;
            const canvas = await html2canvas(element, {
                scale: 2,
                useCORS: true,
                allowTaint: true,
                backgroundColor: '#ffffff',
                width: element.scrollWidth,
                height: element.scrollHeight,
            });

            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF({
                orientation: 'portrait',
                unit: 'mm',
                format: 'a4',
            });

            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = pdf.internal.pageSize.getHeight();
            const imgWidth = canvas.width;
            const imgHeight = canvas.height;
            const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
            const imgX = (pdfWidth - imgWidth * ratio) / 2;
            const imgY = 0;

            pdf.addImage(imgData, 'PNG', imgX, imgY, imgWidth * ratio, imgHeight * ratio);
            
            // Generate filename with disease name and timestamp
            const timestamp = new Date().toISOString().slice(0, 19).replace(/:/g, '-');
            const filename = `Plant_Detection_Report_${diseaseName.replace(/\s+/g, '_')}_${timestamp}.pdf`;
            
            pdf.save(filename);
        } catch (error) {
            console.error('Error generating PDF:', error);
            alert('Error generating PDF. Please try again.');
        }
    };

    return (
        <div className="max-w-5xl mx-auto bg-gradient-to-br from-white to-gray-50 p-8 rounded-lg shadow-lg printable-area border border-gray-200" ref={reportRef}>
            <div className="flex justify-between items-start mb-6">
                <h1 className="text-4xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">Detection Report</h1>
                 <div className="flex space-x-2 print-hidden">
                    <button onClick={handlePrint} className="p-2 text-gray-600 hover:bg-gray-100 rounded-full" title="Print Report">
                        <PrintIcon className="w-6 h-6" />
                    </button>
                    <button 
                        onClick={handleDownloadPDF} 
                        className="p-2 text-gray-600 hover:bg-gray-100 rounded-full" 
                        title="Download PDF"
                    >
                        <DownloadIcon className="w-6 h-6" />
                    </button>
                 </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                <div className="md:col-span-1">
                    <img src={imagePreviewUrl} alt="Analyzed plant" className="rounded-lg shadow-md w-full" />
                </div>
                <div className="md:col-span-2">
                    <h2 className="text-3xl font-semibold mb-2">{diseaseName}</h2>
                    <p className="text-lg text-gray-600 mb-4">Confidence: <span className="font-bold">{(confidence * 100).toFixed(1)}%</span></p>
                    <p className="text-gray-700 leading-relaxed">{description}</p>
                </div>
            </div>

            {/* Add Detection Insights Chart */}
            <div className="mb-8">
                <DetectionInsightChart detectionResult={detectionResult} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-gray-50 p-6 rounded-lg">
                    <h3 className="text-xl font-semibold mb-4 text-gray-800">Symptoms</h3>
                    <ul className="list-disc list-inside space-y-2 text-gray-700">
                        {symptoms.map((symptom, index) => <li key={index}>{symptom}</li>)}
                    </ul>
                </div>
                <div className="bg-gray-50 p-6 rounded-lg">
                    <h3 className="text-xl font-semibold mb-4 text-gray-800">Possible Causes</h3>
                    <ul className="list-disc list-inside space-y-2 text-gray-700">
                        {causes.map((cause, index) => <li key={index}>{cause}</li>)}
                    </ul>
                </div>
            </div>
            
            <div className="mt-8">
                <h3 className="text-2xl font-semibold mb-4 text-gray-800">Treatment Plan</h3>
                <div className="space-y-4">
                    {treatmentSuggestions.map((suggestion) => (
                        <div key={suggestion.step} className="flex items-start">
                            <div className="flex-shrink-0 w-10 h-10 bg-green-600 text-white rounded-full flex items-center justify-center font-bold text-lg">
                                {suggestion.step}
                            </div>
                            <div className="ml-4 pt-1">
                                <p className="text-gray-700">{suggestion.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="mt-8 bg-green-50 border-l-4 border-green-500 p-6 rounded-r-lg">
                 <h3 className="text-2xl font-semibold mb-4 text-green-800">Proactive Growth Suggestions</h3>
                <div className="space-y-4">
                    {growthSuggestions.map((suggestion, index) => (
                        <div key={index}>
                            <h4 className="font-bold text-lg text-gray-800">{suggestion.title}</h4>
                            <p className="text-gray-700">{suggestion.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ReportPage;