import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import jsPDF from 'jspdf';
import { XIcon } from './icons/XIcon';
import type { ImageFile, PdfSettings } from '../types';
import { Orientation } from '../types';
import { PAGE_DIMENSIONS } from '../constants';
import { loadImage, getRotatedImageData } from '../utils/imageUtils';

interface PreviewModalProps {
    isOpen: boolean;
    onClose: () => void;
    imageFiles: ImageFile[];
    settings: PdfSettings;
}

export const PreviewModal: React.FC<PreviewModalProps> = ({ isOpen, onClose, imageFiles, settings }) => {
    const [isLoading, setIsLoading] = useState(false);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!isOpen) {
            return;
        }

        document.body.style.overflow = 'hidden';
        let objectUrl: string | null = null;

        const generatePreview = async () => {
            if (imageFiles.length === 0) return;

            setIsLoading(true);
            setError(null);
            setPreviewUrl(null);

            try {
                const doc = new jsPDF({
                    orientation: settings.orientation,
                    unit: 'mm',
                    format: settings.pageSize,
                });

                const pageDimensions = PAGE_DIMENSIONS[settings.pageSize];
                const pageWidth = settings.orientation === Orientation.Portrait ? pageDimensions.width : pageDimensions.height;
                const pageHeight = settings.orientation === Orientation.Portrait ? pageDimensions.height : pageDimensions.width;
                const contentWidth = pageWidth - (settings.margin * 2);
                const contentHeight = pageHeight - (settings.margin * 2);

                for (let i = 0; i < imageFiles.length; i++) {
                    if (i > 0) doc.addPage();
                    
                    const imageFile = imageFiles[i];
                    const img = await loadImage(imageFile.previewUrl);
                    const rotatedImgData = await getRotatedImageData(img, imageFile.rotation);
                    const imgWidth = rotatedImgData.width;
                    const imgHeight = rotatedImgData.height;
                    const ratio = imgWidth / imgHeight;
                    const contentRatio = contentWidth / contentHeight;
                    let finalWidth, finalHeight;

                    switch (settings.imageFit) {
                        case 'fill':
                            finalWidth = contentWidth;
                            finalHeight = contentHeight;
                            break;
                        case 'cover':
                            if (ratio > contentRatio) {
                                finalHeight = contentHeight;
                                finalWidth = finalHeight * ratio;
                            } else {
                                finalWidth = contentWidth;
                                finalHeight = finalWidth / ratio;
                            }
                            break;
                        case 'contain':
                        default:
                            if (ratio > contentRatio) {
                                finalWidth = contentWidth;
                                finalHeight = finalWidth / ratio;
                            } else {
                                finalHeight = contentHeight;
                                finalWidth = finalHeight * ratio;
                            }
                            break;
                    }

                    const x = settings.margin + (contentWidth - finalWidth) / 2;
                    const y = settings.margin + (contentHeight - finalHeight) / 2;

                    doc.addImage(rotatedImgData.url, 'JPEG', x, y, finalWidth, finalHeight);
                }

                const blob = doc.output('blob');
                objectUrl = URL.createObjectURL(blob);
                setPreviewUrl(objectUrl);

            } catch (e) {
                console.error('Failed to generate preview:', e);
                setError('An error occurred while generating the preview.');
            } finally {
                setIsLoading(false);
            }
        };
        
        generatePreview();

        return () => {
            document.body.style.overflow = 'unset';
            if (objectUrl) {
                URL.revokeObjectURL(objectUrl);
            }
        };
    }, [isOpen, imageFiles, settings]);

    if (!isOpen) {
        return null;
    }

    return createPortal(
        <div 
            className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
        >
            <div 
                className="bg-white rounded-lg shadow-2xl w-full max-w-4xl h-full flex flex-col"
                onClick={(e) => e.stopPropagation()}
            >
                <header className="flex items-center justify-between p-4 border-b">
                    <h2 className="text-xl font-semibold text-slate-800">PDF Preview</h2>
                    <button 
                        onClick={onClose} 
                        className="p-1 rounded-full text-slate-500 hover:bg-slate-100"
                        aria-label="Close preview"
                    >
                        <XIcon className="w-6 h-6" />
                    </button>
                </header>
                <div className="flex-grow p-4 bg-slate-200/50 flex items-center justify-center">
                    {isLoading && (
                        <div className="flex flex-col items-center gap-2 text-slate-600">
                             <svg className="animate-spin h-8 w-8 text-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            <span>Generating Preview...</span>
                        </div>
                    )}
                    {error && <p className="text-red-500">{error}</p>}
                    {previewUrl && !isLoading && (
                        <iframe
                            src={previewUrl}
                            className="w-full h-full border rounded-md"
                            title="PDF Preview"
                        />
                    )}
                </div>
            </div>
        </div>,
        document.body
    );
};