export function loadImageFromFile(file: File): Promise<{
  image: HTMLImageElement;
  objectUrl: string;
}> {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => resolve({ image, objectUrl });
    image.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error("Could not decode image file. Please try another file."));
    };
    image.src = objectUrl;
  });
}

export function canvasToBlob(
  canvas: HTMLCanvasElement,
  mimeType: string,
  quality?: number
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error("Browser failed to encode the output image."));
          return;
        }
        resolve(blob);
      },
      mimeType,
      quality
    );
  });
}

export async function convertImageFile(
  file: File,
  targetMime: "image/jpeg" | "image/png" | "image/webp",
  options: {
    quality?: number;
    backgroundColor?: string;
    width?: number;
    height?: number;
  } = {}
): Promise<{
  blob: Blob;
  previewUrl: string;
  width: number;
  height: number;
}> {
  const { image, objectUrl } = await loadImageFromFile(file);
  try {
    const width = options.width ?? image.naturalWidth;
    const height = options.height ?? image.naturalHeight;
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      throw new Error("Canvas 2D context is unavailable in this browser.");
    }

    // Fill background for formats without alpha channel (e.g. JPEG)
    if (targetMime === "image/jpeg") {
      ctx.fillStyle = options.backgroundColor ?? "#ffffff";
      ctx.fillRect(0, 0, width, height);
    }

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(image, 0, 0, width, height);

    const blob = await canvasToBlob(canvas, targetMime, options.quality);
    const previewUrl = URL.createObjectURL(blob);
    return { blob, previewUrl, width, height };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}
