export async function compressImage(
  file: File,
  options?: { maxDimension?: number; quality?: number }
): Promise<{ preview: string; base64: string; mimeType: string }> {
  const maxDimension = options?.maxDimension ?? 1024;
  const quality = options?.quality ?? 0.75;
  const outputMimeType = "image/jpeg";

  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onerror = () => reject(new Error("Failed to read image file."));
    reader.onload = () => {
      const originalDataUrl = reader.result as string;
      const img = new Image();

      img.onerror = () => reject(new Error("Failed to process image."));
      img.onload = () => {
        const scale = Math.min(1, maxDimension / Math.max(img.width, img.height));
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("Failed to create image canvas."));
          return;
        }

        ctx.drawImage(img, 0, 0, width, height);
        const compressedDataUrl = canvas.toDataURL(outputMimeType, quality);
        resolve({
          preview: compressedDataUrl,
          base64: compressedDataUrl.split(",")[1],
          mimeType: outputMimeType,
        });
      };

      img.src = originalDataUrl;
    };

    reader.readAsDataURL(file);
  });
}
