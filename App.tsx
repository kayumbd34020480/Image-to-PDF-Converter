import React, { useState, useCallback } from 'react';
import { DndContext, closestCenter, PointerSensor, useSensor, useSensors, DragEndEvent } from '@dnd-kit/core';
import { arrayMove } from '@dnd-kit/sortable';
import { Header } from './components/Header';
import { FileUpload } from './components/FileUpload';
import { ImageList } from './components/ImageList';
import { SettingsPanel } from './components/SettingsPanel';
import { ActionPanel } from './components/ActionPanel';
import { PreviewModal } from './components/PreviewModal';
import { usePdfGenerator } from './hooks/usePdfGenerator';
import type { ImageFile, PdfSettings } from './types';
import { DEFAULT_PDF_SETTINGS } from './constants';

const App: React.FC = () => {
    const [imageFiles, setImageFiles] = useState<ImageFile[]>([]);
    const [pdfSettings, setPdfSettings] = useState<PdfSettings>(DEFAULT_PDF_SETTINGS);
    const [isPreviewing, setIsPreviewing] = useState(false);
    const { generatePdf, isGenerating } = usePdfGenerator();

    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: {
                distance: 8,
            },
        })
    );

    const handleFilesAdded = useCallback((files: File[]) => {
        const newImageFiles: ImageFile[] = files.map(file => ({
            id: `${file.name}-${Date.now()}-${Math.random()}`,
            file,
            previewUrl: URL.createObjectURL(file),
            rotation: 0,
        }));
        setImageFiles(prev => [...prev, ...newImageFiles]);
    }, []);

    const handleDragEnd = useCallback((event: DragEndEvent) => {
        const { active, over } = event;
        if (over && active.id !== over.id) {
            setImageFiles((items) => {
                const oldIndex = items.findIndex(item => item.id === active.id);
                const newIndex = items.findIndex(item => item.id === over.id);
                return arrayMove(items, oldIndex, newIndex);
            });
        }
    }, []);

    const handleDelete = useCallback((id: string) => {
        setImageFiles(prev => {
            const imageToDelete = prev.find(img => img.id === id);
            if(imageToDelete) {
                URL.revokeObjectURL(imageToDelete.previewUrl);
            }
            return prev.filter(img => img.id !== id);
        });
    }, []);

    const handleRotate = useCallback((id: string) => {
        setImageFiles(prev => prev.map(img => 
            img.id === id ? { ...img, rotation: (img.rotation + 90) % 360 } : img
        ));
    }, []);

    const handleClearAll = useCallback(() => {
        imageFiles.forEach(img => URL.revokeObjectURL(img.previewUrl));
        setImageFiles([]);
    }, [imageFiles]);
    
    const handleGeneratePdf = useCallback(async () => {
        await generatePdf(imageFiles, pdfSettings);
    }, [imageFiles, pdfSettings, generatePdf]);

    const handleOpenPreview = useCallback(() => setIsPreviewing(true), []);
    const handleClosePreview = useCallback(() => setIsPreviewing(false), []);

    return (
        <div className="min-h-screen bg-slate-100/50 text-slate-800">
            <Header />
            <main className="container mx-auto p-4 md:p-6 lg:p-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-6">
                        <FileUpload onFilesAdded={handleFilesAdded} />
                        {imageFiles.length > 0 && (
                            <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
                                <ImageList
                                    imageFiles={imageFiles}
                                    onDelete={handleDelete}
                                    onRotate={handleRotate}
                                />
                            </DndContext>
                        )}
                    </div>
                    <div className="lg:col-span-1 space-y-6">
                        <SettingsPanel 
                           settings={pdfSettings} 
                           onSettingsChange={setPdfSettings} 
                           isDisabled={imageFiles.length === 0}
                        />
                         <ActionPanel 
                            onGeneratePdf={handleGeneratePdf}
                            onClearAll={handleClearAll}
                            onOpenPreview={handleOpenPreview}
                            isGenerating={isGenerating}
                            hasImages={imageFiles.length > 0}
                        />
                    </div>
                </div>
            </main>
            <PreviewModal
                isOpen={isPreviewing}
                onClose={handleClosePreview}
                imageFiles={imageFiles}
                settings={pdfSettings}
            />
        </div>
    );
};

export default App;