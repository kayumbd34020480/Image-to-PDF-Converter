import { useState, useCallback } from 'react';
import jsPDF from 'jspdf';
import type { ImageFile, PdfSettings } from '../types';
import { Orientation } from '../types';
import { PAGE_DIMENSIONS } from '../constants';
import { loadImage, getRotatedImageData } from '../utils/imageUtils';

export const usePdfGenerator = () => {
    const [isGenerating, setIsGenerating] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const generatePdf = useCallback(async (imageFiles: ImageFile[], settings: PdfSettings) => {
        if (imageFiles.length === 0) {
            setError('No images to convert.');
            return;
        }

        setIsGenerating(true);
        setError(null);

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
                if (i > 0) {
                    doc.addPage();
                }

                const imageFile = imageFiles[i];
                const img = await loadImage(imageFile.previewUrl);
                
                const rotatedImgData = await getRotatedImageData(img, imageFile.rotation);
                const imgWidth = rotatedImgData.width;
                const imgHeight = rotatedImgData.height;

                const ratio = imgWidth / imgHeight;
                const contentRatio = contentWidth / contentHeight;
                
                let finalWidth, finalHeight, x, y;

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

                x = settings.margin + (contentWidth - finalWidth) / 2;
                y = settings.margin + (contentHeight - finalHeight) / 2;

                doc.addImage(rotatedImgData.url, 'JPEG', x, y, finalWidth, finalHeight);
            }

            doc.save(settings.fileName.endsWith('.pdf') ? settings.fileName : `${settings.fileName}.pdf`);

        } catch (e) {
            console.error('Failed to generate PDF:', e);
            setError('An unexpected error occurred while generating the PDF.');
        } finally {
            setIsGenerating(false);
        }
    }, []);

    return { generatePdf, isGenerating, error };
};