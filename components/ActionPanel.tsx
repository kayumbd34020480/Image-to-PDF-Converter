import React from 'react';
import { Spinner } from './Spinner';
import { EyeIcon } from './icons/EyeIcon';

interface ActionPanelProps {
    onGeneratePdf: () => void;
    onClearAll: () => void;
    onOpenPreview: () => void;
    isGenerating: boolean;
    hasImages: boolean;
}

export const ActionPanel: React.FC<ActionPanelProps> = ({ onGeneratePdf, onClearAll, onOpenPreview, isGenerating, hasImages }) => {
    return (
        <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200 space-y-4">
            <button
                onClick={onGeneratePdf}
                disabled={!hasImages || isGenerating}
                className="w-full flex items-center justify-center px-4 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-primary hover:bg-primary-hover focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary disabled:bg-slate-400 disabled:cursor-not-allowed transition-colors"
            >
                {isGenerating ? (
                    <>
                        <Spinner />
                        Generating PDF...
                    </>
                ) : (
                    'Generate PDF'
                )}
            </button>
            <button
                onClick={onOpenPreview}
                disabled={!hasImages || isGenerating}
                className="w-full flex items-center justify-center px-4 py-2 border border-slate-300 text-sm font-medium rounded-md text-slate-700 bg-white hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
                <EyeIcon className="-ml-1 mr-2 h-5 w-5" />
                Preview PDF
            </button>
            <button
                onClick={onClearAll}
                disabled={!hasImages || isGenerating}
                className="w-full flex items-center justify-center px-4 py-2 border border-slate-300 text-sm font-medium rounded-md text-slate-700 bg-white hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
                Clear All
            </button>
        </div>
    );
};