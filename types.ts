
export interface ImageFile {
    id: string;
    file: File;
    previewUrl: string;
    rotation: number; // 0, 90, 180, 270
}

export enum PageSize {
    A4 = 'a4',
    Letter = 'letter',
    Legal = 'legal',
}

export enum Orientation {
    Portrait = 'portrait',
    Landscape = 'landscape',
}

export enum ImageFit {
    Contain = 'contain',
    Cover = 'cover',
    Fill = 'fill',
}

export interface PdfSettings {
    fileName: string;
    pageSize: PageSize;
    orientation: Orientation;
    imageFit: ImageFit;
    margin: number;
}
