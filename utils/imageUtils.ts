export const loadImage = (src: string): Promise<HTMLImageElement> =>
    new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = src;
    });

export const getRotatedImageData = (image: HTMLImageElement, rotation: number): Promise<{url: string, width: number, height: number}> => {
    if(rotation === 0) {
        return Promise.resolve({ url: image.src, width: image.width, height: image.height});
    }
    
    return new Promise((resolve) => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        if(!ctx) return;

        const isSideways = rotation === 90 || rotation === 270;
        canvas.width = isSideways ? image.height : image.width;
        canvas.height = isSideways ? image.width : image.height;

        ctx.translate(canvas.width / 2, canvas.height / 2);
        ctx.rotate(rotation * Math.PI / 180);
        ctx.drawImage(image, -image.width / 2, -image.height / 2);

        resolve({url: canvas.toDataURL('image/jpeg'), width: canvas.width, height: canvas.height});
    });
}