export const MAX_BYTES = 30 * 1024 * 1024;
export const MAX_PIXELS = 24_000_000;
export const MAX_DIMENSION = 8192;
export const TYPES = ['image/jpeg', 'image/png', 'image/webp'] as const;
export type ImageType = typeof TYPES[number];

export function validateFile(file: Pick<File, 'type' | 'size'>, allowed: readonly string[] = TYPES): void {
  if (!allowed.includes(file.type)) throw new Error('Unsupported format. Choose an image in the listed formats.');
  if (!file.size || file.size > MAX_BYTES) throw new Error('Images must be nonempty and at most 30 MB.');
}
export function validateDimensions(width: number, height: number): void {
  if (!Number.isInteger(width) || !Number.isInteger(height) || width < 1 || height < 1 ||
    width > MAX_DIMENSION || height > MAX_DIMENSION || width * height > MAX_PIXELS)
    throw new Error('Dimensions must be positive whole pixels, at most 8192 per side and 24 megapixels.');
}
export async function decode(file: Blob): Promise<ImageBitmap> {
  let bitmap: ImageBitmap;
  try { bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' }); }
  catch { throw new Error('This image could not be decoded. Try another file.'); }
  try { validateDimensions(bitmap.width, bitmap.height); }
  catch (error) { bitmap.close(); throw error; }
  return bitmap;
}
export function extension(type: string): string {
  return ({ 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' } as Record<string, string>)[type] || 'bin';
}
export function outputName(name: string, type: string): string {
  return (name.replace(/\.[^.]*$/, '') || 'image') + '.' + extension(type);
}
export function formatBytes(bytes: number): string {
  return bytes < 1024 ? bytes + ' B' : bytes < 1024 * 1024 ? (bytes / 1024).toFixed(1) + ' KB' : (bytes / 1048576).toFixed(1) + ' MB';
}
export function targetReached(bytes: number, kb: number): boolean { return bytes <= kb * 1024; }

function encode(canvas: HTMLCanvasElement, type: string, quality: number): Promise<Blob> {
  return new Promise((resolve, reject) => canvas.toBlob(blob => {
    if (!blob || blob.type !== type) reject(new Error('Your browser cannot encode this format.'));
    else resolve(blob);
  }, type, quality));
}
export interface ProcessOptions {
  type: ImageType; quality?: number; targetKB?: number; width?: number; height?: number; background?: string;
}
export async function processImage(file: File, options: ProcessOptions): Promise<{ blob: Blob; warning?: string }> {
  const bitmap = await decode(file);
  const canvas = document.createElement('canvas');
  try {
    const width = options.width ?? bitmap.width, height = options.height ?? bitmap.height;
    validateDimensions(width, height);
    canvas.width = width; canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas is unavailable in this browser.');
    if (options.type === 'image/jpeg') {
      ctx.fillStyle = options.background || '#ffffff'; ctx.fillRect(0, 0, width, height);
    }
    ctx.drawImage(bitmap, 0, 0, width, height);
    const quality = options.quality ?? 0.9;
    let blob = await encode(canvas, options.type, quality);
    if (options.targetKB && !targetReached(blob.size, options.targetKB)) {
      if (options.type !== 'image/png') {
        let low = 0.05, high = quality;
        let smallest = await encode(canvas, options.type, low);
        let best: Blob | undefined = targetReached(smallest.size, options.targetKB) ? smallest : undefined;
        for (let i = 0; i < 8; i++) {
          const mid = (low + high) / 2;
          const candidate = await encode(canvas, options.type, mid);
          if (candidate.size < smallest.size) smallest = candidate;
          if (targetReached(candidate.size, options.targetKB)) { best = candidate; low = mid; }
          else high = mid;
        }
        blob = best || smallest;
      }
      if (!targetReached(blob.size, options.targetKB))
        return { blob, warning: 'Target size could not be reached. Try smaller dimensions or a different format.' };
    }
    return { blob };
  } finally { bitmap.close(); canvas.width = 0; canvas.height = 0; }
}


/** Reject animation rather than silently processing only its first frame. */
export async function validateStillImage(file: Blob): Promise<void> {
  const header = new Uint8Array(await file.slice(0, 12).arrayBuffer());
  const ascii = (bytes: Uint8Array, offset: number, length: number) =>
    String.fromCharCode(...bytes.slice(offset, offset + length));
  if (file.type === 'image/jpeg') {
    if (header[0] !== 0xff || header[1] !== 0xd8) throw new Error('The file does not contain a JPEG image.');
    return;
  }
  const png = file.type === 'image/png';
  if (png && ascii(header, 1, 3) !== 'PNG') throw new Error('The file does not contain a PNG image.');
  if (!png && (ascii(header, 0, 4) !== 'RIFF' || ascii(header, 8, 4) !== 'WEBP'))
    throw new Error('The file does not contain a WebP image.');
  let offset = png ? 8 : 12;
  for (let count = 0; offset + 8 <= file.size && count < 10000; count++) {
    const chunk = new Uint8Array(await file.slice(offset, offset + 8).arrayBuffer());
    const kind = ascii(chunk, png ? 4 : 0, 4);
    if (kind === 'acTL' || kind === 'ANIM' || kind === 'ANMF')
      throw new Error('Animated images are not supported. Choose a still image.');
    if (png && kind === 'IEND') return;
    const view = new DataView(chunk.buffer);
    const size = view.getUint32(png ? 0 : 4, !png);
    offset += 8 + size + (png ? 4 : size % 2);
    if (offset > file.size) throw new Error('The image file is incomplete.');
  }
  if (offset < file.size) throw new Error('The image contains too many chunks.');
}

