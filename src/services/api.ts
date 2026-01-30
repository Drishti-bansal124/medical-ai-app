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

    try {
        const response = await fetch('/api/predict-risk', {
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
