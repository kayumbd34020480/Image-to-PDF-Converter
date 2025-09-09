
import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import type { ImageFile } from '../types';
import { TrashIcon } from './icons/TrashIcon';
import { ArrowCounterClockwiseIcon } from './icons/ArrowCounterClockwiseIcon';

interface ImageCardProps {
    imageFile: ImageFile;
    index: number;
    onDelete: (id: string) => void;
    onRotate: (id: string) => void;
}

export const ImageCard: React.FC<ImageCardProps> = ({ imageFile, index, onDelete, onRotate }) => {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({ id: imageFile.id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        zIndex: isDragging ? 10 : 'auto',
        opacity: isDragging ? 0.5 : 1,
    };

    return (
        <div
            ref={setNodeRef}
            style={style}
            {...attributes}
            {...listeners}
            className="relative group border rounded-lg overflow-hidden shadow-sm touch-none bg-slate-100"
        >
            <div className="absolute top-1 left-1 bg-primary text-white text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center z-10">
                {index + 1}
            </div>
            <img
                src={imageFile.previewUrl}
                alt={imageFile.file.name}
                className="w-full h-32 object-cover transition-transform duration-300"
                style={{ transform: `rotate(${imageFile.rotation}deg)` }}
            />
            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-300 flex items-center justify-center gap-2">
                <button
                    onClick={(e) => { e.stopPropagation(); onRotate(imageFile.id); }}
                    className="p-2 rounded-full bg-white/80 text-slate-700 hover:bg-white transition-opacity opacity-0 group-hover:opacity-100"
                    title="Rotate 90°"
                >
                    <ArrowCounterClockwiseIcon className="w-5 h-5" />
                </button>
                <button
                    onClick={(e) => { e.stopPropagation(); onDelete(imageFile.id); }}
                    className="p-2 rounded-full bg-red-500/80 text-white hover:bg-red-500 transition-opacity opacity-0 group-hover:opacity-100"
                    title="Delete"
                >
                    <TrashIcon className="w-5 h-5" />
                </button>
            </div>
        </div>
    );
};
