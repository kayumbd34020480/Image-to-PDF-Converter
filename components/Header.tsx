
import React from 'react';
import { FilePdfIcon } from './icons/FilePdfIcon';

export const Header: React.FC = () => {
    return (
        <header className="bg-white shadow-sm">
            <div className="container mx-auto px-4 md:px-6 lg:px-8 py-4 flex items-center gap-4">
                 <FilePdfIcon className="h-10 w-10 text-primary" />
                 <div>
                    <h1 className="text-2xl font-bold text-slate-800">Image to PDF Converter Pro</h1>
                    <p className="text-slate-500">Convert, reorder, and customize your images into a professional PDF document.</p>
                 </div>
            </div>
        </header>
    );
};
