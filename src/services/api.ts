// Helper to convert base64 to Blob
function base64ToBlob(base64: string): Blob {
    const parts = base64.split(';base64,');
    const contentType = parts[0].split(':')[1];
    const raw = window.atob(parts[1]);
    const rawLength = raw.length;
    const uInt8Array = new Uint8Array(rawLength);

    for (let i = 0; i < rawLength; ++i) {
        uInt8Array[i] = raw.charCodeAt(i);
    }

    return new Blob([uInt8Array], { type: contentType });
}

export async function predictRisk(imageSource: File | string, fileName?: string): Promise<any> {
    const formData = new FormData();

    if (typeof imageSource === 'string') {
        if (imageSource.startsWith('data:')) {
            const blob = base64ToBlob(imageSource);
            formData.append('file', blob, fileName || 'image.jpg');
        } else {
            throw new Error("Invalid image format");
        }
    } else {
        formData.append('file', imageSource);
    }

    const baseUrl = import.meta.env.VITE_API_URL || '';
    // If VITE_API_URL is set (Production), use it. 
    // If not (Development), use empty string which lets Vite proxy handle '/api'

    // NOTE: In production, the backend URL likely doesn't have the /api prefix unless you set it that way. 
    // But our Vite proxy maps /api -> /. So we should construct the url carefully.

    const url = baseUrl ? `${baseUrl}/predict-risk` : '/api/predict-risk';

    try {
        const response = await fetch(url, {
            method: 'POST',
            body: formData,
        });

        if (!response.ok) {
            throw new Error(`Error: ${response.statusText}`);
        }

        return await response.json();
    } catch (error) {
        console.error('Failed to predict risk:', error);
        throw error;
    }
}
