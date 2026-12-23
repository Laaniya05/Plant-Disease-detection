import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { DetectionResult } from '../../types';
import { detectDisease } from '../../services/geminiService';
import { UploadIcon } from '../icons/UploadIcon';

interface DetectionPageProps {
    onDetectionComplete: (result: DetectionResult) => void;
}

const DetectionPage: React.FC<DetectionPageProps> = ({ onDetectionComplete }) => {
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const onDrop = useCallback((acceptedFiles: File[]) => {
        if (acceptedFiles && acceptedFiles.length > 0) {
            const file = acceptedFiles[0];
            setImageFile(file);
            setImagePreview(URL.createObjectURL(file));
            setError(null);
        }
    }, []);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: { 'image/*': ['.jpeg', '.jpg', '.png'] },
        multiple: false,
    });

    const handleDetect = async () => {
        if (!imageFile || !imagePreview) return;
        setIsLoading(true);
        setError(null);
        try {
            const result = await detectDisease(imageFile, imagePreview);
            onDetectionComplete(result);
        } catch (err: any) {
            setError(err.message || 'An unexpected error occurred.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleRemoveImage = () => {
        setImageFile(null);
        if (imagePreview) {
            URL.revokeObjectURL(imagePreview);
            setImagePreview(null);
        }
    };

    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold text-center mb-8">Detect Plant Disease</h1>
            <div className="bg-white p-8 rounded-lg shadow-lg">
                {!imagePreview ? (
                    <div
                        {...getRootProps()}
                        className={`border-4 border-dashed rounded-lg p-12 text-center cursor-pointer transition-colors ${
                            isDragActive ? 'border-green-500 bg-green-50' : 'border-gray-300 hover:border-green-400'
                        }`}
                    >
                        <input {...getInputProps()} />
                        <UploadIcon className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                        <p className="text-lg font-semibold text-gray-700">Drag & drop an image here, or click to select</p>
                        <p className="text-sm text-gray-500 mt-2">PNG, JPG, JPEG supported</p>
                    </div>
                ) : (
                    <div className="text-center">
                        <img src={imagePreview} alt="Plant preview" className="max-h-80 mx-auto rounded-lg shadow-md" />
                        <div className="mt-6 space-x-4">
                            <button
                                onClick={handleDetect}
                                className="bg-green-600 text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-green-700 disabled:bg-gray-400"
                                disabled={isLoading}
                            >
                                {isLoading ? 'Analyzing...' : 'Analyze Image'}
                            </button>
                             <button
                                onClick={handleRemoveImage}
                                className="bg-red-500 text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-red-600"
                                disabled={isLoading}
                            >
                                Remove Image
                            </button>
                        </div>
                    </div>
                )}
                {isLoading && (
                     <div className="mt-6 text-center">
                        <div role="status" className="inline-flex items-center">
                           <svg aria-hidden="true" className="w-8 h-8 mr-2 text-gray-200 animate-spin fill-green-600" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor"/>
                                <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill"/>
                            </svg>
                            <span className="text-lg text-gray-600">Analyzing your plant... this may take a moment.</span>
                        </div>
                    </div>
                )}
                {error && <div className="mt-6 text-center text-red-600 bg-red-100 p-4 rounded-lg">{error}</div>}
            </div>
        </div>
    );
};

export default DetectionPage;