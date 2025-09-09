
import type { PdfSettings } from './types';
import { PageSize, Orientation, ImageFit } from './types';

export const DEFAULT_PDF_SETTINGS: PdfSettings = {
    fileName: 'converted-images.pdf',
    pageSize: PageSize.A4,
    orientation: Orientation.Portrait,
    imageFit: ImageFit.Contain,
    margin: 10,
};

export const PAGE_DIMENSIONS: { [key in PageSize]: { width: number, height: number } } = {
    [PageSize.A4]: { width: 210, height: 297 },
    [PageSize.Letter]: { width: 215.9, height: 279.4 },
    [PageSize.Legal]: { width: 215.9, height: 355.6 },
};
