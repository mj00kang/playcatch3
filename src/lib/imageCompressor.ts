export const MAX_FILE_SIZE = 950 * 1024; // 950KB

interface CompressResult {
  blob: Blob;
  width: number;
  height: number;
  format: string;
}

export const compressImage = async (
  fileOrBlob: Blob | File,
  isAnimationCheck = false
): Promise<CompressResult> => {
  if (fileOrBlob.type === 'image/gif') {
    throw new Error('GIF animations are not supported for compression.');
  }

  const bitmap = await createImageBitmap(fileOrBlob);
  let { width, height } = bitmap;

  // 1. Resize to max 1600px
  const maxSize = 1600;
  if (width > maxSize || height > maxSize) {
    const ratio = Math.min(maxSize / width, maxSize / height);
    width = Math.round(width * ratio);
    height = Math.round(height * ratio);
  }

  const minResolution = 600;
  let currentQuality = 0.82;
  let currentWidth = width;
  let currentHeight = height;

  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context not available');

  while (true) {
    canvas.width = currentWidth;
    canvas.height = currentHeight;
    ctx.clearRect(0, 0, currentWidth, currentHeight);
    
    // Fill transparent pixels with white if we want to support transparency (WebP supports it, so just draw)
    ctx.drawImage(bitmap, 0, 0, currentWidth, currentHeight);

    const blob = await new Promise<Blob | null>((resolve) => {
      canvas.toBlob((b) => resolve(b), 'image/webp', currentQuality);
    });

    if (!blob) throw new Error('Failed to create blob');

    if (blob.size <= MAX_FILE_SIZE) {
      return { blob, width: currentWidth, height: currentHeight, format: 'image/webp' };
    }

    // Adjust quality
    if (currentQuality > 0.55) {
      currentQuality = Math.max(0.55, currentQuality - 0.05);
    } else {
      // If quality is already at 0.55, adjust resolution
      const newWidth = Math.round(currentWidth * 0.85);
      const newHeight = Math.round(currentHeight * 0.85);
      
      if (Math.max(newWidth, newHeight) < minResolution) {
        if (blob.size < 1024 * 1024) {
          return { blob, width: currentWidth, height: currentHeight, format: 'image/webp' };
        }
        throw new Error('Could not compress image below 1MB while keeping minimum resolution.');
      }
      
      currentWidth = newWidth;
      currentHeight = newHeight;
      currentQuality = 0.82; // Reset quality for new resolution
    }
  }
};
