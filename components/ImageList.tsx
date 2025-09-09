
import React from 'react';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { ImageCard } from './ImageCard';
import type { ImageFile } from '../types';

interface ImageListProps {
    imageFiles: ImageFile[];
    onDelete: (id: string) => void;
    onRotate: (id: string) => void;
}

export const ImageList: React.FC<ImageListProps> = ({ imageFiles, onDelete, onRotate }) => {
    return (
        <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200">
             <h2 className="text-lg font-semibold text-slate-700 mb-4">Uploaded Images ({imageFiles.length})</h2>
            <SortableContext items={imageFiles.map(img => img.id)} strategy={verticalListSortingStrategy}>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                    {imageFiles.map((imageFile, index) => (
                        <ImageCard 
                            key={imageFile.id} 
                            imageFile={imageFile} 
                            onDelete={onDelete} 
                            onRotate={onRotate}
                            index={index}
                        />
                    ))}
                </div>
            </SortableContext>
        </div>
    );
};
