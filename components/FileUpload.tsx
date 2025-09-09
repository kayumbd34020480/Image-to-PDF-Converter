
import React, { useState, useRef, useCallback } from 'react';
import { UploadIcon } from './icons/UploadIcon';

interface FileUploadProps {
    onFilesAdded: (files: File[]) => void;
}

export const FileUpload: React.FC<FileUploadProps> = ({ onFilesAdded }) => {
    const [isDragging, setIsDragging] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(true);
    };

    const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
    };

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
    };

    const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
        const files = [...e.dataTransfer.files].filter(file => file.type.startsWith('image/'));
        if (files.length > 0) {
            onFilesAdded(files);
        }
    }, [onFilesAdded]);
    
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files ? [...e.target.files].filter(file => file.type.startsWith('image/')) : [];
        if (files.length > 0) {
            onFilesAdded(files);
        }
    };

    const handleClick = () => {
        fileInputRef.current?.click();
    };

    const dragClasses = isDragging ? 'border-primary bg-blue-50' : 'border-slate-300 bg-white';

    return (
        <div
            onClick={handleClick}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragEnter={handleDragEnter}
            onDragLeave={handleDragLeave}
            className={`flex flex-col items-center justify-center p-8 border-2 border-dashed rounded-lg cursor-pointer transition-colors duration-200 ${dragClasses}`}
        >
            <input
                ref={fileInputRef}
                type="file"
                multiple
                accept="image/*"
                className="hidden"
                onChange={handleFileChange}
            />
            <UploadIcon className="w-12 h-12 text-slate-400 mb-4"/>
            <p className="text-slate-600 font-semibold">Drag & drop images here</p>
            <p className="text-slate-400">or click to browse</p>
        </div>
    );
};
