
import React from 'react';
import type { PdfSettings } from '../types';
import { PageSize, Orientation, ImageFit } from '../types';

interface SettingsPanelProps {
    settings: PdfSettings;
    onSettingsChange: React.Dispatch<React.SetStateAction<PdfSettings>>;
    isDisabled: boolean;
}

export const SettingsPanel: React.FC<SettingsPanelProps> = ({ settings, onSettingsChange, isDisabled }) => {
    const handleSettingChange = <K extends keyof PdfSettings,>(key: K, value: PdfSettings[K]) => {
        onSettingsChange(prev => ({ ...prev, [key]: value }));
    };

    const disabledClasses = isDisabled ? 'opacity-50 cursor-not-allowed' : '';

    return (
        <div className={`bg-white p-6 rounded-lg shadow-sm border border-slate-200 ${disabledClasses}`}>
            <h2 className="text-lg font-semibold text-slate-700 mb-4">PDF Settings</h2>
            <fieldset disabled={isDisabled} className="space-y-4">
                <div>
                    <label htmlFor="fileName" className="block text-sm font-medium text-slate-600">File Name</label>
                    <input
                        type="text"
                        id="fileName"
                        value={settings.fileName}
                        onChange={(e) => handleSettingChange('fileName', e.target.value)}
                        className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
                    />
                </div>
                <div>
                    <label htmlFor="pageSize" className="block text-sm font-medium text-slate-600">Page Size</label>
                    <select
                        id="pageSize"
                        value={settings.pageSize}
                        onChange={(e) => handleSettingChange('pageSize', e.target.value as PageSize)}
                        className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-slate-300 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm rounded-md"
                    >
                        <option value={PageSize.A4}>A4</option>
                        <option value={PageSize.Letter}>Letter</option>
                        <option value={PageSize.Legal}>Legal</option>
                    </select>
                </div>
                <div>
                    <label htmlFor="orientation" className="block text-sm font-medium text-slate-600">Orientation</label>
                    <select
                        id="orientation"
                        value={settings.orientation}
                        onChange={(e) => handleSettingChange('orientation', e.target.value as Orientation)}
                        className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-slate-300 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm rounded-md"
                    >
                        <option value={Orientation.Portrait}>Portrait</option>
                        <option value={Orientation.Landscape}>Landscape</option>
                    </select>
                </div>
                <div>
                    <label htmlFor="imageFit" className="block text-sm font-medium text-slate-600">Image Fit</label>
                    <select
                        id="imageFit"
                        value={settings.imageFit}
                        onChange={(e) => handleSettingChange('imageFit', e.target.value as ImageFit)}
                        className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-slate-300 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm rounded-md"
                    >
                        <option value={ImageFit.Contain}>Contain (Fit to page)</option>
                        <option value={ImageFit.Cover}>Cover (Fill page, crop)</option>
                        <option value={ImageFit.Fill}>Fill (Stretch to page)</option>
                    </select>
                </div>
                 <div>
                    <label htmlFor="margin" className="block text-sm font-medium text-slate-600">Page Margin (mm)</label>
                    <input
                        type="number"
                        id="margin"
                        min="0"
                        max="50"
                        value={settings.margin}
                        onChange={(e) => handleSettingChange('margin', parseInt(e.target.value, 10))}
                        className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
                    />
                </div>
            </fieldset>
        </div>
    );
};
